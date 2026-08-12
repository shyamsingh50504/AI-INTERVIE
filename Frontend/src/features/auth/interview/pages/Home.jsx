import React from 'react';
import '../style/home.scss'

const Home = () =>{
  
    return (
    
        <main className='home'>

            <div className="interview-input-group">  



            <div className="left">
                <textarea name="jobDescription" placeholder="Enter job description..."> </textarea>
                <label htmlFor="jobDescription" placeholder="enter job description here">Job Description</label>
            </div>

            <div className="right">
               <input type="text" className="input-group" />  
               <label  htmlFor="resume" className='file-label'>Upload Resume</label>
               <input hidden type="file" id="resume" name='resume'  accept='pdf'/>
             <div className="input-group">
              <label htmlFor="selfDescription">selfDescription</label>
              <textarea id="selfDescription" name="selfDescription" placeholder="Enter self description..."></textarea>     

            </div>
             <button className='generate-btn'>Generate Interview Report</button>
             </div>

            </div>
            
        </main>
    )
}


export default Home ;



