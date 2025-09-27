import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import styles from './Home.module.css';

const Home: React.FC = () => {
  const [studyInput, setStudyInput] = useState<string>('');
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSearch = () => {
    if (studyInput.trim()) {
      console.log('Searching for:', studyInput);
      // Navigate to study room when user types anything
      navigate('/study-room');
    }
  };

  const handleStartSession = () => {
    console.log('Starting study session');
    // Navigate to study room when starting a session
    navigate('/study-room');
  };

  const handleLogout = async () => {
    try {
      await signOut();
      // Navigate to auth page after successful logout
      navigate('/auth');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const getUserDisplayName = () => {
    if (user?.user_metadata?.full_name) {
      return user.user_metadata.full_name;
    }
    return user?.email?.split('@')[0] || 'User';
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.headerContent}>
            <div className={styles.logo}>
              <div className={styles.logoIcon}>📚</div>
              <span className={styles.logoText}>StudyPartner</span>
            </div>
            <div className={styles.userSection}>
              <span className={styles.userName}>Hello, {getUserDisplayName()}</span>
              <button 
                className={styles.logoutBtn}
                onClick={handleLogout}
                aria-label="Logout"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Find study partners{' '}
              <span className={styles.highlight}>instantly</span>.{' '}
              Learn faster together.
            </h1>
            <p className={styles.heroSubtext}>
              Connect with students studying the same subjects and accelerate your learning journey through collaborative study sessions.
            </p>
            
            <div className={styles.searchContainer}>
              <div className={styles.inputGroup}>
                <input 
                  type="text" 
                  className={styles.studyInput} 
                  placeholder="What do you want to study today?"
                  value={studyInput}
                  onChange={(e) => setStudyInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  aria-label="What do you want to study today?"
                />
                <button 
                  className={styles.searchBtn}
                  onClick={handleSearch}
                  aria-label="Search"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
              <button 
                className={styles.ctaBtn}
                onClick={handleStartSession}
              >
                Start a Study Session
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* Background Elements */}
        <div className={styles.backgroundElements}>
          <div className={`${styles.gradientOrb} ${styles.orb1}`}></div>
          <div className={`${styles.gradientOrb} ${styles.orb2}`}></div>
          <div className={`${styles.gradientOrb} ${styles.orb3}`}></div>
          <div className={`${styles.geometricShape} ${styles.shape1}`}></div>
          <div className={`${styles.geometricShape} ${styles.shape2}`}></div>
          <div className={`${styles.geometricShape} ${styles.shape3}`}></div>
        </div>
      </main>
    </div>
  );
};

export default Home;
