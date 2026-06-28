import React, {useState, useEffect} from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../Header/Header';
import '../Recipient/View.css';

function DView() {
    const [user, setUser] = useState({});

    const {id} = useParams();

    useEffect(() => {
        axios
        .get(`http://localhost:5000/api-D/get/${id}`)
        .then((resp) => setUser({ ...resp.data[0] }));
    }, [id]);

    return (
        <div>
        <Header />
        <div style={{ marginTop: "70px"}}>
                <div className='card-header'>
                    <p>Donor Details</p>
                </div>
        <div style={{display: "flex", flexDirection: "row"}}>
            <div className='card'>   
                <div className='container'>
                <div style={{marginTop: "20px"}}>
                <strong>Date: </strong>
                    <span>{user.date}</span>
                    <br />
                    <br />
                    <strong>Time: </strong>
                    <span>{user.Time}</span>
                    <br />
                    <br />
                </div>
                <h2 style={{marginLeft: "7px"}}> Personal Information </h2>
                <br />
                    <strong>Donor No: </strong>
                    <span>{id}</span>
                    <br />
                    <br />
                    <strong>Name: </strong>
                    <span>{user.DName}</span>
                    <br />
                    <br />
                    <strong>Age: </strong>
                    <span>{user.Age}</span>
                    <br />
                    <br />
                    <strong>DOB: </strong>
                    <span>{user.DOB}</span>
                    <br />
                    <br />
                    <strong>Gender: </strong>
                    <span>{user.Sex}</span>
                    <br />
                    <br />
                    <strong>Contact No: </strong>
                    <span>{user.ContactNo}</span>
                    <br />
                    <br />        
                </div>
            
                <div className='container'>
                <h2 style={{marginLeft: "7px"}}>Medical Information</h2>
                <br />
                    <strong>Hospital: </strong>
                    <span>{user.Hospital}</span>
                    <br />
                    <br />
                    <strong>Blood Group: </strong>
                    <span>{user.Blood_Group}</span>
                    <br />
                    <br />
                    <strong>BMI: </strong>
                    <span>{user.BMI}</span>
                    <br />
                    <br />
                    <strong>Girth: </strong>
                    <span>{user.Girth}</span>
                    <br />
                    <br />
                    <strong>Weight: </strong>
                    <span>{user.Weight}</span>
                    <br />
                    <br />
                    <strong>Height: </strong>
                    <span>{user.Height}</span>
                    <br />
                    <br />
                    <strong>Cause of Death: </strong>
                    <span>{user.COD}</span>
                    <br />
                    <br />    
                </div>
            </div>
        </div>
        <div style={{display: "flex", flexDirection: "row"}}>
            <div className='card'>
                <div className='container'>
                <h2 style={{marginLeft: "7px"}}>Date & Time</h2>
                <br/>
                <div>
                    <strong>Date of admission: </strong>
                    <span>{user.DOA}</span>
                    <br />
                    <br />
                    <strong>Time of admission: </strong>
                    <span>{user.TOA}</span>
                    <br />
                    <br />
                </div>
                <div>
                    <strong>Date ventilated:: </strong>
                    <span>{user.DV}</span>
                    <br />
                    <br />
                    <strong>Time ventilated: </strong>
                    <span>{user.TV}</span>
                    <br />
                    <br />
                </div>
                    <strong>Date of brain stem death tests: </strong>
                    <span>{user.DBrainDeath}</span>
                    <br />
                    <br />
                <div>
                    <strong>Time 1st set: </strong>
                    <span>{user.Time1st}</span>
                    <br />
                    <br />
                    <strong>Time 2nd set: </strong>
                    <span>{user.Time2nd}</span>
                    <br />
                    <br />
                </div>        
                </div>
            
                <div className='container'>
                <h2 style={{marginLeft: "7px"}}>Consultant filling information</h2>
                <br/>
                    
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "35px"}}>AST: </strong>
                    <span>{user.AST}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "15px"}}>ALP: </strong>
                    <span>{user.ALP}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "15px"}}>GGT: </strong>
                    <span>{user.GGT}</span>
                    <br />
                    <br />
                </div>
                <div  style={{display: "flex"}}>
                    <strong  style={{marginLeft: "35px"}}>BILI Total: </strong>
                    <span>{user.BILITotal}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "15px"}}>BILI Direct: </strong>
                    <span>{user.BILIDirect}</span>
                    <br />
                    <br />
                </div>
                <div  style={{display: "flex"}}>
                    <strong style={{marginLeft: "35px"}}>CRP: </strong>
                    <span>{user.CRP}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "15px"}}>SCR: </strong>
                    <span>{user.SCR}</span>
                    <br />
                    <br />
                </div>     
                <div  style={{display: "flex"}}>
                    <strong style={{marginLeft: "35px"}}>Na: </strong>
                    <span>{user.Na}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "15px"}}>K: </strong>
                    <span>{user.K}</span>
                    <br />
                    <br />
                </div>   
                <div  style={{display: "flex"}}>
                    <strong style={{marginLeft: "35px"}}>BU: </strong>
                    <span>{user.Bu}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "15px"}}>WBC: </strong>
                    <span>{user.WBC}</span>
                    <br />
                    <br />
                </div> 
                <div  style={{display: "flex"}}>
                    <strong style={{marginLeft: "35px"}}>BILI Indirect: </strong>
                    <span>{user.BILIIndirect}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "15px"}}>HB: </strong>
                    <span>{user.HB}</span>
                    <br />
                    <br />
                </div> 
                </div>
            </div>
        </div>
        <div style={{display: "flex", flexDirection: "row"}}>
            <div className='card' style={{height: "650px"}}>
                <div className='container' style={{height: "550px"}}>
                <h2 style={{marginLeft: "7px", marginTop: "5px"}}>Haemodynamics & Drugs</h2>
                <br/>
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "15px"}}>HR: </strong>
                    <span style={{marginLeft: "10px"}}>{user.HR}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "35px"}}>CVP: </strong>
                    <span style={{marginLeft: "10px"}}>{user.CVP}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "35px"}}>TEMP: </strong>
                    <span style={{marginLeft: "10px"}}>{user.TEMP}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "35px"}}>CBP: </strong>
                    <span style={{marginLeft: "10px"}}>{user.CurrentBP}</span>
                    <br />
                    <br />
                </div>
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "15px"}}>Hyper Tension: </strong>
                    <span style={{marginLeft: "10px"}}>{user.HyperTension}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "25px"}}>Highest Blood Pressure: </strong>
                    <span style={{marginLeft: "10px"}}>{user.HighestBP}</span>
                    <br />
                    <br />
                </div>
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "15px"}}>Cardiac Arrest: </strong>
                    <span style={{marginLeft: "10px"}}>{user.CardiacArrest}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "25px"}}>Down Time: </strong>
                    <span style={{marginLeft: "10px"}}>{user.DownTime}</span>
                    <br />
                    <br />
                </div> 
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "15px"}}>Resp Arrest: </strong>
                    <span>{user.RespArrest}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "15px"}}>Down Time: </strong>
                    <span>{user.RDownTime}</span>
                    <br />
                    <br />
                </div> 
                <h3>Vasopressin</h3>   
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "15px"}}>Dilution: </strong>
                    <span>{user.VDilution}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "15px"}}>Start Date: </strong>
                    <span>{user.VSDate}</span>
                    <br />
                    <br />
                </div>   
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "15px"}}>ml/hr: </strong>
                    <span>{user.Vml}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "15px"}}>Units/hr: </strong>
                    <span>{user.VUnits}</span>
                    <br />
                    <br />
                </div>
                <h3>Noradrenaline</h3>   
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "15px"}}>Dilution: </strong>
                    <span>{user.NDilution}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "15px"}}>Start Date: </strong>
                    <span>{user.NSDate}</span>
                    <br />
                    <br />
                </div>   
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "15px"}}>ml/hr: </strong>
                    <span>{user.Nml}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "15px"}}>Units/hr: </strong>
                    <span>{user.NUnits}</span>
                    <br />
                    <br />
                </div>
                <h3>Adrenaline</h3>
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "15px"}}>Dilution: </strong>
                    <span>{user.ADilution}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "15px"}}>Start Date: </strong>
                    <span>{user.ASDate}</span>
                    <br />
                    <br />
                </div>   
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "15px"}}>ml/hr: </strong>
                    <span>{user.Aml}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "15px"}}>Units/hr: </strong>
                    <span>{user.AUnits}</span>
                    <br />
                    <br />
                </div> 
            </div>
                <div className='container' style={{width: "300px"}}>
                    <strong>Other Drugs: </strong>
                    <span>{user.OtherDrugs}</span>
                    <br />
                    <br /> 
                    <strong style={{marginLeft: "15px"}}>Blood transfusions: </strong>
                    <span>{user.BloodTrans}</span>
                    <br />
                    <br />
                    <strong>Red cells: </strong>
                    <span>{user.RedCells}</span>
                    <br />
                    <br />
                <div style={{display: "flex"}}>    
                    <strong style={{marginLeft: "25px"}}>FFP: </strong>
                    <span>{user.FFP}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "25px"}}>Plats: </strong>
                    <span>{user.Plats}</span>
                    <br />
                    <br />
                </div> 

                <h3>Urine Output</h3>  
                <br />
                <div style={{display: "flex", justifyContent: "space-between"}}>
                    <strong>Last hour: </strong>
                    <span>{user.UOLasthour}</span>
                    <br />
                    <br />
                    <strong>Last 24 hours: </strong>
                    <span>{user.UOLast24}</span>
                    <br />
                    <br />
                </div>
                <br />
                <div style={{display: "flex", justifyContent: "space-between"}}>
                    <strong>Any Infections: </strong>
                    <span>{user.Infection}</span>
                    <br />
                    <br />
                    <strong>Organism Grown: </strong>
                    <span>{user.OG}</span>
                    <br />
                    <br />
                </div>  
                <br />
                    <strong>Antibiotics: </strong>
                    <span>{user.Antibiotics}</span>
                    <br />
                    <br />
                <div style={{display: "flex", justifyContent: "space-between"}}>
                    <strong>Alcohol Intake: </strong>
                    <span>{user.AI}</span>
                    <br />
                    <br />
                    <strong>Units: </strong>
                    <span>{user.Units}</span>
                    <br />
                    <br />
                </div> 
                <div style={{display: "flex", justifyContent: "space-between"}}>
                    <strong>Smoker: </strong>
                    <span>{user.Smoker}</span>
                    <br />
                    <br />
                    <strong>Cicarettes/day: </strong>
                    <span>{user.CPD}</span>
                    <br />
                    <br />
                </div>
                    <strong>Past Medical History/Previous Surgery: </strong>
                    <span>{user.PMH}</span>
                    <br />
                    <br />
            </div>
            </div>
        </div>
        <div style={{display: "flex", flexDirection: "row"}}>
            <div className='card' style={{height: "600px"}}>
                <div className='container' style={{height: "500px"}}>
                <h2 style={{marginLeft: "7px", marginTop: "5px"}}>Blood Results</h2>
                <h3 style={{marginTop: "10px"}}>LFT's</h3>
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "35px"}}>Total Protein: </strong>
                    <span>{user.TotProtein}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "35px"}}>Phosphate: </strong>
                    <span>{user.Phosphate}</span>
                    <br />
                    <br />   
                </div>
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "35px"}}>Glucose: </strong>
                    <span>{user.Glucose}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "35px"}}>GGT: </strong>
                    <span>{user.GGT}</span>
                    <br />
                    <br />
                </div>
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "35px"}}>AST-SGOT: </strong>
                    <span>{user.AST}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "35px"}}>Albumin: </strong>
                    <span>{user.Albumin}</span>
                    <br />
                    <br />
                </div>     
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "35px"}}>Calcium: </strong>
                    <span>{user.Ca}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "35px"}}>ALK PHOS: </strong>
                    <span>{user.ALK_PHOS}</span>
                    <br />
                    <br />
                </div>  
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "35px"}}>ALT-SGPT: </strong>
                    <span>{user.ALT}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "35px"}}>Bilirubin: </strong>
                    <span>{user.Bilirubin}</span>
                    <br />
                    <br />
                </div> 
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "35px"}}>Amylase: </strong>
                    <span>{user.Amylase}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "35px"}}>Globulin: </strong>
                    <span>{user.Globulin}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "35px"}}>Mg: </strong>
                    <span>{user.Mg}</span>
                    <br />
                    <br />
                </div>  
                <h3>u & E's</h3>
                <div style={{display: "flex", marginTop: "15px"}}>
                    <strong style={{marginLeft: "35px"}}>Urea: </strong>
                    <span>{user.Urea}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "35px"}}>Creatinine: </strong>
                    <span>{user.Creatinine}</span>
                    <br />
                    <br />
                </div> 
                <h3>FBC & Clotting</h3>
                <div style={{display: "flex", marginTop: "10px"}}>
                
                    <strong style={{marginLeft: "35px"}}>Plat: </strong>
                    <span>{user.Plat}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "35px"}}>WCC: </strong>
                    <span>{user.WCC}</span>
                    <br />
                    <br />
                </div>
                <div style={{display: "flex"}}>
                    <strong style={{marginLeft: "35px"}}>INR: </strong>
                    <span>{user.INR}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "35px"}}>APTT: </strong>
                    <span>{user.APTT}</span>
                    <br />
                    <br />
                    <strong style={{marginLeft: "35px"}}>Fibrinogen: </strong>
                    <span>{user.Fibrinogen}</span>
                    <br />
                    <br />
                </div>
            </div>
            
                <div className='container' style={{height: "500px"}}>
                <h2 style={{marginLeft: "7px", marginTop: "5px"}}>Virology</h2>
                <br/>
                <div>
                    <strong>Transfused: </strong>
                    <span>{user.Transfused}</span>
                    <br />
                    <br />
                    <strong>Pre trans sample: </strong>
                    <span>{user.PreTransSample}</span>
                    <br />
                    <br />   
                </div>
                <div>
                    <strong>Hepatitis B surface antibody: </strong>
                    <span>{user.HepBSrfcAntbdy}</span>
                    <br />
                    <br />
                    <strong>Hepatitis B core antibody: </strong>
                    <span>{user.HepBCoreAntbdy}</span>
                    <br />
                    <br />
                </div>
                <div>
                    <strong>Hepatitis C: </strong>
                    <span>{user.HepC}</span>
                    <br />
                    <br />
                    <strong>HIV: </strong>
                    <span>{user.HIV}</span>
                    <br />
                    <br />
                </div>     
                <div>
                    <strong>CMV: </strong>
                    <span>{user.CMV}</span>
                    <br />
                    <br />
                    <strong>EBV: </strong>
                    <span>{user.EBV}</span>
                    <br />
                    <br />
                    
                </div>   
                <div>
                    <strong>ETLV: </strong>
                    <span>{user.HTLV}</span>
                    <br />
                    <br />
                    <strong>TOXO: </strong>
                    <span>{user.TOXO}</span>
                    <br />
                    <br />
                    <strong>Syphilis: </strong>
                    <span>{user.Syphilis}</span>
                    <br />
                    <br />
                </div> 
            </div>
            </div>
            </div>
            <div className='card' style={{height: "600px"}}>
            <div className='container'>
                <h2 style={{marginLeft: "7px"}}>Blood Gases</h2>
                <br/>
                <div>
                    <strong>PEEP: </strong>
                    <span>{user.PEEP}</span>
                    <br />
                    <br />
                    <strong>FiO2: </strong>
                    <span>{user.FiO2}</span>
                    <br />
                    <br />   
                </div>
                <div>
                    <strong>SATs: </strong>
                    <span>{user.SATs}</span>
                    <br />
                    <br />
                    <strong>Ph: </strong>
                    <span>{user.Ph}</span>
                    <br />
                    <br />
                </div>
                <div>
                    <strong>PCO2: </strong>
                    <span>{user.PCO2}</span>
                    <br />
                    <br />
                    <strong>PO2: </strong>
                    <span>{user.PO2}</span>
                    <br />
                    <br />
                </div>     
                <div>
                    <strong>Bicarbonate: </strong>
                    <span>{user.Bicarbonate}</span>
                    <br />
                    <br />
                    <strong>BE: </strong>
                    <span>{user.BE}</span>
                    <br />
                    <br />
                    <strong>Lactate: </strong>
                    <span>{user.Lactate}</span>
                    <br />
                    <br />
                </div>   
            </div>
        </div>
                
                    <Link to='/Dpage'>
                        <div className='btn btn-edit' style={{marginLeft: "750px"}}>Go Back</div>
                    </Link>
            </div>
        </div>
        
      )
    }
    
    export default DView