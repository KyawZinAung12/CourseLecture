
import { useState, type ChangeEvent, type SubmitEvent } from 'react'
import './App.css'


function App() {

  const [data, setData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    // const form = new FormData(event.target)
    // console.log(form.get('username'));
    // console.log(form.get('email'));
    // console.log(form.get('password'));

    console.log("data" , data);
    

  }

  const handleUserName = (event: ChangeEvent<HTMLInputElement>) => {    
    console.log("Target userName:",event.target.value);
    
    setData({
      ...data,
      username: event.target.value
    })
  }

  const handleEmail = (event: ChangeEvent<HTMLInputElement>) => {
    setData({
      ...data,
      email: event.target.value
    })
  }

  const handlePassword = (event: ChangeEvent<HTMLInputElement>) => {
    setData({
      ...data,
      password: event.target.value
    })
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setData({
      ...data,
      [event.target.name]: event.target.value
    })
  }

  console.log("State UserName :" ,data.username);
  
  return (
    <div>
      <form action="" onSubmit={handleSubmit} className='form-container'>
        <input type="text" name='username' placeholder='Enter User Name' value={data.username} onChange={handleChange} />
        <input type="email" name='email' placeholder='Enter User Email' value={data.email} onChange={handleChange} />
        <input type="password" name='password' placeholder='Enter User Password}' value={data.password}  onChange={handleChange}/>

        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
