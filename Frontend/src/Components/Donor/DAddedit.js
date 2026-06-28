import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../Header/Header';
import { toast } from 'react-toastify';
import '../Donorform/Donorform.css';

const initialState = {
    date: '', Time: '' , TCID:'', DID: '', DName: '', ContactNo: '', Sex: 'male', DOB: '', Age: '',
    Hospital: '', Blood_Group: 'A', Height: '', Weight: '', BMI: '', Girth: '', COD: '',
    DOA: '', TOA: '', DV: '', TV: '', DBrainDeath: '', Time1st: '', Time2nd: '',
    AST: '', ALP: '', GGT: '', BILITotal: '', BILIDirect: '', BILIIndirect: '', CRP: '', SCR: '', Na: '', K: '', Bu: '', WBC: '', HB: '',
    HR: '', CVP: '', TEMP: '', CurrentBP: '', HypoTension: 'yes', LowestBP: '', HyperTension: 'yes', HighestBP: '', CardiacArrest: 'yes', DownTime: '', RESPArrest: 'yes', RDownTime: '',
    VDilution: '', VSDate: '', Vml: '', VUnits: '', NDilution: '', NSDate: '', Nml: '', NUnits: '', ADilution: '', ASDate: '', Aml: '', AUnits: '', OtherDrugs: '',
    BloodTrans: 'yes', RedCells: '', FFP: '', Plats: '', UOLasthour: '', UOLast24: '', Infection: 'yes', OG: '', Antibiotics: 'yes', AI: 'yes', Units: '', Smoker: 'yes', CPD: '', PMH: '',
    PEEP: '', FiO2: '', SATs: '', Ph: '', PCO2: '', PO2: '', Bicarbonate: '', BE: '', Lactate:'',
    TotProtein: '', Phosphate: '', Glucose: '', Albumin:' ', Ca: '', ALK_PHOS: '', ALT: '', Bilirubin: '', Amylase: '', Globulin: '', Mg: '', Urea: '', Creatinine: '', Plat: '', WCC: '', INR: '', APTT: '', Fibrinogen: '',
    Transfused: 'yes', PreTransSample: 'yes', HepBSrfcAntbdy: 'NEG', HepBCoreAntbdy: 'NEG', HepC: 'NEG', HIV: 'NEG', CMV: 'NEG', EBV: 'NEG', HTLV: 'NEG', TOXO: 'NEG', Syphilis: 'NEG'
}

function DAddedit() {
    const [state, setState] = useState(initialState);

    const { date, Time, TCID, DID, DName, ContactNo, Sex, DOB, Age,
    Hospital, Blood_Group, Height, Weight, BMI, Girth, COD,
    DOA, TOA, DV, TV, DBrainDeath, Time1st, Time2nd,
    AST, ALP, GGT, BILITotal, BILIDirect, BILIIndirect, CRP, SCR, Na, K, Bu, WBC, HB,
    HR, CVP, TEMP, CurrentBP, HypoTension, LowestBP, HyperTension, HighestBP, CardiacArrest, DownTime, RESPArrest, RDownTime,
    VDilution, VSDate, Vml, VUnits, NDilution, NSDate, Nml, NUnits, ADilution, ASDate, Aml, AUnits, OtherDrugs,
    BloodTrans, RedCells, FFP, Plats, UOLasthour, UOLast24, Infection, OG, Antibiotics, AI, Units, Smoker, CPD, PMH,
    PEEP, FiO2, SATs, Ph, PCO2, PO2, Bicarbonate, BE, Lactate,
    TotProtein, Phosphate, Glucose, Albumin, Ca, ALK_PHOS, ALT, Bilirubin, Amylase, Globulin, Mg, Urea, Creatinine, Plat, WCC, INR, APTT, Fibrinogen,
    Transfused, PreTransSample, HepBSrfcAntbdy, HepBCoreAntbdy, HepC, HIV, CMV, EBV, HTLV, TOXO, Syphilis } = state;

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            console.log('Fetching data for ID:', id);  // Log the ID being fetched
            axios
                .get(`http://localhost:5000/api-D/get/${id}`)
                .then((resp) => {
                    console.log('API response:', resp.data);  // Log the response from the API
                    if (resp.data.length > 0) {
                        setState({ ...resp.data[0] });
                    }
                })
                .catch((err) => {
                    console.error('Error fetching data:', err);
                    toast.error('Error fetching data');
                });
        }
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!TCID || !DID || !DName || !ContactNo || !DOB || !Height || !Weight || !BMI || !Blood_Group ) {
            toast.error("Please provide values");
            window.scrollTo(0, 0);
        } else {
            try {
                const { data } = await axios.get(`http://localhost:5000/api-D/check-did/${DID}`);
                if (data.exists && !id) {
                    toast.error("DID already exists");
                    window.scrollTo(0, 0);
                    return;
                }
            } catch (err) {
                toast.error("Error checking DID");
                window.scrollTo(0, 0);
                return;
            }
            if (!id) {
                axios.post("http://localhost:5000/api-D/post", {
                    date, Time, TCID, DID, DName, ContactNo, Sex, DOB, Age,
                    Hospital, Blood_Group, Height, Weight, BMI, Girth, COD,
                    DOA, TOA, DV, TV, DBrainDeath, Time1st, Time2nd,
                    AST, ALP, GGT, BILITotal, BILIDirect, BILIIndirect, CRP, SCR, Na, K, Bu, WBC, HB,
                    HR, CVP, TEMP, CurrentBP, HypoTension, LowestBP, HyperTension, HighestBP, CardiacArrest, DownTime, RESPArrest, RDownTime,
                    VDilution, VSDate, Vml, VUnits, NDilution, NSDate, Nml, NUnits, ADilution, ASDate, Aml, AUnits, OtherDrugs,
                    BloodTrans, RedCells, FFP, Plats, UOLasthour, UOLast24, Infection, OG, Antibiotics, AI, Units, Smoker, CPD, PMH,
                    PEEP, FiO2, SATs, Ph, PCO2, PO2, Bicarbonate, BE, Lactate,
                    TotProtein, Phosphate, Glucose, Albumin, Ca, ALK_PHOS, ALT, Bilirubin, Amylase, Globulin, Mg, Urea, Creatinine, Plat, WCC, INR, APTT, Fibrinogen,
                    Transfused, PreTransSample, HepBSrfcAntbdy, HepBCoreAntbdy, HepC, HIV, CMV, EBV, HTLV, TOXO, Syphilis
                })
                .then(() => {
                    setState(initialState);
                })
                .catch((err) => toast.error(err.response.data));
                toast.success("Donor Added Successfully");
            } else {
                axios.put(`http://localhost:5000/api-D/put/${id}`, {
                    date, Time, TCID, DID, DName, ContactNo, Sex, DOB, Age,
                    Hospital, Blood_Group, Height, Weight, BMI, Girth, COD,
                    DOA, TOA, DV, TV, DBrainDeath, Time1st, Time2nd,
                    AST, ALP, GGT, BILITotal, BILIDirect, BILIIndirect, CRP, SCR, Na, K, Bu, WBC, HB,
                    HR, CVP, TEMP, CurrentBP, HypoTension, LowestBP, HyperTension, HighestBP, CardiacArrest, DownTime, RESPArrest, RDownTime,
                    VDilution, VSDate, Vml, VUnits, NDilution, NSDate, Nml, NUnits, ADilution, ASDate, Aml, AUnits, OtherDrugs,
                    BloodTrans, RedCells, FFP, Plats, UOLasthour, UOLast24, Infection, OG, Antibiotics, AI, Units, Smoker, CPD, PMH,
                    PEEP, FiO2, SATs, Ph, PCO2, PO2, Bicarbonate, BE, Lactate,
                    TotProtein, Phosphate, Glucose, Albumin, Ca, ALK_PHOS, ALT, Bilirubin, Amylase, Globulin, Mg, Urea, Creatinine, Plat, WCC, INR, APTT, Fibrinogen,
                    Transfused, PreTransSample, HepBSrfcAntbdy, HepBCoreAntbdy, HepC, HIV, CMV, EBV, HTLV, TOXO, Syphilis
                })
                .then(() => {
                    setState(initialState);
                })
                .catch((err) => toast.error(err.response.data));
                toast.success("Donor Updated Successfully");
            }
                                
            setTimeout(() => navigate("/dashboard/TC"), 500);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === 'checkbox') {
            setState({ ...state, [name]: checked ? 1 : 0 });
        } else {
            setState({ ...state, [name]: value });
        }
    };

    return (
        <div>
            <Header />
        
        <div style={{ marginTop: "100px" }} className='form'>
            <form style={{
                margin: "auto",
                padding: "15px",
                maxWidth: "400px",
                alignContent: "center"
            }}
                onSubmit={handleSubmit} enctype="multipart/form-data">
                <h1 className='title'> DONOR FORM </h1>
                
                <div className='date-time'>
                    <label htmlFor='date'>Date</label>
                    <input type='date' id='date' name='date' value={state.date} onChange={handleInputChange} className='first-two-inputs'/>

                    <label htmlFor='Time' style={{marginLeft: "15px"}}>Time</label>
                    <input type='time' id='Time' name='Time' value={state.Time} onChange={handleInputChange} className='first-two-inputs'/>
                </div>
                <div className='container' style={{height: "600px"}}>
                <div>
                <label htmlFor='TCID'>TCID:</label>
                <input type='text' id='TCID' name='TCID' value={state.TCID} onChange={handleInputChange} />
                </div>
                <h2 className='sub-title' style={{marginLeft: "15px", marginTop: "5px", marginBottom: "5px"}}>Personal Information</h2>
                <br />
                <div>
                <label htmlFor='DID'>Donor No:</label>
                <input type='text' id='DID' name='DID' value={state.DID} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='DName'>Name:</label>
                <input type='text' id='DName' name='DName' value={state.DName} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='ContactNo'>Contact No:</label>
                <input type='number' id='ContactNo' name='ContactNo' value={state.ContactNo} onChange={handleInputChange} />
                </div>
                <div>
                <label>Gender:</label>
                <input type="radio" id="male" name="Sex" value="male" checked={state.Sex === 'male'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="male">Male</label>
                <input type="radio" id="female" name="Sex" value="female" checked={state.Sex === 'female'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="female">Female</label>
                </div>
                <div>
                <label htmlFor='DOB'>DOB:</label>
                <input type='date' id='DOB' name='DOB' value={state.DOB} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='Age'>Age:</label>
                <input type='number' id='Age' name='Age' value={state.Age} onChange={handleInputChange} />
                </div>
                </div>

                
                <div className='container' style={{height: "650px", paddingTop: "10px"}}>
                <h2 className='sub-title' style={{marginLeft: "15px", marginTop: "5px"}}>Medical Information</h2>
                <br />
                <div>
                <label htmlFor='Hospital'>Hospital:</label>
                <input type='text' id='Hospital' name='Hospital' value={state.Hospital} onChange={handleInputChange} />
                </div>
                <div>
                <label>Blood Group:</label>
                <input type="radio" id="bloodA" name="Blood_Group" value="A" checked={state.Blood_Group === 'A'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="bloodA" >A</label>
                <input type="radio" id="bloodB" name="Blood_Group" value="B" checked={state.Blood_Group === 'B'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="bloodB">B</label>
                <input type="radio" id="bloodAB" name="Blood_Group" value="AB" checked={state.Blood_Group === 'AB'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="bloodAB">AB</label>
                <input type="radio" id="bloodO" name="Blood_Group" value="O" checked={state.Blood_Group === 'O'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="bloodO">O</label>
                </div>
                <div>
                <label htmlFor='Height'>Height:</label>
                <input type='number' id='Height' name='Height' value={state.Height} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='Weight'>Weight:</label>
                <input type='number' id='Weight' name='Weight' value={state.Weight} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='BMI'>BMI:</label>
                <input type='number' id='BMI' name='BMI' value={state.BMI} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='Girth'>Girth:</label>
                <input type='number' id='Girth' name='Girth' value={state.Girth} onChange={handleInputChange} />
                </div>
                <div>
                <label htmlFor='COD'>Cause of Death:</label>
                <input type='text' id='COD' name='COD' value={state.COD} onChange={handleInputChange} />
                </div>
            </div>
                
                <div className='container' style={{height: "700px"}}>
                <h2 className='sub-title' style={{marginLeft: "15px", marginTop: "5px"}}>Date & Time</h2>
                <br />
                <div className='referrals'>
            <div>
                <div>
                <label htmlFor='DOA'>Date of admission:</label>
                <input type='date' id='DOA' name='DOA' value={state.DOA} onChange={handleInputChange}/>
                <label htmlFor='TOA'>Time of admission:</label>
                <input type='time' id='TOA' name='TOA' value={state.TOA} onChange={handleInputChange}/>
                </div>

                <div>
                <label htmlFor='DV'>Date ventilated:</label>
                <input type='date' id='DV' name='DV' value={state.DV} onChange={handleInputChange}/>
                <label htmlFor='TV'>Time ventilated:</label>
                <input type='time' id='TV' name='TV' value={state.TV} onChange={handleInputChange}/>
                </div>

                <div>
                <label htmlFor='DBrainDeath'>Date of brain stem death tests:</label>
                <input type='date' id='DBrainDeath' name='DBrainDeath' value={state.DBrainDeath} onChange={handleInputChange}/>
                </div>

                <div>
                <label htmlFor='Time1st'>Time 1st set:</label>
                <input type='time' id='Time1st' name='Time1st' value={state.Time1st} onChange={handleInputChange} />
                <label htmlFor='Time2nd'>Time 2nd set:</label>
                <input type='time' id='Time2nd' name='Time2nd' value={state.Time2nd} onChange={handleInputChange} />
                </div>
            </div>
                </div>
                </div>
            <div className='container' style={{height: "740px"}}>
                <h2 className='sub-title' style={{marginLeft: "15px", marginTop: "5px"}}>Consultant filling information</h2>
                <br />
                <div style={{display: "flex"}}>
                <label htmlFor='AST'>AST:</label>
                <input type='number' id='AST' name='AST' value={state.AST} onChange={handleInputChange}/>
                
                <label htmlFor='ALP'>ALP:</label>
                <input type='number' id='ALP' name='ALP' value={state.ALP} onChange={handleInputChange}/>
                </div>
                <div style={{display: "flex"}}>
                <label htmlFor='GGT'>GGT:</label>
                <input type='number' id='GGT' name='GGT' value={state.GGT} onChange={handleInputChange}/>
                
                <label htmlFor='BILITotal'>BILI Total:</label>
                <input type='number' id='BILITotal' name='BILITotal' value={state.BILITotal} onChange={handleInputChange}/>
                </div>
                <div>
                <label htmlFor='BILIDirect'>BILI Direct:</label>
                <input type='number' id='BILIDirect' name='BILIDirect' value={state.BILIDirect} onChange={handleInputChange}/>
                </div>
                <div>
                <label htmlFor='BILIIndirect'>BILI Indirect:</label>
                <input type='number' id='BILIIndirect' name='BILIIndirect' value={state.BILIIndirect} onChange={handleInputChange}/>
                </div>
                <div style={{display: "flex"}}>
                <label htmlFor='CRP'>CRP:</label>
                <input type='number' id='CRP' name='CRP' value={state.CRP} onChange={handleInputChange}/>
                
                <label htmlFor='SCR'>SCR:</label>
                <input type='number' id='SCR' name='SCR' value={state.SCR} onChange={handleInputChange}/>
                </div>
                <div style={{display: "flex"}}>
                <label htmlFor='Na'>Na:</label>
                <input type='number' id='Na' name='Na' value={state.Na} onChange={handleInputChange}/>
                
                <label htmlFor='K'>K:</label>
                <input type='number' id='K' name='K' value={state.K} onChange={handleInputChange}/>
                </div>
                <div style={{display: "flex"}}>
                <label htmlFor='Bu'>Bu:</label>
                <input type='number' id='Bu' name='Bu' value={state.Bu} onChange={handleInputChange}/>
                
                <label htmlFor='WBC'>WBC:</label>
                <input type='number' id='WBC' name='WBC' value={state.WBC} onChange={handleInputChange}/>
                </div>
                <div>
                <label htmlFor='HB'>HB:</label>
                <input type='number' id='HB' name='HB' value={state.HB} onChange={handleInputChange}/>
                </div>
            </div>

            <div className='container' style={{height: "2040px", width: "430px"}}>
                <h2 className='sub-title' style={{marginLeft: "15px", marginTop: "5px"}}>Haemodynamics & Drugs</h2>
                <br />
                <div>
                    <label htmlFor='HR'>HR:</label>
                    <input type='number' id='HR' name='HR' value={state.HR} onChange={handleInputChange}/>
                    <label htmlFor='CVP'>CVP:</label>
                    <input type='number' id='CVP' name='CVP' value={state.CVP} onChange={handleInputChange}/>
                    <label htmlFor='TEMP'>TEMP:</label>
                    <input type='number' id='TEMP' name='TEMP' value={state.TEMP} onChange={handleInputChange}/>
                </div>

                <div>
                <label htmlFor='CurrentBP'>Current Blood Pressure:</label>
                <input type='number' id='CurrentBP' name='CurrentBP' value={state.CurrentBP} onChange={handleInputChange}/>
                </div>

                <div className='flex-items'>
                    <div>
                        <label>Hypo Tension:</label>
                        <input type="radio" id="yes" name="HypoTension" value="yes" checked={state.HypoTension === 'yes'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="yes">Yes</label>
                        <input type="radio" id="no" name="HypoTension" value="no" checked={state.HypoTension === 'no'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="no">No</label>
                    </div>
                    <div>
                        <label htmlFor='LowestBP'>Lowest Blood Pressure:</label>
                        <input type='number' id='LowestBP' name='LowestBP' value={state.LowestBP} onChange={handleInputChange}/>
                    </div>
                </div>

                <div className='flex-items'>
                    <div>
                        <label>Hyper Tension:</label>
                        <input type="radio" id="yes" name="HyperTension" value="yes" checked={state.HyperTension === 'yes'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="yes">Yes</label>
                        <input type="radio" id="no" name="HyperTension" value="no" checked={state.HyperTension === 'no'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="no">No</label>
                    </div>
                    <div>
                        <label htmlFor='HighestBP'>Highest Blood Pressure:</label>
                        <input type='number' id='HighestBP' name='HighestBP' value={state.HighestBP} onChange={handleInputChange}/>
                    </div>
                </div>

                <div className='flex-items'>
                    <div>
                        <label>Cardiac Arrest:</label>
                        <input type="radio" id="yes" name="CardiacArrest" value="yes" checked={state.CardiacArrest === 'yes'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="yes">Yes</label>
                        <input type="radio" id="no" name="CardiacArrest" value="no" checked={state.CardiacArrest === 'no'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="no">No</label>
                    </div>
                    <div>
                        <label htmlFor='DownTime'>Down Time:</label>
                        <input type='time' id='DownTime' name='DownTime' value={state.DownTime} onChange={handleInputChange}/>
                    </div>
                </div>

                <div className='flex-items'>
                    <div>
                        <label>Resp Arrest:</label>
                        <input type="radio" id="yes" name="RESPArrest" value="yes" checked={state.RESPArrest === 'yes'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="yes">Yes</label>
                        <input type="radio" id="no" name="RESPArrest" value="no" checked={state.RESPArrest === 'no'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="no">No</label>
                    </div>
                    <div>
                        <label htmlFor='RDownTime'>Down Time:</label>
                        <input type='time' id='RDownTime' name='RDownTime' value={state.RDownTime} onChange={handleInputChange}/>
                    </div>
                </div>

                <div>
                <h3>Vasopressin</h3>

                <div className='flex-items'>
                    <label htmlFor='VDilution'>Dilution:</label>
                    <input type='number' id='VDilution' name='VDilution' value={state.VDilution} onChange={handleInputChange}/>
        
                    <label htmlFor='VSDate'>Start Date:</label>
                    <input type='date'id='VSDate' name='VSDate' value={state.VSDate} onChange={handleInputChange}/>
                </div>

                <div className='flex-items'>
                    <label htmlFor='Vml'>ml/hr:</label>
                    <input type='number' id='Vml' name='Vml' value={state.Vml} onChange={handleInputChange}/>
        
                    <label htmlFor='VUnits'>Units/hr:</label>
                    <input type='number'id='VUnits' name='VUnits' value={state.VUnits} onChange={handleInputChange}/>
                </div>
                </div>

                <div>
                <h3>Noradrenaline</h3>

                <div className='flex-items'>
                    <label htmlFor='NDilution'>Dilution:</label>
                    <input type='number' id='NDilution' name='NDilution' value={state.NDilution} onChange={handleInputChange}/>
        
                    <label htmlFor='NSDate'>Start Date:</label>
                    <input type='date'id='NSDate' name='NSDate' value={state.NSDate} onChange={handleInputChange}/>
                </div>

                <div className='flex-items'>
                    <label htmlFor='Nml'>ml/hr:</label>
                    <input type='number' id='Nml' name='Nml' value={state.Nml} onChange={handleInputChange}/>
        
                    <label htmlFor='NUnits'>Units/hr:</label>
                    <input type='number'id='NUnits' name='NUnits' value={state.NUnits} onChange={handleInputChange}/>
                </div>
                </div>

                <div>
                <h3>Adrenaline</h3>

                <div className='flex-items'>
                    <label htmlFor='ADilution'>Dilution:</label>
                    <input type='number' id='ADilution' name='ADilution' value={state.ADilution} onChange={handleInputChange}/>
        
                    <label htmlFor='ASDate'>Start Date:</label>
                    <input type='date'id='ASDate' name='ASDate' value={state.ASDate} onChange={handleInputChange}/>
                </div>

                <div className='flex-items'>
                    <label htmlFor='Aml'>ml/hr:</label>
                    <input type='number' id='Aml' name='Aml' value={state.Aml} onChange={handleInputChange}/>
        
                    <label htmlFor='AUnits'>Units/hr:</label>
                    <input type='number'id='AUnits' name='AUnits' value={state.AUnits} onChange={handleInputChange}/>
                </div>
                </div>

                <div>
                <label htmlFor='OtherDrugs'>Other Drugs:</label>
                <input type='text' id='OtherDrugs' name='OtherDrugs' value={state.OtherDrugs} onChange={handleInputChange}/>
                </div>

                
                    <div>
                        <label>Blood transfusions:</label>
                        <input type="radio" id="yes" name="BloodTrans" value="yes" checked={state.BloodTrans === 'yes'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="yes">Yes</label>
                        <input type="radio" id="no" name="BloodTrans" value="no" checked={state.BloodTrans === 'no'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="no">No</label>
                    </div>

                  
                        <label htmlFor='RedCells'>Red cells:</label>
                        <input type='number' id='RedCells' name='RedCells' value={state.RedCells} onChange={handleInputChange}/>
                    
                    <div className='items'>
                        <label htmlFor='FFP'>FFP:</label>
                        <input type='number'id='FFP' name='FFP' value={state.FFP} onChange={handleInputChange}/>
        
                        <label htmlFor='Plats'>Plats:</label>
                        <input type='number'id='Plats' name='Plats' value={state.Plats} onChange={handleInputChange}/>
                    </div>
                

                    
                        <h3>Urine Output</h3>
                    <div className='items' style={{marginTop: "10px"}}>
                        <label htmlFor='UOLasthour'>Last hour:</label>
                        <input type='number'id='UOLasthour' name='UOLasthour' value={state.UOLasthour} onChange={handleInputChange}/>
        
                        <label htmlFor='UOLast24'>Last 24 hours:</label>
                        <input type='number'id='UOLast24' name='UOLast24' value={state.UOLast24} onChange={handleInputChange}/>
                    </div>

                    <div>
                        <label>Any Infections:</label>
                        <input type="radio" id="yes" name="Infection" value="yes" checked={state.Infection === 'yes'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="yes">Yes</label>
                        <input type="radio" id="no" name="Infection" value="no" checked={state.Infection === 'no'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="no">No</label>
                    </div>
                    <div>
                        <label htmlFor='OG'>Organism Grown:</label>
                        <input type='number' id='OG' name='OG' value={state.OG} onChange={handleInputChange}/>
                    </div>
                
                
                <div>
                        <label>Antibiotics:</label>
                        <input type="radio" id="yes" name="Antibiotics" value="yes" checked={state.Antibiotics === 'yes'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="yes">Yes</label>
                        <input type="radio" id="no" name="Antibiotics" value="no" checked={state.Antibiotics === 'no'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="no">No</label>
                </div>

                <div className='flex-items'>
                    <div>
                        <label>Alcohol Intake:</label>
                        <input type="radio" id="yes" name="AI" value="yes" checked={state.AI === 'yes'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="yes">Yes</label>
                        <input type="radio" id="no" name="AI" value="no" checked={state.AI === 'no'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="no">No</label>
                    </div>
                    <div>
                        <label htmlFor='Units'>Units:</label>
                        <input type='number' id='Units' name='Units' value={state.Units} onChange={handleInputChange}/>
                    </div>
                </div>

                <div className='flex-items'>
                    <div>
                        <label>Smoker:</label>
                        <input type="radio" id="yes" name="Smoker" value="yes" checked={state.Smoker === 'yes'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="yes">Yes</label>
                        <input type="radio" id="no" name="Smoker" value="no" checked={state.Smoker === 'no'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                        <label htmlFor="no">No</label>
                    </div>
                    <div>
                        <label htmlFor='CPD'>Cicarettes per day:</label>
                        <input type='number' id='CPD' name='CPD' value={state.CPD} onChange={handleInputChange}/>
                    </div>
                </div>

                <label htmlFor='PMH'>Past Medical History/Previous Surgery:</label>
                <textarea id='PMH' name='PMH' value={state.PMH} onChange={handleInputChange}></textarea>
        </div>
            
        <div className='container'>
        <h2 className='sub-title' style={{marginLeft: "15px", marginTop: "5px"}}>Blood Gases</h2>
            <div className='flex-items'>
                <label htmlFor='PEEP'>PEEP:</label>
                <input type='number'id='PEEP' name='PEEP' value={state.PEEP} onChange={handleInputChange}/>
        
                <label htmlFor='FiO2'>FiO2:</label>
                <input type='number'id='FiO2' name='FiO2' value={state.FiO2} onChange={handleInputChange}/>
            </div>

            <div className='flex-items'>
                <label htmlFor='SATs'>SATs:</label>
                <input type='number'id='SATs' name='SATs' value={state.SATs} onChange={handleInputChange}/>
        
                <label htmlFor='Ph'>Ph:</label>
                <input type='number'id='Ph' name='Ph' value={state.Ph} onChange={handleInputChange}/>
            </div>

            <div className='flex-items'>
                <label htmlFor='PCO2'>PCO2:</label>
                <input type='number'id='PCO2' name='PCO2' value={state.PCO2} onChange={handleInputChange}/>
        
                <label htmlFor='PO2'>PO2:</label>
                <input type='number'id='PO2' name='PO2' value={state.PO2} onChange={handleInputChange}/>
            </div>

            <div className='flex-items'>
                <label htmlFor='Bicarbonate'>Bicarbonate:</label>
                <input type='number'id='Bicarbonate' name='Bicarbonate' value={state.Bicarbonate} onChange={handleInputChange}/>
        
                <label htmlFor='BE'>BE:</label>
                <input type='number'id='BE' name='BE' value={state.BE} onChange={handleInputChange}/>
            </div>
                <label htmlFor='Lactate'>Lactate:</label>
                <input type='number'id='Lactate' name='Lactate' value={state.Lactate} onChange={handleInputChange}/>
            
        </div>

        <div className='container'>
        <h2 className='sub-title' style={{marginLeft: "15px", marginTop: "5px"}}>Blood Results</h2>
        <h3>LFT's</h3>
            <div className='flex-items'>
                <label htmlFor='TotProtein'>Total Protein:</label>
                <input type='number'id='TotProtein' name='TotProtein' value={state.TotProtein} onChange={handleInputChange}/>
        
                <label htmlFor='Phosphate'>Phosphate:</label>
                <input type='number'id='Phosphate' name='Phosphate' value={state.Phosphate} onChange={handleInputChange}/>
            </div>

            <div className='flex-items'>
                <label htmlFor='Glucose'>Glucose:</label>
                <input type='number'id='Glucose' name='Glucose' value={state.Glucose} onChange={handleInputChange}/>
        
                <label htmlFor='Albumin'>Albumin:</label>
                <input type='number'id='Albumin' name='Albumin' value={state.Albumin} onChange={handleInputChange}/>
            </div>

            <div className='flex-items'>
                <label htmlFor='Ca'>Calcium:</label>
                <input type='number'id='Ca' name='Ca' value={state.Ca} onChange={handleInputChange}/>
        
                <label htmlFor='ALK_PHOS'>ALK PHOS:</label>
                <input type='number'id='ALK_PHOS' name='ALK_PHOS' value={state.ALK_PHOS} onChange={handleInputChange}/>
            </div>

            <div className='flex-items'>
                <label htmlFor='ALT'>ALT-SGPT:</label>
                <input type='number'id='ALT' name='ALT' value={state.ALT} onChange={handleInputChange}/>
        
                <label htmlFor='Bilirubin'>Bilirubin:</label>
                <input type='number'id='Bilirubin' name='Bilirubin' value={state.Bilirubin} onChange={handleInputChange}/>
            </div>

            <div className='flex-items'>
                <label htmlFor='Amylase'>Amylase:</label>
                <input type='number'id='Amylase' name='Amylase' value={state.Amylase} onChange={handleInputChange}/>
        
                <label htmlFor='Globulin'>Globulin:</label>
                <input type='number'id='Globulin' name='Globulin' value={state.Globulin} onChange={handleInputChange}/>
            </div>

                <label htmlFor='Mg'>Magnesium:</label>
                <input type='number'id='Mg' name='Mg' value={state.Mg} onChange={handleInputChange}/>
            

            <h3>u & E's</h3>
            <div className='flex-items'>
                <label htmlFor='Urea'>Urea:</label>
                <input type='number'id='Urea' name='Urea' value={state.Urea} onChange={handleInputChange}/>
        
                <label htmlFor='Creatinine'>Creatinine:</label>
                <input type='number'id='Creatinine' name='Creatinine' value={state.Creatinine} onChange={handleInputChange}/>
            </div>

            <h3>FBC & Clotting</h3>
            <div className='flex-items'>
                <label htmlFor='Plat'>Plat:</label>
                <input type='number'id='Plat' name='Plat' value={state.Plat} onChange={handleInputChange}/>
        
                <label htmlFor='WCC'>WCC:</label>
                <input type='number'id='WCC' name='WCC' value={state.WCC} onChange={handleInputChange}/>
            </div>

            <div className='flex-items'>
                <label htmlFor='INR'>INR:</label>
                <input type='number'id='INR' name='INR' value={state.INR} onChange={handleInputChange}/>
        
                <label htmlFor='APTT'>APTT:</label>
                <input type='number'id='APTT' name='APTT' value={state.APTT} onChange={handleInputChange}/>
            </div>
                <label htmlFor='Fibrinogen'>Fibrinogen:</label>
                <input type='number'id='Fibrinogen' name='Fibrinogen' value={state.Fibrinogen} onChange={handleInputChange}/>
            
        </div>

        <h2 className='sub-title' style={{marginLeft: "15px", marginTop: "5px"}}>Virology</h2>
        <div className='container' style={{width: "450px"}}>
            <div>
                <label>Transfused:</label>
                <input type="radio" id="yes" name="Transfused" value="yes" checked={state.Transfused === 'yes'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="yes">Yes</label>
                <input type="radio" id="no" name="Transfused" value="no" checked={state.Transfused === 'no'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="no">No</label>
            </div>

            <div>
                <label>Pre trans sample:</label>
                <input type="radio" id="yes" name="PreTransSample" value="yes" checked={state.PreTransSample === 'yes'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="yes">Yes</label>
                <input type="radio" id="no" name="PreTransSample" value="no" checked={state.PreTransSample === 'no'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="no">No</label>
            </div>

            <div>
                <label>Hepatitis B surface antibody:</label>
                <input type="radio" id="NEG" name="HepBSrfcAntbdy" value="NEG" checked={state.HepBSrfcAntbdy === 'NEG'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="NEG">NEG</label>
                <input type="radio" id="POS" name="HepBSrfcAntbdy" value="POS" checked={state.HepBSrfcAntbdy === 'POS'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="POS">POS</label>
                <input type="radio" id="EQ" name="HepBSrfcAntbdy" value="EQ" checked={state.HepBSrfcAntbdy === 'EQ'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="EQ">EQ</label>
            </div>

            <div>
                <label>Hepatitis B core antibody:</label>
                <input type="radio" id="NEG" name="HepBCoreAntbdy" value="NEG" checked={state.HepBCoreAntbdy === 'NEG'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="NEG">NEG</label>
                <input type="radio" id="POS" name="HepBCoreAntbdy" value="POS" checked={state.HepBCoreAntbdy === 'POS'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="POS">POS</label>
                <input type="radio" id="EQ" name="HepBCoreAntbdy" value="EQ" checked={state.HepBCoreAntbdy === 'EQ'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="EQ">EQ</label>
            </div>

            <div>
                <label>Hepatitis C:</label>
                <input type="radio" id="NEG" name="HepC" value="NEG" checked={state.HepC === 'NEG'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="NEG">NEG</label>
                <input type="radio" id="POS" name="HepC" value="POS" checked={state.HepC === 'POS'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="POS">POS</label>
                <input type="radio" id="EQ" name="HepC" value="EQ" checked={state.HepC === 'EQ'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="EQ">EQ</label>
            </div>

            <div>
                <label>HIV:</label>
                <input type="radio" id="NEG" name="HIV" value="NEG" checked={state.HIV === 'NEG'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="NEG">NEG</label>
                <input type="radio" id="POS" name="HIV" value="POS" checked={state.HIV === 'POS'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="POS">POS</label>
                <input type="radio" id="EQ" name="HIV" value="EQ" checked={state.HIV === 'EQ'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="EQ">EQ</label>
            </div>

            <div>
                <label>CMV:</label>
                <input type="radio" id="NEG" name="CMV" value="NEG" checked={state.CMV === 'NEG'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="NEG">NEG</label>
                <input type="radio" id="POS" name="CMV" value="POS" checked={state.CMV === 'POS'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="POS">POS</label>
                <input type="radio" id="EQ" name="CMV" value="EQ" checked={state.CMV === 'EQ'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="EQ">EQ</label>
            </div>

            <div>
                <label>EBV:</label>
                <input type="radio" id="NEG" name="EBV" value="NEG" checked={state.EBV === 'NEG'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="NEG">NEG</label>
                <input type="radio" id="POS" name="EBV" value="POS" checked={state.EBV === 'POS'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="POS">POS</label>
                <input type="radio" id="EQ" name="EBV" value="EQ" checked={state.EBV === 'EQ'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="EQ">EQ</label>
            </div>

            <div>
                <label>ETLV:</label>
                <input type="radio" id="NEG" name="HTLV" value="NEG" checked={state.HTLV === 'NEG'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="NEG">NEG</label>
                <input type="radio" id="POS" name="HTLV" value="POS" checked={state.HTLV === 'POS'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="POS">POS</label>
                <input type="radio" id="EQ" name="HTLV" value="EQ" checked={state.HTLV === 'EQ'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="EQ">EQ</label>
            </div>

            <div>
                <label>TOXO:</label>
                <input type="radio" id="NEG" name="TOXO" value="NEG" checked={state.TOXO === 'NEG'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="NEG">NEG</label>
                <input type="radio" id="POS" name="TOXO" value="POS" checked={state.TOXO === 'POS'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="POS">POS</label>
                <input type="radio" id="EQ" name="TOXO" value="EQ" checked={state.TOXO === 'EQ'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="EQ">EQ</label>
            </div>

            <div>
                <label>Syphilis:</label>
                <input type="radio" id="NEG" name="Syphilis" value="NEG" checked={state.Syphilis === 'NEG'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="NEG">NEG</label>
                <input type="radio" id="POS" name="Syphilis" value="POS" checked={state.Syphilis === 'POS'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="POS">POS</label>
                <input type="radio" id="EQ" name="Syphilis" value="EQ" checked={state.Syphilis === 'EQ'} onChange={handleInputChange} style={{marginLeft: "15px"}}/>
                <label htmlFor="EQ">EQ</label>
            </div>
        </div>
        <input type='submit' value={id ? "Update" : "save"} />
            <Link to="/dashboard/TC">
                <input type="button" value="Go Back" />
            </Link>
        </form>
        </div>
    </div>
    )
}

export default DAddedit;
