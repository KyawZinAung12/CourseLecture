
import { useState, type SubmitEvent } from 'react'
import './App.css'


function App() {

  const handleSubmit = (event : SubmitEvent) =>{
    event.preventDefault();
    const form = new FormData(event.target)
    console.log(form.get('username'));
    console.log(form.get('email'));
    console.log(form.get('password'));
    
  }
  return (
    <div>
      {/* <form action="">
          <input type="number" value={"Hello World"}  onChange={(event) => {
            console.log(event.target.value);
            
          }}/>
        </form> */}


      <form action="" onSubmit={handleSubmit} className='form-container'>
        <input type="text" name='username' placeholder='Enter User Name' />
        <input type="email" name='email' placeholder='Enter User Email' />
        <input type="password" name='password' placeholder='Enter User Password}' />

        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
