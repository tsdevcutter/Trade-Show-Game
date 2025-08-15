import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { FaHandSparkles } from 'react-icons/fa';

function GameRegistration({currentUser, setCurrentUser, activeCategoryId, 
                           setActiveCategoryId, activeCategoryName, setActiveCategoryName, 
                           setMessage, setProcessingMain}) {

  const [categories, setCategories]                     = useState([]);

  const [formData, setFormData] = useState({
    email: '',
    name: '',
    surname: '',
    phone: '',
    pharmacyname: '',
  });

  useEffect(() => {
    collectTheCategories();
  },[])

  const collectTheCategories = async () => {
    try{
      
      const res = await axios.get("https://cjpharmacy.co.za/include/api.php?list=categories");
   
      setCategories(res.data.data);
    }catch(err){
      console.log(err)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();

    try {

      const eviy = isValidEmail(formData.email);
     
      if(eviy) {            
            
            if(activeCategoryId){
               //setCurrentUser(formData);
               const result = {
                "client" : formData,
                "categoryId" : activeCategoryId
               }
               setProcessingMain(true);
              const response = await axios.post('https://cjpharmacy.co.za/include/api.php', result);

                const updatedFormData = {
                    ...formData,
                    id: response.data.clientId
                };
                setCurrentUser(updatedFormData);
                setMessage(
                  {
                    "text"  : response.data.message,
                    "alert" : "alert alert-success"
                  }
                );
              
                ////////////////
                setTimeout(function() {
                  setMessage({});
                }, 5000)
                ////////////////
                setProcessingMain(false);
            }else {
                
                setMessage(
                  {
                    "text"  : "Please select a category to complete the register.",
                    "alert" : "alert alert-danger"
                  }
                );
                ////////////////
                setTimeout(function() {
                  setMessage({});
                }, 5000)
                ////////////////
            }

      }else {
        
        setMessage(
            {
              "text"  : "Email not a valid email",
              "alert" : "alert alert-danger"
            }
          );
        setTimeout(function() {
          setMessage({});
        }, 5000)
      }
      
    }catch(err){
      console.log(err);
      setProcessingMain(false);
    }
  }

  const handleCheckEmail =  async () => {
    try {

      const eviy = isValidEmail(formData.email);
      if(eviy){
           setProcessingMain(true);
          const response = await axios.get('https://cjpharmacy.co.za/include/api.php?present-user=' + formData.email);

          if(response.data.status === 200){
            setCurrentUser(response.data.data);
          }else {
            setMessage({
                "text" : response.data.message,
                "alert" : "alert alert-warning" 
              }
            );
             setTimeout(function() {
                setMessage({});
              }, 5000)
          }
          setProcessingMain(false);
      }else {
          setMessage({
              "text": "Email not valid",
              "alert" : "alert alert-danger"
            });

           setTimeout(function() {
              setMessage({});
            }, 5000)
          ///////////////////////
          
          ///////////////////////
      }
    }catch(err){
      setProcessingMain(false);
      console.log(err);
    }
  }

  function isValidEmail(email){
    // Regular expression for a common email format
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Test the email string against the regex
    return emailRegex.test(email);
  }

  return (
    <div className="box-item rounded shadow">
        <h4 className="title-game">Registration</h4>
          <div className="placing-part">
              <div className="category-listing">
                    {
                      categories.length > 0 && (
                      <div className="row category-part">
                        <p><strong>Select from our categories</strong></p>
                          {
                            categories.map((cat, index) => (
                              <div className="col-md-6 category-item" key={index}>
                                        <button 
                                          className={`cat-selection ${cat.id === activeCategoryId ? 'active' : ''}`}
                                          onClick={() => {
                                                setActiveCategoryId(cat.id);
                                                setActiveCategoryName(cat.name)
                                            }
                                          }
                                          style={{backgroundColor: cat.color,}}
                                          >
                                          {cat.name}
                                        </button>
                                      </div>
                            ))
                          }
                      </div>
                      )
                    }
                  </div>
          </div>
         {
             currentUser != null ? (
              <div className="selected-user-block">
                 

                  <div className="card-selected">
                    <table className="table table-striped">
                      <tbody>
                        <tr>
                          <td>Name</td>
                          <td>:</td>
                          <td>{currentUser.name} </td>
                        </tr>
                        <tr>
                          <td>Surname</td>
                          <td>:</td>
                          <td>{currentUser.surname} </td>
                        </tr>
                        <tr>
                          <td>Email</td>
                          <td>:</td>
                          <td>{currentUser.email} </td>
                        </tr>
                        <tr>
                          <td>Phone</td>
                          <td>:</td>
                          <td>{currentUser.phone} </td>
                        </tr>
                        <tr>
                          <td>Store</td>
                          <td>:</td>
                          <td>{currentUser.pharmacyname} </td>
                        </tr>
                        <tr>
                          <td>Category</td>
                          <td>:</td>
                          <td>{activeCategoryName} </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
              </div>
             
             )
              :
              <div className="selection-for-game">
                 
                  <div className="card-box-item">
                    
                      <div className="form-register-card">
                        <form onSubmit={handleCreateUser}>
                          <div className="row">
                            <div className="col-md-12">
                                <div className="form-item">
                                  <div className="label-titling">Emailing Address</div>
                                    <div className="eflex">
                                      <input type="email" 
                                        name="email"
                                        className="form-control em90"
                                        value={formData.email}
                                        onChange={handleChange} 
                                        placeholder="Enter Email Address" required/>
                                        <button 
                                          type="button" 
                                          className="energy-check" 
                                          onClick={handleCheckEmail}
                                          disabled={activeCategoryId !== null ? false : true}>
                                          <FaHandSparkles />
                                        </button>
                                    </div>                      
                                  </div> 
                              </div>

                              <div className="col-md-6">
                                  <div className="form-item">
                                    <div className="label-titling">Name</div>
                                    <input type="text" name="name" 
                                      className="form-control" 
                                      value={formData.name}
                                      onChange={handleChange}
                                      placeholder="Enter First Name" 
                                      required/>              
                                  </div>    
                              </div> 
                              <div className="col-md-6">
                                    <div className="form-item">
                                      <div className="label-titling">Surname</div>
                                      <input type="text" 
                                        className="form-control"
                                        name="surname"
                                        value={formData.surname}
                                        onChange={handleChange} placeholder="Enter Last Name" required/>              
                                    </div>
                              </div>
                              
                              <div className="col-md-4">
                                  <div className="form-item">
                                    <div className="label-titling">Phone Number</div>
                                    <input type="tel" className="form-control" 
                                      name="phone"
                                      value={formData.phone}
                                      onChange={handleChange}
                                      maxLength={10}
                                      placeholder="Enter Cell Phone Number" required/>              
                                  </div>
                              </div>
                              <div className="col-md-8">
                                  <div className="form-item">
                                    <div className="label-titling">Pharmacy</div>
                                    <input type="text" 
                                      className="form-control" 
                                      name="pharmacyname"
                                      value={formData.pharmacyname}
                                      onChange={handleChange}
                                      placeholder="Enter Pharmacy Name" required/>              
                                  </div>
                              </div>
                            
                            
                            <div className="form-item">
                              <button className="btn btn-success">Submit</button>
                            </div>

                            </div>
                          </form>
                        </div>
                    </div>
              </div>
         }
         
          
    </div>
  )
}

export default GameRegistration