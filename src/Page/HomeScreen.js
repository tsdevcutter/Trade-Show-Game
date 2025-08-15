import React, { useState } from 'react'
import LeaderBoard from '../components/LeaderBoard';
import GameRegistration from '../components/GameRegistration';
import Quizz from '../components/Quizz';

function HomeScreen() {

    const [currentScreen, setCurrentScreen]                = useState('leaderboard');
    const [animating, setAnimating]                        = useState(false);
    const [animationClass, setAnimationClass]              = useState('');
    const [message, setMessage]                            = useState({});

    const [processing, setProcessingMain]                  = useState(false);

    /////////////////////////////
    const [currentUser, setCurrentUser]                    = useState(null);
    const [currentTimer, setCurrentTimer]                  = useState(120);
    const [activeQuizz, setActiveQuizz]                    = useState(false);
    /////////////////////////////
    const [activeCategoryId, setActiveCategoryId]          = useState(null);
    const [activeCategoryName, setActiveCategoryName]      = useState("");
    /////////////////////////////

    /////////////////////////////
    const [dontHidePrevious, setDontHidePrevious]           = useState(true);
    /////////////////////////////

    const handleNext = () => {
        setAnimationClass('animate-out');
        setAnimating(true);

        setTimeout(() => {
        // Move to next screen
        if (currentScreen === 'leaderboard') {
            setCurrentScreen('game');
        } else if (currentScreen === 'game') {
            setCurrentScreen('quizz');
        }

        setAnimationClass('animate-in');
        setTimeout(() => {
            setAnimating(false);
            setAnimationClass('');
        }, 500);
      }, 500);
  };

  const renderCurrentComponent = () => {
    switch (currentScreen) {
      case 'leaderboard':
        return <LeaderBoard />;
      case 'game':
        return <GameRegistration 
                  currentUser={currentUser} 
                  setCurrentUser={setCurrentUser} 
                  activeCategoryId={activeCategoryId}
                  setActiveCategoryId={setActiveCategoryId}
                  activeCategoryName={activeCategoryName}
                  setActiveCategoryName={setActiveCategoryName}
                  setMessage={setMessage}
                  setProcessingMain={setProcessingMain}
                  />;
      case 'quizz':
        return <Quizz 
                  activeQuizz={activeQuizz}
                  setActiveQuizz={setActiveQuizz} 
                  currentUser={currentUser} 
                  activeCategoryId={activeCategoryId}
                  activeCategoryName={activeCategoryName}
                  currentTimer={currentTimer}
                  setCurrentTimer={setCurrentTimer}
                  setProcessingMain={setProcessingMain}
                  setDontHidePrevious={setDontHidePrevious}
                  setMessage={setMessage}
                   />;
      default:
        return null;
    }
  };

  const handlePrevious = () => {
    setAnimationClass('animate-out-right');
    setAnimating(true);

    setTimeout(() => {
      if (currentScreen === 'game') {
        setCurrentScreen('leaderboard');
      } else if (currentScreen === 'quizz') {
        setCurrentScreen('game');
      }

      setAnimationClass('animate-in-left');
      setTimeout(() => {
        setAnimating(false);
        setAnimationClass('');
      }, 500);
    }, 500);
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 flex-column">
        <div className="top-position-label">        
          {
              message && (
                <div className={message.alert}>
                  {message.text}
                </div>
              )
            }
        </div>

        <div className={`base-card d-flex justify-content-center ${animationClass}`} >
            {renderCurrentComponent()}
        </div>
        
         {!animating && (
        <div className="foot-position-bot mt-4 d-flex gap-3">
          {
            dontHidePrevious &&
            (currentScreen === 'game' || currentScreen === 'quizz') && (
              <button className="btn btn-secondary btn-prevo" onClick={handlePrevious}>
                Previous
              </button>
            )
          }

          {currentScreen !== 'quizz' && (
            <button className="btn btn-primar" onClick={handleNext}>
              Next
            </button>
          )}
        </div>
      )}

      {
        processing && (
          <div className="process-abso">
            <div className="loader"></div>
          </div>
        )
      }
    </div>
  )
}

export default HomeScreen