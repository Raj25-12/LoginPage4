import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import Register from './components/Register';
import Login from './components/Login';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  React.useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) setIsAuthenticated(true);
  }, []);

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setCurrentPage('home');
  };

  const Home = () => (
    <div className="home-container">
      {isAuthenticated ? (
        <header className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          <p>
            Welcome back to My App! Edit <code>src/App.js</code> and save to reload.
          </p>
          <a
            className="App-link"
            href="https://reactjs.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn React
          </a>
        </header>
      ) : (
        <div className="auth-prompt">
          <h1>Welcome to My App</h1>
          <p>Please complete login or registration to access the home page.</p>
          <div className="auth-buttons">
            <button 
              className="nav-btn login-prompt-btn"
              onClick={() => setCurrentPage('login')}
            >
              Login
            </button>
            <button 
              className="nav-btn register-prompt-btn"
              onClick={() => setCurrentPage('register')}
            >
              Register
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-brand">My App {isAuthenticated ? '(Logged In)' : ''}</div>
        <div className="nav-links">
          <button 
            className={`nav-btn ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => setCurrentPage('home')}
          >
            Home
          </button>
          {!isAuthenticated && (
            <>
              <button 
                className={`nav-btn ${currentPage === 'login' ? 'active' : ''}`}
                onClick={() => setCurrentPage('login')}
              >
                Login
              </button>
              <button 
                className={`nav-btn ${currentPage === 'register' ? 'active' : ''}`}
                onClick={() => setCurrentPage('register')}
              >
                Register
              </button>
            </>
          )}
          {isAuthenticated && (
            <button 
              className="nav-btn logout-btn"
              onClick={() => {
                setIsAuthenticated(false);
                setCurrentPage('home');
              }}
            >
              Logout
            </button>
          )}
        </div>
      </nav>
      <main className="main-content">
        {currentPage === 'login' ? <Login onAuthSuccess={handleAuthSuccess} /> : currentPage === 'register' ? <Register onAuthSuccess={handleAuthSuccess} /> : <Home />}
      </main>
    </div>
  );
}

export default App;

