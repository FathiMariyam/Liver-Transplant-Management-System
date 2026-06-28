import React from 'react';
import "./Recipientform.css";

function Recipientform() {
  return (  
    <div className='form'>
    <h1 className='title'> RECIPIENT FORM </h1>
    <form className='Rform'>
      <h2 className='sub-title'>Personal Information</h2>
      <div className='container'>
      <div>
        <label>RID:</label>
        <input type="text"/>
      </div>
      
      <div>
        <label>Name:</label>
        <input type="text"/>
      </div>

      <div>
        <label>Address:</label>
        <input type='text'></input>
      </div>

      <div>
        <label>Telephone No:</label>
        <input type="number"/>
      </div>

      <div>
        <label>Image:</label>
        <input type='file'/>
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
            <label>Waist Circumference:</label>
            <input type='number'/>
        </div>

        <div>
            <label>Cause for cirrhosis:</label>
            <input type='number'/>
        </div>

        <div>
            <label>Indication fot LT:</label>
            <input type='number'/>
        </div>

        <div>
            <label>BMI:</label>
            <input type='number'/>
        </div>

        <div>
            <label>Child Score:</label>
            <input type='number'/>
        </div>

        <div>
            <label>Meld Score:</label>
            <input type='number'/>
        </div>

        <div>
            <label>Comorbidities:</label>
            <input type='text'/>
        </div>
    </div>

      <h2 className='sub-title'>Referrals</h2>
      <div className='container'>
      <div className='referrals'>
        <label>
          Cardio Referrals:
          <input type="checkbox"/>
        </label>
      
        <label>
          Nephrologist:
          <input type="checkbox"/>
        </label>
      
        <label>
          Nutrition:
          <input type="checkbox"/>
        </label>
      
        <label>
          Physician:
          <input type="checkbox"/>
        </label>
      
        <label>
          Psychiatrist:
          <input type="checkbox"/>
        </label>
      
        <label>
          OMF Surgeon:
          <input type="checkbox"/>
        </label>
      
        <label>
          Anesthetic:
          <input type="checkbox"/>
        </label>
      
        <label>
          Endocrinologist:
          <input type="checkbox"/>
        </label>
      </div>
    </div>
      <button type="submit">Save</button>
    </form>
    </div>
  );
}

export default Recipientform
