import React, { useState, useEffect } from 'react';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import QuestionFlow from './components/Questionnaire/QuestionFlow';
import HistoryTab from './components/History/HistoryTab';
import { getCurrentUser, logout } from './utils/auth';
import './styles/App.css';

function App() {
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState('login');
  const [currentView, setCurrentView] = useState('home');

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  const handleLogin = () => {
    setUser(getCurrentUser());
    setShowAuth(null);
  };

  const handleSignup = () => {
    setUser(getCurrentUser());
    setShowAuth(null);
  };

  const handleLogout = () => {
    logout();
    setUser(null);
    setCurrentView('home');
  };

  if (!user) {
    return (
      <div className="app">
        {showAuth === 'login' ? (
          <div>
            <Login onLogin={handleLogin} />
            <p style={{ textAlign: 'center', marginTop: '20px', color: '#ccc' }}>
              Don't have an account?{' '}
              <button 
                onClick={() => setShowAuth('signup')}
                style={{
                  background: 'none',
                  color: 'white',
                  border: 'none',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  fontSize: 'inherit'
                }}
              >
                Sign Up
              </button>
            </p>
          </div>
        ) : (
          <div>
            <Signup onSignup={handleSignup} />
            <p style={{ textAlign: 'center', marginTop: '20px', color: '#ccc' }}>
              Already have an account?{' '}
              <button 
                onClick={() => setShowAuth('login')}
                style={{
                  background: 'none',
                  color: 'white',
                  border: 'none',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  fontSize: 'inherit'
                }}
              >
                Login
              </button>
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <button 
          className={currentView === 'home' ? 'active' : ''}
          onClick={() => setCurrentView('home')}
        >
          Home
        </button>
        <button 
          className={currentView === 'history' ? 'active' : ''}
          onClick={() => setCurrentView('history')}
        >
          History
        </button>
        <button onClick={handleLogout}>Logout</button>
      </nav>

      {currentView === 'home' && (
        <div className="home-screen">
          <h1>Game Recommender</h1>
          <div className="home-buttons">
            <button 
              className="primary-button"
              onClick={() => setCurrentView('questionnaire')}
            >
              Manual Enter
            </button>
          </div>
        </div>
      )}

      {currentView === 'questionnaire' && (
        <QuestionFlow />
      )}

      {currentView === 'history' && <HistoryTab />}
    </div>
  );
}

export default App;
