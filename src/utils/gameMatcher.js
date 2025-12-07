import Papa from 'papaparse';

let gamesData = null;

// Load and parse CSV data
const loadGamesData = async () => {
  if (gamesData) return gamesData;
  
  const response = await fetch('/games.csv');
  const text = await response.text();
  const parsed = Papa.parse(text, { header: true });
  gamesData = parsed.data.filter(row => row['Game Name']); // Remove empty rows
  return gamesData;
};

// Parse player range from game data (format: "min to max" or "min to Unlimited")
const parsePlayerRange = (playerRangeStr) => {
  if (playerRangeStr.includes('to Unlimited')) {
    const min = parseInt(playerRangeStr.split(' to Unlimited')[0]);
    return { min, unlimited: true };
  }
  if (playerRangeStr.includes(' to ')) {
    const [min, max] = playerRangeStr.split(' to ').map(n => {
      if (n === 'Unlimited') return Infinity;
      return parseInt(n.trim());
    });
    if (max === Infinity) {
      return { min, unlimited: true };
    }
    return { min, max };
  }
  // Fallback for old format
  if (playerRangeStr === 'Unlimited') return Infinity;
  const num = parseInt(playerRangeStr);
  return { min: num, max: num };
};

// Check if player count matches
const matchesPlayerCount = (gamePlayerRange, userCount) => {
  if (userCount === 'Unlimited') return true;
  
  const gamePlayers = parsePlayerRange(gamePlayerRange);
  
  if (gamePlayers === Infinity) return true;
  
  if (gamePlayers.unlimited) {
    return userCount >= gamePlayers.min;
  }
  
  if (gamePlayers.min && gamePlayers.max) {
    return userCount >= gamePlayers.min && userCount <= gamePlayers.max;
  }
  
  return userCount >= gamePlayers.min;
};

// Parse age range
const parseAgeRange = (ageStr) => {
  if (ageStr.includes('+')) {
    return parseInt(ageStr);
  }
  if (ageStr.includes('–')) {
    const [min, max] = ageStr.split('–').map(n => parseInt(n.trim()));
    return { min, max };
  }
  return parseInt(ageStr);
};

// Check if age matches
const matchesAge = (gameAgeRange, userAge) => {
  if (userAge === 1) return true; // "Any" age
  
  const gameAge = parseAgeRange(gameAgeRange);
  
  if (typeof gameAge === 'number') {
    return userAge >= gameAge;
  }
  
  return userAge >= gameAge.min && userAge <= gameAge.max;
};

// Map user play time to game play time
const matchesPlayTime = (gamePlayTime, userPlayTime) => {
  const gameTime = gamePlayTime.toLowerCase();
  const userTime = userPlayTime.toLowerCase();
  
  if (userTime === 'long') {
    return gameTime.includes('long') || gameTime.includes('ongoing') || gameTime.includes('variable');
  }
  if (userTime === 'medium') {
    return gameTime.includes('medium') || gameTime.includes('variable');
  }
  if (userTime === 'short') {
    return gameTime.includes('short') || gameTime.includes('fast') || gameTime.includes('per round');
  }
  return true;
};

// Map user setting to game setting
const matchesSetting = (gameSetting, userSetting) => {
  const gameSettings = gameSetting.toLowerCase();
  const userSettingLower = userSetting.toLowerCase();
  
  // Special case: "Drinking" must match exactly "drinking" in game setting
  if (userSettingLower === 'drinking') {
    return gameSettings.includes('drinking');
  }
  
  const settingMap = {
    'just waiting': ['car', 'bus stop', 'queue', 'park bench', 'simple waiting'],
    'mature party': ['party', 'friends', 'social', 'gambling'],
    'kid party': ['kids party', 'family', 'children'],
    'car': ['car', 'bus stop', 'queue']
  };
  
  const validSettings = settingMap[userSettingLower] || [];
  return validSettings.some(setting => gameSettings.includes(setting));
};

// Map user pace to game pace
const matchesPace = (gamePace, userPace) => {
  const gamePaceLower = gamePace.toLowerCase();
  const userPaceLower = userPace.toLowerCase();
  
  if (userPaceLower === 'constant') {
    return gamePaceLower.includes('constant');
  }
  
  const paceMap = {
    'slow': ['slow'],
    'medium': ['medium'],
    'fast': ['fast']
  };
  
  return paceMap[userPaceLower]?.some(pace => gamePaceLower.includes(pace)) || false;
};

// Calculate match score
const calculateMatchScore = (game, preferences) => {
  let score = 0;
  
  // Player count (must match)
  if (!matchesPlayerCount(game['Player Range'], preferences.playerCount)) {
    return 0;
  }
  
  // Skill/Luck (closer is better, within 2 points)
  const gameSkill = parseInt(game['Skill/Luck Based (1-10)']);
  const skillDiff = Math.abs(gameSkill - preferences.skillLuck);
  if (skillDiff <= 2) {
    score += (3 - skillDiff) * 10;
  } else {
    return 0; // Too far off
  }
  
  // Fun/Competitive (must match)
  const gameType = game['Fun/Competitive'].toLowerCase();
  const userType = preferences.funCompetitive.toLowerCase();
  if (!gameType.includes(userType)) {
    return 0;
  }
  
  // Play time
  if (matchesPlayTime(game['Play Time'], preferences.playTime)) {
    score += 20;
  }
  
  // Age
  if (matchesAge(game['Age Range'], preferences.age)) {
    score += 20;
  } else {
    return 0; // Age must match
  }
  
  // Setting (must match, especially for Drinking)
  if (!matchesSetting(game['Appropriate Setting'], preferences.setting)) {
    return 0; // Setting must match
  }
  score += 20;
  
  // Pace
  if (matchesPace(game['Pace'], preferences.pace)) {
    score += 20;
  }
  
  return score;
};

// Find matching games
export const findMatchingGames = async (preferences) => {
  const games = await loadGamesData();
  
  // If Drinking is selected, only show games with "Drinking" in their Appropriate Setting
  let filteredGames = games;
  if (preferences.setting && preferences.setting.toLowerCase() === 'drinking') {
    filteredGames = games.filter(game => {
      const gameSetting = game['Appropriate Setting'].toLowerCase();
      return gameSetting.includes('drinking');
    });
  }
  
  const scoredGames = filteredGames.map(game => ({
    game,
    score: calculateMatchScore(game, preferences)
  })).filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score);
  
  return scoredGames.map(item => item.game);
};

