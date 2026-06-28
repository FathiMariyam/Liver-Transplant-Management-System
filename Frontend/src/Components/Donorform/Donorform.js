import React from 'react';
import "./Donorform.css";

function Donorform() {
  return (
    <div className='form'>
    <h1 className='title'>DONOR ALERT FORM</h1>
      <form className='Dform'>

      <div className='date-time'>
        <label>Date</label>
        <input type='date' className='first-two-inputs'/>

        <label>Time</label>
        <input type='time'className='first-two-inputs'/>
      </div>

      <h2 className='sub-title'>Personal Information</h2>
      <div className='container'>

      <div>
        <label>Donor No:</label>
        <input type="text"/>
      </div>

      <div>
        <label>Name:</label>
        <input type="text"/>
      </div>

      <div>
        <label>Telephone No:</label>
        <input type="number"/>
      </div>

      <div>
        <label>Sex:</label> 
              
            <label>
            <input type="radio"/>
            Male
            </label>
            <label>
            <input type="radio"/>
            Female
            </label>
        </div>
     

      <div>
        <label>Date of Birth:</label>
        <input type='date'/>
      </div>

      <div>
        <label>Age:</label>
        <input type='number'/>
      </div>
      </div>

      <h2 className='sub-title'>Medical Information</h2>
      <div className='container'>

      <div>
        <label>Hospital:</label>
        <input type="text"/>
      </div>

        <div>
        <label>Blood group:</label>
        <div>
            <label>
            <input type="radio"/>
            A
            </label>
            <label>
            <input type="radio"/>
            B
            </label>
            <label>
            <input type="radio"/>
            AB
            </label>
            <label>
            <input type="radio"/>
            O
            </label>
            <label>
            <input type="radio"/>
            +Ve
            </label>
            <label>
            <input type="radio"/>
            -Ve
            </label>
        </div>
      </div> 

        <div>
            <label>Height:</label>
            <input type='number'/>
        </div>

        <div>
            <label>Weight:</label>
            <input type='number'/>
        </div>

        <div>
            <label>BMI:</label>
            <input type='number'/>
        </div>

        <div>
            <label>Girth:</label>
            <input type='number'/>
        </div>

        <div>
            <label>Cause of death:</label>
            <input type='text'/>
        </div>

    <h2 className='sub-title'>Offering Organs</h2>
    <div className='container'>
      <div className='offer'>
        <label>Liver:</label> 
        <div className='offer-item'>
            <label>
            <input type="radio"/>
            Yes
            </label>
            <label>
            <input type="radio"/>
            No
            </label>
        </div>

        <label>Lobe/L/R:</label> 
        <div>
            <label>
            <input type="radio"/>
            Yes
            </label>
            <label>
            <input type="radio"/>
            No
            </label>
        </div>

        <label>I B:</label> 
        <div>
            <label>
            <input type="radio"/>
            Yes
            </label>
            <label>
            <input type="radio"/>
            No
            </label>
        </div>

        <label>Liver/Bowel:</label> 
        <div>
            <label>
            <input type="radio"/>
            Yes
            </label>
            <label>
            <input type="radio"/>
            No
            </label>
        </div>

        <label>Liver/Kidney:</label> 
        <div>
            <label>
            <input type="radio"/>
            Yes
            </label>
            <label>
            <input type="radio"/>
            No
            </label>
        </div>

      </div>

    </div>

    <h2 className='sub-title'>Date/Time</h2>
    <div className='container'>
    <div>
      <label>Date of admission:</label>
      <input type="date"/>
      <label>Time of admission:</label>
      <input type='time'></input>
    </div>

    <div>
      <label>Date ventilated:</label>
      <input type="date"/>
      <label>Time ventilated:</label>
      <input type='time'></input>
    </div>

    <div>
    <div>
        <label>Date of brain stem death tests:</label>
        <input type="date"/>
    </div>
    <div>
        <label>Time 1st set:</label>
        <input type="time"/>
        <label>Time 2nd set:</label>
        <input type="time"/>
        <label>Planned withdrawal time:</label>
        <input type="time"/>
    </div>
    </div>
</div>

    <h2 className='sub-title'>Consultant/Retrieval team filling information</h2>
    <div className='container'>
      <div>
        <label>Date:</label>
        <input type='date'/>
      </div>
      <div>
        <label>AST:</label>
        <input type='number'/>
      </div>
      <div>
        <label>ALP:</label>
        <input type='number'/>
      </div>
      <div>
        <label>GGT:</label>
        <input type='number'/>
      </div>
      <div>
        <label>BILI total:</label>
        <input type='number'/>
      </div>
      <div>
        <label>BILI direct:</label>
        <input type='number'/>
      </div>
      <div>
        <label>BILI indirect:</label>
        <input type='number'/>
      </div>
      <div>
        <label>CRP:</label>
        <input type='number'/>
      </div>
      <div>
        <label>SCR:</label>
        <input type='number'/>
      </div>
      <div>
        <label>Na:</label>
        <input type='number'/>
      </div>
      <div>
        <label>K:</label>
        <input type='number'/>
      </div>
      <div>
        <label>Bu:</label>
        <input type='number'/>
      </div>
      <div>
        <label>WBC:</label>
        <input type='number'/>
      </div>
      <div>
        <label>HB:</label>
        <input type='number'/>
      </div>
    </div>

      <h2 className='sub-title'>Haemodynamics & Drugs</h2>
      <div className='container'>
      <div>
        <label>HR:</label>
        <input type='number'/>
        <div>
        <label>CVP:</label>
        <input type='number'/>
        <div>
        <label>TEMP:</label>
        <input type='number'/>
      </div>

      <div>
        <label>Current Blood Pressure:</label>
        <input type='number'/>
      </div>

      

    <div className='flex-items'>
      <div>
        <label>Hyper Tension:</label>
          <label>
            <input type="radio"/>
            Yes
          </label>
          <label>
            <input type="radio"/>
            No
          </label>
      </div>
        <div className='items'>
          <label>Highest B/P:</label>
          <input type='number'/>
        </div>
    </div>

    <div className='flex-items'>
      <div>
        <label>Cardiac Arrest:</label>
          <label>
            <input type="radio"/>
            Yes
          </label>
          <label>
            <input type="radio"/>
            No
          </label>
      </div>
        <div className='items'>
          <label>Down Time:</label>
          <input type='time'/>
        </div>
    </div>

    <div className='flex-items'></div>
      <div>
        <label>Resp Arrest:</label>
          <label>
            <input type="radio"/>
            Yes
          </label>
          <label>
            <input type="radio"/>
            No
          </label>
      </div>
        <div>
        <label>Down time:</label>
        <input type='time'/>
        </div>
    </div>

    
      <div>
        <h3>Vasopressin</h3>

        <div>
        <label>Dilution:</label>
        <input type='number'/>
        
        <label>Start Date:</label>
        <input type='date'/>
        </div>

        <div>
        <label>ml/hr:</label>
        <input type='number'/>
        
        <label>Units/hr:</label>
        <input type='number'/>
        </div>

      </div>

      <div>
        <h3>Noradrenaline</h3>

        <div>
        <label>Dilution:</label>
        <input type='number'/>
        
        <label>Start Date:</label>
        <input type='date'/>
        </div>

        <div>
        <label>ml/hr:</label>
        <input type='number'/>
        
        <label>Units/hr:</label>
        <input type='number'/>
        </div>

      </div>

      <div>
        <h3>Adrenaline</h3>

        <div className='flex-items'>
          <label>Dilution:</label>
          <input type='number'/>
        
          <label>Start Date:</label>
          <input type='date'/>
        </div>

        <div className='flex-items'>
          <label>ml/hr:</label>
          <input type='number'/>
        
          <label>Units/hr:</label>
          <input type='number'/>
        </div>

      </div>

      <div>
        <label>Other Drugs:</label>
        <input type='text'/>
      </div>

    
    <div className="flex-items">
      <div>
        <label>Blood transfusions:</label>
          <label>
            <input type="radio"/>
            Yes
          </label>
          <label>
            <input type="radio"/>
            No
          </label>
      </div>
        <div className='items'>
          <label>Red cells:</label>
          <input type='number'/>
        
          <label>FFP:</label>
          <input type='number'/>
        
          <label>Plats:</label>
          <input type='number'/>
        </div>
    </div>
    
    <div className='items'>
          <label>Urine output:</label>
          <input type='number'/>
        
          <label>Last hour:</label>
          <input type='number'/>
        
          <label>Last 24 hours:</label>
          <input type='number'/>
    </div>

    <div className="flex-items">
      <div>
        <label>Any infections:</label>
          <label>
            <input type="radio"/>
            Yes
          </label>
          <label>
            <input type="radio"/>
            No
          </label>
      </div>
        <div className='items'>
          <label>Organism grown:</label>
          <input type='text'/>
        </div>
    </div>

    <div className="flex-items">
      <div>
        <label>Antibiotics:</label>
          <label>
            <input type="radio"/>
            Yes
          </label>
          <label>
            <input type="radio"/>
            No
          </label>
      </div>
      </div>

      <div className="flex-items">
        <div>
          <label>Alcohol intake:</label>
          <label>
            <input type="radio"/>
            Yes
          </label>
          <label>
            <input type="radio"/>
            No
          </label>
        </div>
        <div className='items'>
          <label>Units:</label>
          <input type='number'/>
        </div>
      </div>

      <div className="flex-items">
        <div>
          <label>Smoker:</label>
          <label>
            <input type="radio"/>
            Yes
          </label>
          <label>
            <input type="radio"/>
            No
          </label>
        </div>
        <div className='items'>
          <label>Cicarettes per day:</label>
          <input type='number'/>
        </div>
      </div>

      <textarea>Past medical history/previous surgery</textarea>
    </div>
  </div>

  <h2 className='sub-title'>Retrieval Data</h2>
  <div className='container'>
    <div className='flex-items'>
      <div>
        <label>Time:</label>
        <input type='time'/>
    
        <label>Consultant:</label>
        <input type='text'/>
      </div>
    </div>

    <div className='flex-items'>
      <div>
        <label>Est.theatre time:</label>
        <input type='time'/>
    
        <label>Donor:</label>
        <input type='text'/>

        <label>Recipient:</label>
        <input type='text'/>
      </div>
    </div>

    <div>
      <label>Special Requests:</label>
      <input type='text'/>
    </div>

    <div>
      <label>Reasons why potentially splittable liver not split:</label>
      <input type='text'/>
    </div>

    <div className='flex-items'>
      <div>
        <label>Recipient:</label>
        <input type='text'/>
    
        <label>Rank on list:</label>
        <input type='number'/>
      </div>
    </div>

      <div className="flex-items">
        <div>
          <label>Accepted:</label>
          <label>
            <input type="radio"/>
            Yes
          </label>
          <label>
            <input type="radio"/>
            No
          </label>
        </div>
        <div className='items'>
          <label>If no-why?:</label>
          <input type='text'/>
        </div>
      </div>

    <div>
      <label>Outcome of retrieved liver if not transplanted</label>
      <input type='text'/>
    </div>

    <div>
      <h3>Retrieval Arrangements</h3>
      <div>
        <label>On-call consultant</label>
        <input type='text'/>
      </div>
      <div>
        <label>Donor start time</label>
        <input type='time'/>
      </div>
      <div>
        <label>Cross clamp time</label>
        <input type='time'/>
      </div>
      <div>
        <label>Liver on ice</label>
        <input type='text'/>
      </div>
      <div>
        <label>Trave time</label>
        <input type='time'/>
      </div>
      <div>
        <textarea>Problems during retrieval</textarea>
      </div>
    </div>
  </div>

  <h2 className='sub-title'>Blood Gases</h2>
  <div className='container'>
    <div className='flex-items'>     
        <label>If no-why?:</label>
        <input type='text'/>

        <label>If no-why?:</label>
        <input type='text'/>     
    </div>

    <div className='flex-items'>     
        <label>PEEP:</label>
        <input type='text'/>

        <label>FiO2:</label>
        <input type='text'/>     
    </div>

    <div className='flex-items'>     
        <label>SATS:</label>
        <input type='text'/>

        <label>ph:</label>
        <input type='text'/>     
    </div>

    <div className='flex-items'>     
        <label>PCO2:</label>
        <input type='text'/>

        <label>PO2:</label>
        <input type='text'/>     
    </div>

    <div className='flex-items'>     
        <label>Bicarbonate:</label>
        <input type='text'/>

        <label>BE:</label>
        <input type='text'/> 

        <label>Lactate:</label>
        <input type='text'/>    
    </div>
  </div>

  <h2 className='sub-title'>Blood Results</h2>
  <div className='container'>
    <h3>LFT's</h3>
    <div className='flex-items'>     
        <label>Total Protein:</label>
        <input type='number'/>

        <label>Phosphate:</label>
        <input type='number'/>     
    </div>

    <div className='flex-items'>     
        <label>Glucose:</label>
        <input type='number'/>

        <label>GGT:</label>
        <input type='number'/>     
    </div>

    <div className='flex-items'>     
        <label>AST-SGOT</label>
        <input type='number'/>

        <label>Albumin:</label>
        <input type='number'/>     
    </div>

    <div className='flex-items'>     
        <label>Calcium:</label>
        <input type='number'/>

        <label>ALK PHOS:</label>
        <input type='number'/>     
    </div>

    <div className='flex-items'>     
        <label>ALT-SGPT:</label>
        <input type='number'/>

        <label>Bilirubin:</label>
        <input type='number'/>     
    </div>

    <div className='flex-items'>     
        <label>Amylase:</label>
        <input type='text'/>

        <label>Globulin:</label>
        <input type='text'/>

        <label>Magnesium:</label>
        <input type='text'/>    
    </div>

    <h3>u & E's</h3>
    <div className='flex-items'>     
        <label>Na:</label>
        <input type='number'/>

        <label>K+:</label>
        <input type='number'/>     
    </div>

    <div className='flex-items'>     
        <label>Urea:</label>
        <input type='number'/>

        <label>Creatinine:</label>
        <input type='number'/>     
    </div>

    <h3>FBC & Clotting</h3>
    <div className='flex-items'>     
        <label>HB:</label>
        <input type='number'/>

        <label>PT:</label>
        <input type='number'/>     
    </div>

    <div className='flex-items'>     
        <label>Plat:</label>
        <input type='number'/>

        <label>WCC:</label>
        <input type='number'/>     
    </div>

    <div className='flex-items'>     
        <label>INR:</label>
        <input type='number'/>

        <label>APTT:</label>
        <input type='number'/>

        <label>Fibrinogen:</label>
        <input type='number'/>     
    </div>
  </div>

  <h2 className='sub-title'>Virology</h2>
  <div className='container'>
    <div>
      <label>Transfused:</label>
        <label>
        <input type="radio"/>
          Yes
        </label>
        <label>
          <input type="radio"/>
          No
        </label>
    </div>

    <div>
      <label>Pre trans sample:</label>
        <label>
        <input type="radio"/>
          Yes
        </label>
        <label>
          <input type="radio"/>
          No
        </label>
    </div>

    <div>
      <label>Hepatitis B surface antibody:</label>
        <label>
        <input type="radio"/>
          NEG
        </label>
        <label>
          <input type="radio"/>
          POS
        </label>
        <label>
          <input type="radio"/>
          EQ
        </label>
    </div>

    <div>
      <label>Hepatitis B core antibody:</label>
        <label>
        <input type="radio"/>
          Yes
        </label>
        <label>
          <input type="radio"/>
          No
        </label>
        <label>
          <input type="radio"/>
          EQ
        </label>
    </div>

    <div>
      <label>Hepatitis C:</label>
        <label>
        <input type="radio"/>
          Yes
        </label>
        <label>
          <input type="radio"/>
          No
        </label>
        <label>
          <input type="radio"/>
          EQ
        </label>
    </div>

    <div>
      <label>HIV:</label>
        <label>
        <input type="radio"/>
          Yes
        </label>
        <label>
          <input type="radio"/>
          No
        </label>
        <label>
          <input type="radio"/>
          EQ
        </label>
    </div>

    <div>
      <label>CMV:</label>
        <label>
        <input type="radio"/>
          Yes
        </label>
        <label>
          <input type="radio"/>
          No
        </label>
        <label>
          <input type="radio"/>
          EQ
        </label>
    </div>

    <div>
      <label>EBV:</label>
        <label>
        <input type="radio"/>
          Yes
        </label>
        <label>
          <input type="radio"/>
          No
        </label>
        <label>
          <input type="radio"/>
          EQ
        </label>
    </div>

    <div>
      <label>ETLV:</label>
        <label>
        <input type="radio"/>
          Yes
        </label>
        <label>
          <input type="radio"/>
          No
        </label>
        <label>
          <input type="radio"/>
          EQ
        </label>
    </div>

    <div>
      <label>TOXO:</label>
        <label>
        <input type="radio"/>
          Yes
        </label>
        <label>
          <input type="radio"/>
          No
        </label>
        <label>
          <input type="radio"/>
          EQ
        </label>
    </div>

    <div>
      <label>Syphilis:</label>
        <label>
        <input type="radio"/>
          Yes
        </label>
        <label>
          <input type="radio"/>
          No
        </label>
        <label>
          <input type="radio"/>
          EQ
        </label>
    </div>

  </div>
</div>
</form>
</div>
 
  )
}

export default Donorform
