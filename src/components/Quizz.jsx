import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { FaSadCry } from 'react-icons/fa';
import imgTimeUp from '../assets/cjm-timeout.png';
import imgDone from '../assets/cjm-done.png';

function Quizz({activeQuizz, setActiveQuizz, currentUser, activeCategoryId, activeCategoryName, currentTimer, 
  setCurrentTimer, setProcessingMain, setDontHidePrevious, setMessage}) {

  const [currentIndex, setCurrentIndex]               = useState(0);
  const [selectedAnswer, setSelectedAnswer]           = useState("");
  const [skippedQuestions, setSkippedQuestions]       = useState([]);
  const [processButton, setProcessButton]             = useState(false);

  const [totalAnswers, setTotalAnswers]               = useState(0);
  const [turnOnReset, setTurnOnReset]                 = useState(false);

  const [questionCount, setQuestionCounting]          = useState(0);
  const [currentAnswers, setCurrentAnswers]           = useState([]);
  const [imageType ,setImageType]                     = useState("");
  const [currentQuestions, setCurrentQuestions]       = useState([]);
  const [userTotalScore, setUserTotalScore]           = useState("");

  useEffect(() => {
    if(activeCategoryId){
      collectQuestionsByOrder();
    }    
  },[])

  useEffect(() => {
      if (!activeQuizz) return;
      const timer = setInterval(() => {
        setCurrentTimer(prev => {
          if (prev <= 1) {
            clearInterval(timer);
             console.log("#Time Up#");
             setImageType(imgTimeUp);
             setActiveQuizz(false); // End quiz
             setTurnOnReset(true);
             handleCollectTotal();
             handleGameFinish();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
  }, [activeQuizz]);
  
  const collectQuestionsByOrder = async () => {
      try{

        const results = await axios.get("https://cjpharmacy.co.za/include/api.php?brief-category="+activeCategoryId);
        //console.log(results.data);
        setCurrentQuestions(results.data.data);
      }catch(err){
        console.log(err)
      }
  }

  const handleNext = () => {
        const currentQ = currentQuestions[currentIndex];
        
        if(questionCount < currentQuestions.length - 1){
          setQuestionCounting(prev => prev + 1);
        }

        if (selectedAnswer !== "") {
             
           if(currentQ.realAnswer === selectedAnswer){
               setTotalAnswers(prev => prev + 1);
           }

           const resultAnswer = {
              "scoring" : "1001",
              "clientId"   : currentUser.id,
              "categoryId" : activeCategoryId,
              "answer" : selectedAnswer,
              "realAnswer" : currentQ.realAnswer,  
              "questionId" : currentQ.id,            
           }
           
          // console.log(resultAnswer);
           axios.post("https://cjpharmacy.co.za/include/api.php", resultAnswer);
        } else {
          console.log("No Selection:" +  currentIndex);
          // Save skipped question index
          setSkippedQuestions(prev => [...prev, currentIndex]);
        }

        setSelectedAnswer("");

        // Go to next question or handle skipped
        if (currentIndex < currentQuestions.length - 1 && (questionCount < currentQuestions.length - 1)) {
          setCurrentIndex(prev => prev + 1);
        } else if (skippedQuestions.length > 0) {
          // If there are skipped questions left, go back to them
          const nextSkipped = skippedQuestions[0];
          setSkippedQuestions(prev => prev.slice(1));
          setCurrentIndex(nextSkipped);
          
        } else {
          //console.log("((((((000000000))))))");
          setImageType(imgDone);
          setActiveQuizz(false); // End quiz
          setTurnOnReset(true);
          handleCollectTotal();
          handleGameFinish();
        }
  };

  const handleSubmitStartQuizz = async () => {

    try {

       const result = {
          "perioding"  : true,
          "clientId"   : currentUser.id,
          "categoryId" : activeCategoryId
        }

        setProcessButton(true);
        const results = await axios.post("https://cjpharmacy.co.za/include/api.php", result);
        /*
          console.log("))))))))))))))))))))))))");
          console.log(results);
          console.log(results.data.status);
          console.log("))))))))))))))))))))))))");
        */

        if(results.data.status === 200){
            setActiveQuizz(true);
            setDontHidePrevious(false);
        }else {
          setMessage({
              "text" : results.data.message,
              "alert" : "alert alert-danger"
            });
            ////////////////
            setTimeout(function() {
              setMessage({});
            }, 5000)
            ////////////////
        }
        setProcessButton(false);
    }catch(err){
      console.log(err);
      setProcessButton(false);
    }
  }

  const handleCollectTotal = async () => {
    try{

        setProcessButton(true);
        const results = await axios.get("https://cjpharmacy.co.za/include/api.php?total-on-quizz=" + activeCategoryId + "&client-quizz=" + currentUser.id);
        setUserTotalScore(results.data.data.total_correct);
        setProcessButton(false);
    }catch(err){
      console.log(err);
    }
  }

  const handleGameFinish = async () => {
    try{

        const objectUpdate = {
          "periodater" : 0,
          "clientId"   : currentUser.id,
          "categoryId" : activeCategoryId
        }
        
        setProcessButton(true);
        const results = await axios.put("https://cjpharmacy.co.za/include/api.php", objectUpdate, {
            headers: { 
              'Content-Type': 'application/json'
            },
          });

   
        setProcessButton(false);
    }catch(err){
      console.log(err);
    }
  }

  const currentQ = currentQuestions[currentIndex];

  return (
    <div className="box-item rounded shadow">
 
      {
        currentUser != null ?
        <div className="quiz-block">
               {
                  activeQuizz ?
                  <div className="active-quiz-on">
                      <div className="header-sect fleme-space">
                          <div className="info-head">
                            <h3>{currentUser.name} ({activeCategoryName})</h3>
                          </div>
                          <div className="timer-view">
                            <div className="time-block">
                              Time left: <span className="count-down-block">{currentTimer}</span>
                            </div>
                          </div>
                      </div>                      
                      <div className="question-box">
                          <h3 className="asking-titling">{currentQ.question} ?</h3>
                          <div className="answers-option">
                               <div className="answers-option">
                                  <button className={`ask-option ${selectedAnswer === 'answer1' ? "active" : ""}`}
                                    onClick={() => setSelectedAnswer('answer1')}>
                                    {currentQ.answer1}
                                  </button>
                                  <button className={`ask-option ${selectedAnswer === 'answer2' ? "active" : ""}`}
                                    onClick={() => setSelectedAnswer('answer2')}>
                                    {currentQ.answer2}
                                  </button>
                                  <button className={`ask-option ${selectedAnswer === 'answer3' ? "active" : ""}`}
                                    onClick={() => setSelectedAnswer('answer3')}>
                                    {currentQ.answer3}
                                  </button>
                                  <button 
                                    className={`ask-option ${selectedAnswer === 'answer4' ? "active" : ""}`}
                                    onClick={() => setSelectedAnswer('answer4')}>
                                    {currentQ.answer4}
                                  </button>
                              </div>
                          </div>
                      </div>
                      <div className="answers-summary fleme-space">
                          <div className="ques-count">
                              {currentIndex + 1} / {currentQuestions.length}
                          </div>
                          <div className="ques-button">
                              <button className="btn btn-danger" onClick={handleNext}>
                                Next Question
                              </button>
                          </div>
                      </div>
                  </div>
                  :
                  <div className="start-game text-center">
                    <h2 className="game-message">Are your ready to start the game</h2>
                    {
                      turnOnReset ? 
                        <div className="last-view">
                            <button className="btn btn-warning" onClick={() => window.location.reload(true)}>
                              Reset Game 
                            </button>
                            <div className="image-block-report">
                              <img src={imageType} className="res-imagery" />
                            </div>
                            <div className="score-place">
                              {userTotalScore}
                            </div>
                        </div>
                      :
                        <button className="btn btn-warning" onClick={() => {                       
                            handleSubmitStartQuizz();                            
                          }}
                          disabled={processButton}>                     
                        {processButton ? "processing" : "Start"}
                      </button>
                    }
                    
                  </div>
               }
                  
        </div>
        :
        <div className="un-quizz">
          <h2 className="game-message">Please select user before you could play the game.</h2>
          <p className="face-part">
            <FaSadCry />
          </p>
        </div>
      }
    </div>
  )
}

export default Quizz