// Generate game details and directions based on game data
export const getGameDetails = (game) => {
  const gameName = game['Game Name'];
  const playerRange = game['Player Range'];
  const skillLuck = game['Skill/Luck Based (1-10)'];
  const type = game['Fun/Competitive'];
  const playTime = game['Play Time'];
  const ageRange = game['Age Range'];
  const setting = game['Appropriate Setting'];
  const pace = game['Pace'];

  // Generate directions based on game name and properties
  const generateDirections = () => {
    const directions = {
      "The Alphabet Game": `How to Play:
1. Players take turns naming items in alphabetical order
2. Each item must start with the next letter of the alphabet (A, B, C, etc.)
3. Items must fit a chosen category (e.g., animals, countries, foods)
4. If a player can't think of an item, they're out
5. Continue until only one player remains

Tips: Choose a category that everyone knows well. The game works great for long car rides or waiting situations.`,

      "I Spy": `How to Play:
1. One player chooses an object they can see and says "I spy with my little eye, something that is [color/shape/description]"
2. Other players take turns guessing what the object is
3. The first player to guess correctly becomes the next "spy"
4. Continue rotating until everyone has had a turn

Tips: Keep descriptions simple and age-appropriate. Works anywhere with visible objects.`,

      "20 Questions": `How to Play:
1. One player thinks of a person, place, or thing
2. Other players take turns asking yes-or-no questions (up to 20 total)
3. Players try to guess what the person is thinking of
4. If someone guesses correctly within 20 questions, they win
5. If no one guesses correctly, the original player wins

Tips: Start with broad questions (Is it alive? Is it bigger than a car?) and narrow down.`,

      "The Category Game": `How to Play:
1. Choose a category (e.g., fruits, countries, movie titles)
2. Players take turns naming items in that category
3. No repeats allowed
4. If a player can't think of an item or repeats one, they're out
5. Continue until one player remains

Tips: Pick categories that have many possible answers. Works well for groups of all sizes.`,

      "The Story Game": `How to Play:
1. Players sit in a circle
2. One player starts a story with one sentence
3. Each player adds one sentence to continue the story
4. Continue around the circle, building a collaborative narrative
5. The story can go on as long as you want

Tips: Encourage creativity and humor. Let the story take unexpected turns. Great for sparking imagination.`,

      "Word Association (Chain)": `How to Play:
1. One player says a word
2. The next player says a word associated with the first word
3. Continue the chain, with each word associated with the previous one
4. If someone can't think of a word or takes too long, they're out
5. Continue until one player remains

Tips: Keep the pace quick. Any association is valid as long as it makes sense to the player.`,

      "I'm Going on a Trip...": `How to Play:
1. First player says "I'm going on a trip and I'm bringing [item starting with A]"
2. Next player repeats and adds an item starting with B
3. Continue through the alphabet, each player repeating all previous items
4. If someone forgets an item, they're out
5. Continue until one player can complete the full alphabet

Tips: Start simple and build complexity. Great memory exercise for all ages.`,

      "Two Truths and a Lie": `How to Play:
1. Each player thinks of two true statements and one false statement about themselves
2. Players take turns sharing their three statements
3. Other players guess which statement is the lie
4. Players reveal which was the lie
5. Continue until everyone has shared

Tips: Make your statements interesting but believable. Great icebreaker for getting to know people.`,

      "Would You Rather?": `How to Play:
1. One player asks a "Would you rather" question with two options
2. Other players vote or discuss their choices
3. Rotate who asks the question
4. Continue with new questions

Tips: Keep questions appropriate for the group. Mix funny, thought-provoking, and silly questions.`,

      "Buzz": `How to Play:
1. Choose a number (e.g., 7)
2. Players count up from 1, taking turns
3. When reaching a multiple of the chosen number or a number containing it, say "Buzz" instead
4. If someone says the number instead of "Buzz", they're out
5. Continue counting until one player remains

Tips: Start with smaller numbers for beginners. Increase difficulty with larger numbers or multiple rules.`,

      "The Name Game": `How to Play:
1. One player says a name (person, character, celebrity)
2. Next player says a name starting with the last letter of the previous name
3. Continue the chain (e.g., "Alice" -> "Eve" -> "Edward")
4. If someone can't think of a name, they're out
5. Continue until one player remains

Tips: Allow first or last names. Works with any category of names (people, characters, places).`,

      "Fortunately, Unfortunately": `How to Play:
1. One player starts a story with "Fortunately, [something good]"
2. Next player continues with "Unfortunately, [something bad]"
3. Continue alternating between fortunate and unfortunate events
4. Build a dramatic, funny story together
5. Continue as long as you want

Tips: Encourage creativity and humor. The more dramatic the events, the funnier the story.`,

      "The \"Who Am I?\" Game": `How to Play:
1. One player thinks of a person (real or fictional)
2. Other players ask yes-or-no questions to guess who it is
3. Questions can be about appearance, profession, characteristics, etc.
4. First player to guess correctly wins and becomes the next "mystery person"
5. Continue rotating

Tips: Start with broad questions (Are you a real person? Are you alive?). Great for testing knowledge.`,

      "License Plate Game": `How to Play:
1. Players look for license plates while traveling
2. Try to find plates from all 50 states (or different countries/regions)
3. Keep a list of states found
4. First to find a certain number wins, or play for the entire trip
5. Can also look for interesting combinations of letters/numbers

Tips: Great for long car trips. Keep a notebook to track findings.`,

      "Yellow Car / Slug Bug": `How to Play:
1. Players watch for yellow cars (or Volkswagen Beetles for "Slug Bug")
2. When someone spots one, they call it out and get a point
3. First to reach a certain number of points wins
4. Can play for the entire trip or set a time limit

Tips: Works best in areas with moderate traffic. Be safe - driver shouldn't play!`,

      "Quiet Game": `How to Play:
1. All players must remain completely silent
2. First person to make a sound loses
3. Last person quiet wins
4. Can set a time limit or play until someone breaks

Tips: Great for calming down groups. Works well with kids who need a quiet moment.`,

      "Odd/Even License Plates": `How to Play:
1. Players look at license plate numbers
2. Determine if the last digit is odd or even
3. Players can bet on odd or even, or just observe
4. Track patterns or play competitively

Tips: Simple observation game. Works well for passing time during travel.`,

      "Radio Roulette": `How to Play:
1. Players take turns changing the radio station
2. Each player gets a set amount of time (e.g., 30 seconds) per station
3. Players can skip songs they don't like
4. Continue rotating through stations
5. Can vote on favorite songs or just enjoy the variety

Tips: Great for discovering new music. Works best with multiple radio options.`,

      "License Plate Words": `How to Play:
1. Players look at license plate letters
2. Try to form words using the letters in order
3. Players share their word creations
4. Most creative or funniest word wins each round
5. Continue with new plates

Tips: Be creative with letter combinations. Some plates are easier than others!`,

      "Geographical Chain": `How to Play:
1. One player says a place name (city, country, state, etc.)
2. Next player says a place starting with the last letter of the previous place
3. Continue the chain (e.g., "Paris" -> "Seattle" -> "Egypt")
4. If someone can't think of a place, they're out
5. Continue until one player remains

Tips: Allow any type of geographical location. Great for testing geography knowledge.`,

      "Guess the Occupation": `How to Play:
1. Players observe people around them
2. Take turns guessing what someone's occupation might be
3. Players can ask yes-or-no questions or make direct guesses
4. Most creative or accurate guesses win
5. Continue with new people

Tips: Be respectful and don't stare. Great for people-watching situations.`,

      "The Movie Plot Twist": `How to Play:
1. One player describes a well-known movie plot
2. Other players try to guess the movie
3. The describer can add a fake "plot twist" to make it harder
4. First to guess correctly becomes the next describer
5. Continue rotating

Tips: Mix easy and hard movies. The fake twists make it more challenging and fun.`,

      "The Acronym Game": `How to Play:
1. Players look at signs, license plates, or other text with letters
2. Create funny or creative acronyms from the letters
3. Players share their acronyms
4. Vote on the funniest or most creative
5. Continue with new letter combinations

Tips: Be creative and silly. Works great when you see interesting letter combinations.`,

      "Word Ladder": `How to Play:
1. One player chooses two words of the same length
2. Players try to create a chain of words, changing one letter at a time
3. Each word must be a real word
4. First to complete the ladder wins
5. Example: CAT -> BAT -> BIT -> BOT -> DOT

Tips: Start with simple 3-letter words. Increase difficulty with longer words.`,

      "One Word Story": `How to Play:
1. Players sit in a circle
2. One player says one word to start a story
3. Each player adds exactly one word
4. Continue around the circle, building a sentence and story
5. Story continues as long as you want

Tips: Keep it simple - one word at a time. Let the story flow naturally.`,

      "Opposite Day": `How to Play:
1. Players must say the opposite of what they mean
2. If someone says what they actually mean, they're out
3. Continue until one player remains
4. Can set a time limit or play until someone breaks

Tips: This gets confusing quickly! Great for laughs and testing mental flexibility.`,

      "The Count-to-Ten Game": `How to Play:
1. Players try to count to 10 together
2. No one is assigned a number
3. If two people say a number at the same time, start over
4. Continue until you successfully count to 10
5. No communication allowed during counting

Tips: Requires coordination and intuition. Great team-building exercise.`,

      "Monikers (Celebrity)": `How to Play:
1. Divide into two teams
2. Write names of celebrities, characters, or famous people on cards
3. Round 1: Players describe the person without saying their name (like Taboo)
4. Round 2: Players can only use one word to describe each person
5. Round 3: Players act out or mime the person (like Charades)
6. Teams take turns, trying to guess as many as possible in the time limit
7. The team with the most points after all three rounds wins

Tips: Start with well-known people. Adjust difficulty based on the group. Works great at parties!`,

      "Beer Pong": `How to Play:
1. Set up 10 cups in a triangle formation on each side of a table
2. Fill cups with beer (or water for non-drinking version)
3. Teams take turns throwing ping pong balls into opponent's cups
4. If a ball lands in a cup, that cup is removed and the liquid is consumed
5. First team to eliminate all opponent's cups wins
6. If both players on a team make shots, they get the balls back

Tips: Use water for practice. Great party game but requires space and setup.`,

      "Flip Cup": `How to Play:
1. Divide into two teams, standing on opposite sides of a table
2. Each player has a cup filled with beer (or water)
3. Players race to drink their cup and flip it upside down using only one hand
4. Once flipped, the next teammate can start
5. First team to have all players finish wins

Tips: Practice the flip technique! Works best with plastic cups. Great for large groups.`,

      "King's Cup (Ring of Fire)": `How to Play:
1. Arrange cards in a circle around a cup in the center
2. Players take turns drawing cards
3. Each card has a rule (e.g., Ace = Waterfall, King = Pour in center cup)
4. Follow the rule associated with each card
5. Player who draws the last King drinks the center cup
6. Common rules: 2 = You, 3 = Me, 4 = Floor, 5 = Guys, 6 = Chicks, 7 = Heaven, 8 = Mate, 9 = Rhyme, 10 = Categories, Jack = Never Have I Ever, Queen = Question Master

Tips: Establish rules before starting. Great for parties but requires drinking.`,

      "Never Have I Ever": `How to Play:
1. Players take turns saying "Never have I ever [done something]"
2. Anyone who HAS done that thing drinks (or puts down a finger)
3. Continue around the circle
4. Players share stories or just move on
5. Last person with fingers/drinks remaining wins

Tips: Keep it appropriate for the group. Great icebreaker and party game.`,

      "Cards Against Humanity": `How to Play:
1. One player is the "Card Czar" and reads a black card (question/fill-in-the-blank)
2. Other players choose their funniest white card to answer
3. Card Czar reads all answers and picks the funniest
4. Winner gets a point and becomes the new Card Czar
5. Continue until someone reaches the point goal

Tips: Not for kids! Best with adults who appreciate dark humor.`,

      "Codenames": `How to Play:
1. Divide into two teams (red and blue)
2. Lay out 25 word cards in a 5x5 grid
3. Each team has a spymaster who gives one-word clues
4. Clue format: "[word] [number]" - the word relates to multiple cards, number is how many
5. Team guesses cards based on the clue
6. First team to find all their words wins
7. Avoid the assassin card!

Tips: Spymasters must be creative with clues. Great for parties and groups.`,

      "Pictionary": `How to Play:
1. Divide into teams
2. One player from a team draws a word/phrase while teammates guess
3. No words, numbers, or letters allowed in drawing
4. Team has a time limit to guess correctly
5. If correct, team gets a point and next team goes
6. First team to reach the point goal wins

Tips: Use a timer. Works with any drawing surface. Great for all ages!`,

      "Charades": `How to Play:
1. Divide into teams
2. One player acts out a word, phrase, or title without speaking
3. Teammates try to guess what they're acting out
4. Use gestures, body language, and pantomime only
5. Team gets a point for correct guess
6. Rotate teams and continue

Tips: Establish signals for categories (movie, book, etc.). Classic party game!`,

      "Mafia / Werewolf": `How to Play:
1. Assign roles secretly (Mafia/Werewolves, Villagers, Special roles like Detective)
2. Night phase: Mafia chooses someone to "kill"
3. Day phase: Everyone discusses and votes to eliminate someone
4. Mafia tries to eliminate all villagers without being caught
5. Villagers try to identify and eliminate all Mafia
6. Game ends when one side wins

Tips: Best with 8+ players. Requires a moderator. Great for large groups!`,

      "Scattergories": `How to Play:
1. Roll a letter die to determine the starting letter
2. Each player has a list of categories
3. Set a timer (usually 3 minutes)
4. Players write answers starting with that letter for each category
5. No duplicate answers allowed
6. Score points for unique answers
7. Play multiple rounds with different letters

Tips: Be creative! Common answers don't score if others have them too.`,

      "Chess": `How to Play:
1. Set up pieces on opposite sides of the board
2. White moves first
3. Each piece moves differently (pawns forward, rooks horizontally/vertically, etc.)
4. Capture opponent's pieces by landing on their square
5. Protect your king - if it's in checkmate, you lose
6. Goal: Checkmate the opponent's king

Tips: Learn piece movements first. Practice improves strategy. Classic strategy game!`,

      "Poker (Texas Hold'em)": `How to Play:
1. Each player gets 2 cards (hole cards)
2. Dealer places 5 community cards face up (flop, turn, river)
3. Players make the best 5-card hand using their 2 cards + community cards
4. Betting rounds occur before and after each community card reveal
5. Players can fold, call, or raise
6. Best hand at the end wins the pot

Tips: Learn hand rankings. Start with low stakes. Requires skill and strategy.`,

      "Spades": `How to Play:
1. Play with 4 players in partnerships
2. Deal 13 cards to each player
3. Players bid how many tricks they'll take
4. Spades are always trump (beat other suits)
5. Play tricks trying to make your bid
6. Score points for making bids, lose points for missing

Tips: Communication with partner is key. Classic card game requiring strategy.`,

      "Scrabble": `How to Play:
1. Each player draws 7 letter tiles
2. First player forms a word on the board (must use center square)
3. Players take turns forming words using existing letters
4. Words must connect to existing words on the board
5. Score points based on letter values and premium squares
6. Draw new tiles to always have 7
7. Game ends when tiles run out and one player uses all tiles

Tips: Learn 2-letter words! Use premium squares strategically. Classic word game.`,

      "Taboo": `How to Play:
1. Divide into teams
2. One player describes a word to teammates without using forbidden words
3. Can't use the word itself or 5 "taboo" words listed on the card
4. Team guesses the word within the time limit
5. Get a point for each correct guess
6. Other team watches for rule violations

Tips: Be creative with descriptions! Great party game requiring quick thinking.`,

      "Catchphrase": `How to Play:
1. Divide into two teams
2. One player describes words/phrases to teammates
3. Can use any words except the actual answer
4. When team guesses correctly, pass device to other team
5. Team holding device when timer goes off loses
6. Other team wins the round

Tips: Fast-paced! Keep descriptions clear and quick. Great for parties.`,

      "Spoons": `How to Play:
1. Place spoons in center (one fewer than players)
2. Deal 4 cards to each player
3. Dealer takes card from deck, discards one, passes deck
4. Players simultaneously pass cards around
5. First to get 4 of a kind grabs a spoon
6. Everyone else grabs spoons - person without one is out
7. Remove one spoon and continue

Tips: Fast and chaotic! Watch for 4 of a kind. Great party game.`,

      "Go Fish": `How to Play:
1. Deal 5-7 cards to each player (depending on players)
2. Players take turns asking others for specific ranks
3. "Do you have any [rank]?"
4. If yes, give all cards of that rank; if no, say "Go Fish" and draw
5. When you get 4 of a kind, set them down
6. First to run out of cards wins

Tips: Remember what others asked for! Great for kids and families.`,

      "Musical Chairs": `How to Play:
1. Set up chairs in a circle (one fewer than players)
2. Play music while players walk around chairs
3. When music stops, everyone sits down
4. Person without a chair is out
5. Remove one chair and repeat
6. Last person sitting wins

Tips: Classic party game! Works best with music and space. Great for kids.`,

      "Simon Says": `How to Play:
1. One player is "Simon"
2. Simon gives commands starting with "Simon says..."
3. Players must follow commands with "Simon says"
4. If command doesn't start with "Simon says", don't follow it
5. Players who follow wrong commands or miss "Simon says" commands are out
6. Last player remaining wins and becomes next Simon

Tips: Classic kids' game! Great for following directions and attention.`,

      "Telephone": `How to Play:
1. Players sit in a line or circle
2. First player whispers a message to next player
3. Each player whispers what they heard to the next
4. Last player says the message out loud
5. Compare to original - usually very different!
6. Rotate who starts

Tips: Keep messages simple. The funnier the better! Great for all ages.`,

      "Wavelength": `How to Play:
1. Divide into two teams
2. One player from a team sees a target on a spectrum (e.g., "Hot" to "Cold")
3. The player gives a clue that hints where the target is on that spectrum
4. Teammates discuss and place a marker where they think the target is
5. Closer guesses score more points
6. Teams alternate turns
7. First team to reach the point goal wins

Tips: Be creative with clues! The spectrum can be abstract (e.g., "Good Movie" to "Bad Movie"). Great party game!`,

      "Decrypto": `How to Play:
1. Divide into two teams
2. Each team gets 4 secret words
3. One player gives clues to help teammates guess which word
4. Other team tries to intercept and guess the words
5. Teams score by correctly guessing their own words
6. Teams lose if opponents intercept their code
7. First team to score 2 interception points wins, or first to 2 code-breaking points

Tips: Use creative clues that only your team will understand. Great deduction game!`,

      "The Mind": `How to Play:
1. Players work together (not competing)
2. Each player gets number cards
3. Goal: Play cards in ascending order without communicating
4. Players must play cards simultaneously when they think it's time
5. If cards are played in wrong order, lose a life
6. Complete all levels to win
7. No talking, gestures, or signals allowed!

Tips: Requires intuition and group harmony. Very unique cooperative game!`,

      "Exploding Kittens": `How to Play:
1. Deal cards to all players
2. Players take turns playing cards (skip, attack, see the future, etc.)
3. End your turn by drawing a card
4. If you draw an Exploding Kitten, you're out unless you have a Defuse card
5. Last player remaining wins
6. Use action cards strategically to avoid or pass kittens

Tips: Fast and chaotic! Great for quick games. Family-friendly version available.`,

      "Jungle Speed": `How to Play:
1. Deal all cards face down to players
2. Players flip cards simultaneously
3. When two players have matching symbols, grab the totem in the center
4. Player who grabs totem gives their cards to the slower player
5. First player to get rid of all cards wins
6. Watch for special cards that change the rules!

Tips: Fast reflexes required! Can get competitive. Great party game.`,

      "Two Rooms and a Boom": `How to Play:
1. Divide players into two rooms
2. Each player has a secret role (President, Bomber, etc.)
3. Players exchange hostages between rooms each round
4. President and Bomber try to end in different rooms
5. Other roles have different objectives
6. After set number of rounds, reveal roles
7. Teams win based on their objectives

Tips: Best with large groups (10+). Requires space for two separate areas. Great social deduction game!`,

      "Sushi Go!": `How to Play:
1. Deal cards to all players
2. Each round, players simultaneously pick a card to keep
3. Pass remaining cards to the left
4. Continue until all cards are chosen
5. Score points based on card combinations
6. Play 3 rounds, highest total score wins
7. Different cards score differently (pudding, sashimi, tempura, etc.)

Tips: Quick and cute! Easy to learn, fun for families.`,

      "Balderdash": `How to Play:
1. One player reads a word, movie title, or person that others don't know
2. All players write a fake definition/plot/biography
3. Mix real answer with fake ones and read all aloud
4. Players vote on which they think is real
5. Score points for guessing correctly or fooling others
6. Rotate who reads
7. Player with most points wins

Tips: Be creative with your fake answers! Great party game for laughs.`,

      "Trivial Pursuit": `How to Play:
1. Players move around board by rolling dice
2. Land on colored spaces to answer questions in that category
3. Answer correctly to collect colored wedges
4. Collect all 6 wedges (one per category)
5. Move to center and answer final question
6. First to collect all wedges and answer final question wins

Tips: Great for trivia lovers! Can take a while. Classic knowledge game.`,

      "Rummy": `How to Play:
1. Deal 7 cards to each player (or 10 for 2 players)
2. Goal: Make sets (3+ of same rank) or runs (3+ consecutive same suit)
3. Draw a card, then discard one
4. Lay down melds when you have valid sets/runs
5. First to get rid of all cards wins
6. Score points for cards left in opponents' hands

Tips: Classic card game! Great for families.`,

      "Gin Rummy": `How to Play:
1. Deal 10 cards to each player (2 players)
2. Goal: Make sets or runs, with all cards in valid combinations
3. Draw from deck or discard pile
4. Discard one card each turn
5. "Knock" when you can form valid combinations
6. Opponent can lay off unmatched cards on your sets/runs
7. Lowest deadwood (unmatched cards) wins

Tips: More strategic than regular Rummy. Great 2-player game.`,

      "Blackjack (21)": `How to Play:
1. Dealer gives 2 cards to each player and themselves
2. Players try to get closest to 21 without going over
3. Players can "hit" (take another card) or "stand" (keep current total)
4. Face cards = 10, Ace = 1 or 11
5. Dealer must hit on 16 or less, stand on 17+
6. Closest to 21 without busting wins
7. Blackjack (Ace + 10) pays extra

Tips: Classic casino game! Can play without betting.`,

      "Go Fish": `How to Play:
1. Deal 5-7 cards to each player (depending on players)
2. Players take turns asking others for specific ranks
3. "Do you have any [rank]?"
4. If yes, give all cards of that rank; if no, say "Go Fish" and draw
5. When you get 4 of a kind, set them down
6. First to run out of cards wins

Tips: Remember what others asked for! Great for kids and families.`,

      "War": `How to Play:
1. Deal all cards evenly to players
2. Players simultaneously flip top card
3. Highest card wins (Ace high, 2 low)
4. Winner takes all cards from that round
5. If cards tie, "war" - each player puts 3 cards down, flips 4th
6. Highest card wins all cards
7. Player who collects all cards wins

Tips: Pure luck game! Great for kids. Can take a while.`,

      "Kemps": `How to Play:
1. Play in teams of 2, sitting across from partner
2. Goal: Get 4 of a kind with your partner
3. When you have 4 of a kind, signal your partner secretly
4. Partner calls "Kemps!" when they see your signal
5. If correct, team gets a point
6. If wrong or opponents call "Stop Kemps!" first, other team gets point
7. First to 5 points wins

Tips: Develop secret signals with partner! Fast and fun.`,

      "Cheat (I Doubt It)": `How to Play:
1. Deal all cards to players
2. Players take turns placing cards face down, claiming a rank
3. You can lie about what you're playing
4. Any player can call "I Doubt It" or "Cheat"
5. If caught lying, take all cards in the pile
6. If accuser is wrong, they take the pile
7. First to get rid of all cards wins

Tips: Bluffing game! Great for reading people.`,

      "Old Maid": `How to Play:
1. Remove one queen from deck, deal remaining cards
2. Players discard all pairs from their hand
3. Take turns drawing one card from player on left
4. Discard any new pairs formed
5. Continue until all pairs are discarded
6. Player left with the unmatched queen (Old Maid) loses

Tips: Classic kids' game! Simple and fun.`,

      "Cribbage": `How to Play:
1. Deal 6 cards to each player, each discards 2 to "crib"
2. Cut deck, turn up starter card
3. Players alternate playing cards, trying to reach 31
4. Score points for pairs, runs, 15s, 31s
5. After play, score hands (including starter)
6. Move pegs on board to track score
7. First to 121 points wins

Tips: Classic 2-player game! Requires a cribbage board.`,

      "Mao": `How to Play:
1. Deal cards to all players
2. Place one card face up to start
3. Players take turns playing cards following secret rules
4. Rules are discovered through play (can't be told)
5. If you break a rule, get a penalty card
6. First to get rid of all cards wins
7. New players must discover rules themselves!

Tips: Very meta game! Rules vary by group.`,

      "Telestrations After Dark": `How to Play:
1. Each player gets a sketchbook and marker
2. Write a word/phrase, pass to next player
3. Next player draws it, pass to next
4. Next player writes what they think the drawing is
5. Continue alternating drawing/writing
6. See how the original word changed!
7. Adult/raunchy version of classic game

Tips: Not for kids! Hilarious results. Great party game.`,

      "Hearts": `How to Play:
1. Deal all cards to 4 players
2. Pass 3 cards to another player before each round
3. Player with 2 of clubs leads first trick
4. Follow suit if possible, otherwise play any card
5. Highest card of led suit wins trick
6. Avoid taking hearts and queen of spades (they're penalty points)
7. Player with fewest points after all cards played wins

Tips: Classic trick-taking game! Strategy matters.`,

      "Euchre": `How to Play:
1. Play with 4 players in partnerships
2. Deal 5 cards to each player
3. Turn up one card to determine trump suit
4. Players bid on whether to accept trump
5. Bidding team tries to take 3+ tricks
6. Other team tries to stop them
7. Score points for successful bids

Tips: Popular in Midwest! Fast-paced card game.`,

      "Pinochle": `How to Play:
1. Play with 4 players in partnerships
2. Use special 48-card deck (two of each card 9-A)
3. Bid on how many points your team can make
4. Melding phase: Lay down point-scoring combinations
5. Trick-taking phase: Play cards to win tricks
6. Score points from melds and tricks
7. First team to reach point goal wins

Tips: Complex but fun! Requires special deck.`,

      "Canasta": `How to Play:
1. Play with 4 players in partnerships
2. Goal: Make melds of 7+ cards of same rank
3. Draw 2 cards, discard 1 each turn
4. Canasta (7+ cards) scores big points
5. Need natural canasta (no wilds) to go out
6. First team to reach point goal wins
7. Use wild cards (jokers, 2s) strategically

Tips: Classic rummy variant! Can take a while.`,

      "Crazy Eights (Uno)": `How to Play:
1. Deal 7 cards to each player
2. Turn over top card to start discard pile
3. Play a card matching suit or rank
4. 8s (or special cards in Uno) are wild
5. Draw if you can't play
6. First to get rid of all cards wins
7. Call "Uno!" when you have one card left

Tips: Classic simple card game! Great for all ages.`,

      "Solitaire (Klondike)": `How to Play:
1. Deal 7 piles with increasing face-down cards
2. Turn over top card of each pile
3. Build down in alternating colors (red on black, etc.)
4. Move cards to foundation piles (Ace to King, same suit)
5. Draw from deck 1 or 3 cards at a time
6. Use empty tableau spaces for Kings
7. Win by moving all cards to foundation piles

Tips: Classic solo game! Great for passing time.`,

      "Backgammon": `How to Play:
1. Set up pieces on board (15 per player)
2. Roll dice to move pieces
3. Move pieces toward your home board
4. Hit opponent's single pieces to send them to bar
5. Bear off pieces once all in home board
6. First to bear off all pieces wins
7. Can double stakes during game

Tips: Classic strategy game! Mix of luck and skill.`,

      "Go": `How to Play:
1. Play on 19x19 grid (or smaller for beginners)
2. Players alternate placing stones (black and white)
3. Surround opponent's stones to capture them
4. Control territory by surrounding empty areas
5. Game ends when both players pass
6. Count controlled territory and captured stones
7. Player with more territory wins

Tips: Very strategic! Simpler than it looks, deeper than chess.`,

      "Bridge": `How to Play:
1. Play with 4 players in partnerships
2. Deal 13 cards to each player
3. Bidding phase: Determine trump suit and contract
4. Play phase: Try to make your bid
5. Score points for making contracts
6. Use strategy and communication with partner
7. Complex scoring system

Tips: Most complex card game! Requires serious study.`,

      "Spoons": `How to Play:
1. Place spoons in center (one fewer than players)
2. Deal 4 cards to each player
3. Dealer takes card from deck, discards one, passes deck
4. Players simultaneously pass cards around
5. First to get 4 of a kind grabs a spoon
6. Everyone else grabs spoons - person without one is out
7. Remove one spoon and continue

Tips: Fast and chaotic! Watch for 4 of a kind. Great party game.`,

      "License Plate Game": `How to Play:
1. Players look for license plates while traveling
2. Try to find plates from all 50 states (or different countries/regions)
3. Keep a list of states found
4. First to find a certain number wins, or play for the entire trip
5. Can also look for interesting combinations of letters/numbers

Tips: Great for long car trips. Keep a notebook to track findings.`,

      "Yellow Car / Slug Bug": `How to Play:
1. Players watch for yellow cars (or Volkswagen Beetles for "Slug Bug")
2. When someone spots one, they call it out and get a point
3. First to reach a certain number of points wins
4. Can play for the entire trip or set a time limit

Tips: Works best in areas with moderate traffic. Be safe - driver shouldn't play!`,

      "Quiet Game": `How to Play:
1. All players must remain completely silent
2. First person to make a sound loses
3. Last person quiet wins
4. Can set a time limit or play until someone breaks

Tips: Great for calming down groups. Works well with kids who need a quiet moment.`,

      "Odd/Even License Plates": `How to Play:
1. Players look at license plate numbers
2. Determine if the last digit is odd or even
3. Players can bet on odd or even, or just observe
4. Track patterns or play competitively

Tips: Simple observation game. Works well for passing time during travel.`,

      "Radio Roulette": `How to Play:
1. Players take turns changing the radio station
2. Each player gets a set amount of time (e.g., 30 seconds) per station
3. Players can skip songs they don't like
4. Continue rotating through stations
5. Can vote on favorite songs or just enjoy the variety

Tips: Great for discovering new music. Works best with multiple radio options.`,

      "License Plate Words": `How to Play:
1. Players look at license plate letters
2. Try to form words using the letters in order
3. Players share their word creations
4. Most creative or funniest word wins each round
5. Continue with new plates

Tips: Be creative with letter combinations. Some plates are easier than others!`,

      "Geographical Chain": `How to Play:
1. One player says a place name (city, country, state, etc.)
2. Next player says a place starting with the last letter of the previous place
3. Continue the chain (e.g., "Paris" -> "Seattle" -> "Egypt")
4. If someone can't think of a place, they're out
5. Continue until one player remains

Tips: Allow any type of geographical location. Great for testing geography knowledge.`,

      "Guess the Occupation": `How to Play:
1. Players observe people around them
2. Take turns guessing what someone's occupation might be
3. Players can ask yes-or-no questions or make direct guesses
4. Most creative or accurate guesses win
5. Continue with new people

Tips: Be respectful and don't stare. Great for people-watching situations.`,

      "The Movie Plot Twist": `How to Play:
1. One player describes a well-known movie plot
2. Other players try to guess the movie
3. The describer can add a fake "plot twist" to make it harder
4. First to guess correctly becomes the next describer
5. Continue rotating

Tips: Mix easy and hard movies. The fake twists make it more challenging and fun.`,

      "The Acronym Game": `How to Play:
1. Players look at signs, license plates, or other text with letters
2. Create funny or creative acronyms from the letters
3. Players share their acronyms
4. Vote on the funniest or most creative
5. Continue with new letter combinations

Tips: Be creative and silly. Works great when you see interesting letter combinations.`,

      "Word Ladder": `How to Play:
1. One player chooses two words of the same length
2. Players try to create a chain of words, changing one letter at a time
3. Each word must be a real word
4. First to complete the ladder wins
5. Example: CAT -> BAT -> BIT -> BOT -> DOT

Tips: Start with simple 3-letter words. Increase difficulty with longer words.`,

      "One Word Story": `How to Play:
1. Players sit in a circle
2. One player says one word to start a story
3. Each player adds exactly one word
4. Continue around the circle, building a sentence and story
5. Story continues as long as you want

Tips: Keep it simple - one word at a time. Let the story flow naturally.`,

      "Opposite Day": `How to Play:
1. Players must say the opposite of what they mean
2. If someone says what they actually mean, they're out
3. Continue until one player remains
4. Can set a time limit or play until someone breaks

Tips: This gets confusing quickly! Great for laughs and testing mental flexibility.`,

      "Power Hour": `How to Play:
1. Set a timer for exactly 60 minutes
2. Every minute, players take a shot (or sip of drink)
3. Play music with songs that are about 1 minute long
4. Continue for the full hour
5. Track how many shots/sips completed

Tips: Pace yourself! Not for everyone. Make sure everyone is comfortable with the pace.`,

      "Drunk Jenga": `How to Play:
1. Write rules/drinking challenges on Jenga blocks
2. Set up Jenga tower normally
3. Players take turns removing blocks
4. When you remove a block, read and follow the rule on it
5. Player who knocks over the tower drinks
6. Continue until tower falls

Tips: Great party game! Can customize rules for your group.`,

      "Quarters": `How to Play:
1. Players take turns bouncing a quarter into a cup
2. If you make it, assign a drink to another player
3. If you miss, you drink
4. Continue rotating turns
5. Can play with teams or individually

Tips: Practice your aim! Classic drinking game.`,

      "Ride the Bus": `How to Play:
1. Deal cards face down in a pyramid (1, 2, 3, 4, 5 cards)
2. Player guesses if next card is higher or lower
3. Correct guesses move to next level
4. Wrong guesses mean you drink and start over
5. Complete all levels to "ride the bus" and win

Tips: Mix of luck and strategy. Popular drinking game.`,

      "Most Likely To...": `How to Play:
1. One player asks "Who is most likely to [do something]?"
2. All players point to who they think
3. Person with most votes drinks (or does a challenge)
4. Rotate who asks questions
5. Continue with new questions

Tips: Great icebreaker! Can get personal, so keep it fun.`,

      "Higher or Lower": `How to Play:
1. One player draws a card
2. Next player guesses if next card is higher or lower
3. If correct, continue; if wrong, drink and start over
4. Can play with multiple cards in a row
5. Longest streak wins

Tips: Simple but fun! Classic card-based drinking game.`,

      "Cheers to the Governor": `How to Play:
1. Players count from 1 to 21 around the circle
2. On 7, 14, 21, say "Cheers to the Governor" instead
3. Player who says the number drinks
4. Add rules for other numbers (e.g., multiples of 3)
5. Make mistakes and you drink

Tips: Gets harder as you add rules! Great party game.`,

      "True or False": `How to Play:
1. One player makes a statement about themselves
2. Other players guess if it's true or false
3. Reveal the answer
4. Players who guessed wrong drink
5. Rotate who makes statements

Tips: Great for getting to know people! Mix of truth and lies.`,

      "Thumper": `How to Play:
1. Each player has a hand signal/gesture
2. One player starts by doing their signal and someone else's
3. That person does their signal and another person's
4. Keep the rhythm going
5. If you mess up or are too slow, you're out
6. Last person remaining wins

Tips: Fast-paced! Great for parties. Requires quick reflexes.`,

      "Twenty-One (21)": `How to Play:
1. Players count from 1 to 21 around the circle
2. Each player can say 1, 2, or 3 numbers
3. Player who says "21" drinks
4. That player starts the next round
5. Continue playing rounds

Tips: Strategy game! Try to force others to say 21.`,

      "Straight Face": `How to Play:
1. One player reads funny statements or jokes
2. Other players try not to laugh
3. If you laugh or smile, you're out
4. Last person with straight face wins
5. Rotate who reads

Tips: Harder than it sounds! Great for laughs.`,

      "Caps": `How to Play:
1. Set up cups in triangle formation (like beer pong)
2. Teams take turns throwing bottle caps into cups
3. If cap lands in cup, that cup is removed
4. First team to eliminate all opponent's cups wins
5. Can play with drinking or just for points

Tips: Simpler version of beer pong. Great for parties!`,

      "Indian Poker": `How to Play:
1. Each player gets one card, holds it to forehead (can't see own card)
2. Players can see everyone else's cards
3. Betting round - players bet based on what they see
4. Reveal cards, highest card wins the pot
5. Continue with new hands

Tips: Hilarious game! Great for reading people and bluffing.`,

      "Pyramid": `How to Play:
1. Deal cards face down in pyramid (1, 2, 3, 4, 5, 6, 7 cards)
2. Turn over bottom row
3. Players try to make pairs that add up to 13 (King=13, Queen=12, etc.)
4. Remove pairs to reveal cards above
5. Clear entire pyramid to win

Tips: Solitaire-style drinking game. Can play solo or with others.`,

      "Fives": `How to Play:
1. Players take turns rolling dice
2. Try to roll specific combinations (e.g., 5s)
3. If you roll target, assign drinks
4. If you don't, you drink
5. Continue rotating

Tips: Simple dice game! Great for quick rounds.`,

      "Most Likely To...": `How to Play:
1. One player asks "Who is most likely to [do something]?"
2. All players point to who they think
3. Person with most votes drinks (or does a challenge)
4. Rotate who asks questions
5. Continue with new questions

Tips: Great icebreaker! Can get personal, so keep it fun.`,

      "Pin the Tail on the Donkey": `How to Play:
1. Hang picture of donkey (without tail) on wall
2. Blindfold first player
3. Spin them around a few times
4. Player tries to pin tail in correct spot
5. Mark where they placed it
6. Closest to correct spot wins
7. Continue with all players

Tips: Classic kids' party game! Great for birthdays.`,

      "Freeze Dance": `How to Play:
1. Play music while kids dance
2. When music stops, everyone must freeze
3. Anyone still moving is out
4. Start music again
5. Last person dancing wins
6. Can play multiple rounds

Tips: Great for kids' parties! Gets them moving and having fun.`,

      "Hot Potato": `How to Play:
1. Players sit in a circle
2. Pass an object (or imaginary potato) around quickly
3. When music stops or timer goes off, person holding it is out
4. Remove one player and continue
5. Last person remaining wins

Tips: Classic kids' game! Works with any small object.`,

      "Limbo": `How to Play:
1. Two people hold a stick/rope horizontally
2. Players take turns going under it
3. Lower the stick after each round
4. If you touch the stick or fall, you're out
5. Last person remaining wins
6. Play music for atmosphere

Tips: Great physical game! Works best with flexible players.`,

      "Egg and Spoon Race": `How to Play:
1. Give each player an egg on a spoon
2. Set up a start and finish line
3. Players race while balancing egg on spoon
4. If egg falls, pick it up and continue
5. First to finish without dropping egg wins
6. Can use hard-boiled eggs for safety

Tips: Classic outdoor game! Great for parties and picnics.`,

      "Simple Treasure Hunt": `How to Play:
1. Hide clues or items around the area
2. Give players first clue or map
3. Players follow clues to find next one
4. Continue until they find the treasure
5. First to find treasure wins
6. Can play individually or in teams

Tips: Great for kids! Adjust difficulty based on age.`,

      "Red Light, Green Light": `How to Play:
1. One player is the "stoplight" at the finish line
2. Other players start at the start line
3. Stoplight says "Green Light" - players move forward
4. Stoplight says "Red Light" and turns around
5. Anyone still moving is out
6. First to reach stoplight wins and becomes new stoplight

Tips: Classic outdoor game! Great for kids.`,

      "Duck, Duck, Goose": `How to Play:
1. Players sit in a circle
2. One player walks around tapping heads saying "Duck"
3. When they say "Goose," that person chases them
4. Tapper tries to sit in Goose's spot
5. If caught, tapper is out; if not, Goose becomes new tapper
6. Continue playing

Tips: Classic kids' game! Great for young children.`,

      "Sack Race": `How to Play:
1. Give each player a sack or pillowcase
2. Set up start and finish line
3. Players get in sacks and hop to finish line
4. First to cross finish line wins
5. Can do relay races with teams

Tips: Classic outdoor game! Great for parties and field days.`,

      "Cake Walk": `How to Play:
1. Set up numbered spots in a circle
2. Play music while players walk around
3. When music stops, players stand on a number
4. Draw a number - person on that number wins a prize
5. Continue for multiple rounds
6. Great for fundraisers or parties

Tips: Classic party game! Works well with music and prizes.`,

      "The Chocolate Game": `How to Play:
1. Place chocolate bar on plate with knife and fork
2. Players take turns rolling dice
3. When you roll a 6, put on hat/scarf/gloves
4. Try to cut and eat chocolate with knife and fork
5. Next person rolls, takes over when they get 6
6. First to finish chocolate wins

Tips: Hilarious game! Great for parties. Gets messy!`,

      "Sleeping Lions": `How to Play:
1. All players lie down and pretend to sleep
2. One player is the "hunter" who tries to make others laugh or move
3. If you move or laugh, you're out
4. Last "sleeping lion" wins
5. Rotate who is the hunter

Tips: Great quiet game for kids! Helps calm them down.`,

      "Pass the Parcel": `How to Play:
1. Wrap a prize in many layers of paper
2. Players sit in a circle
3. Play music while passing parcel around
4. When music stops, person holding it removes one layer
5. Continue until someone unwraps the prize
6. That person wins the prize

Tips: Classic party game! Great for birthdays.`,

      "Build-a-Fort Challenge": `How to Play:
1. Divide into teams
2. Give teams materials (blankets, pillows, chairs, etc.)
3. Set a time limit
4. Teams build the best fort they can
5. Judge forts on creativity, stability, size
6. Best fort wins

Tips: Great creative activity! Kids love building forts.`,

      "Guess the Drawing": `How to Play:
1. One player draws something (can't use words or letters)
2. Other players try to guess what it is
3. First to guess correctly wins a point
4. Rotate who draws
5. Player with most points wins

Tips: Like Pictionary but simpler! Great for kids.`,

      "Balloons in the Air": `How to Play:
1. Blow up several balloons
2. Players try to keep all balloons in the air
3. Can't use hands - use heads, feet, etc.
4. If a balloon touches the ground, you're out
5. Last person remaining wins
6. Can add more balloons to increase difficulty

Tips: Great active game! Works indoors or outdoors.`,

      "Ring Toss": `How to Play:
1. Set up posts or pegs at different distances
2. Players take turns tossing rings
3. Score points for landing rings on posts
4. Different posts can have different point values
5. Player with most points wins
6. Can play multiple rounds

Tips: Classic carnival game! Great for parties and events.`
    };

    // Return specific directions if available, otherwise generate generic ones
    if (directions[gameName]) {
      return directions[gameName];
    }

    // Generate generic directions based on game properties
    let genericDirections = `How to Play ${gameName}:\n\n`;
    
    genericDirections += `Setup:\n`;
    genericDirections += `- This game works best with ${playerRange.includes('Unlimited') ? 'any number of' : playerRange} players\n`;
    genericDirections += `- Suitable for ages ${ageRange}\n`;
    genericDirections += `- Best played in: ${setting}\n\n`;
    
    genericDirections += `Gameplay:\n`;
    if (type.toLowerCase().includes('competitive')) {
      genericDirections += `- This is a competitive game where players compete to win\n`;
    } else {
      genericDirections += `- This is a fun, casual game focused on enjoyment\n`;
    }
    
    genericDirections += `- Play time: ${playTime}\n`;
    genericDirections += `- Pace: ${pace}\n\n`;
    
    genericDirections += `Tips:\n`;
    if (parseInt(skillLuck) <= 3) {
      genericDirections += `- This game relies heavily on luck, so anyone can win!\n`;
    } else if (parseInt(skillLuck) >= 8) {
      genericDirections += `- This game requires skill and strategy - practice makes perfect!\n`;
    } else {
      genericDirections += `- This game balances luck and skill - both matter!\n`;
    }
    
    genericDirections += `- Make sure everyone understands the rules before starting\n`;
    genericDirections += `- Adjust difficulty based on the age group\n`;

    return genericDirections;
  };

  return {
    name: gameName,
    description: `${gameName} is a ${type.toLowerCase()} game perfect for ${setting.toLowerCase()}. ` +
                 `It's suitable for ${ageRange} and works with ${playerRange} players. ` +
                 `The game has a ${pace.toLowerCase()} pace and typically takes ${playTime.toLowerCase()}.`,
    directions: generateDirections(),
    details: {
      playerRange,
      skillLuck,
      type,
      playTime,
      ageRange,
      setting,
      pace
    }
  };
};

