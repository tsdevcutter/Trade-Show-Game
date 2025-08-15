import React, { useEffect, useState } from 'react'
import imgLogo from '../assets/CJ_Marketing_smretina.png';
import imgLeader from '../assets/cjm-leaderboard.png';
import imgMedal from '../assets/circle-medal.png';
import axios from 'axios';

function LeaderBoard() {

  const [leadingPeople, setLeadingPeople]                   = useState([]);

  useEffect(() => {
      collectLeaders();
  },[])
    
  const collectLeaders = async () => {
    try{
      
      const results = await axios.get("https://cjpharmacy.co.za/include/api.php?leader-board=1001");
      //console.log(results);
      console.log(results.data);
      if(results.data.status === 200){
        setLeadingPeople(results.data.data);
      }
    }catch(err){
      console.log(err);
    }
  }

  return (
    <div className="box-item rounded shadow">
      <div className="opening-title">
          CJ Marketing Competition Quizz Game. <span className="sub-info">Win</span> Yourself Great <span className="sub-info">Prizes</span>.
      </div>
      <div className="image-block-report text-center">
          <img src={imgLogo} className="res-imagery-small" />
       </div>
       <div className="leader-container">
          <div className="leader-board-area">
              {
                leadingPeople.length > 0 ? (
                  <>
                    {
                      leadingPeople.map((lead, index) => {
                        return <div className="leader-item" key={index}>
                                <div className="medal-img"
                                  style={{
                                    backgroundColor:lead.catcolor
                                  }}>
                                  <img src={imgMedal} className="badge-medal" />
                                </div>                                
                                <div className="bar-fader"
                                  style={{
                                      animationDelay: `${index * 0.5}s` // half-second extra delay per item
                                    }}>
                                    <div className="content-lead">
                                      <div className="title-name">
                                        {lead.name} {lead.surname} - {lead.categoryname}
                                      </div>
                                      <div className="sub-info lower-content">
                                          {lead.pharmacyname}, {lead.phone}, {lead.email}
                                      </div>
                                    </div>
                                    <div className="score-round-lead"
                                      style={{
                                        backgroundColor:lead.catcolor
                                      }}>
                                      <div className="score-lead">
                                             {lead.score}
                                      </div>
                                    </div>
                                </div>
                              </div>
                      })
                    }
                  </>
                )
                : 
                <div className="text-center">
                  <img src={imgLeader} className="res-imagery" />
                </div>
              }                            

          </div>
       </div>
    </div>
  )
}

export default LeaderBoard