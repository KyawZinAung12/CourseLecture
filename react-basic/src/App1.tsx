
import './App.css'


function App() {
  let name = "Hello World";

  const handleChangeText = () =>{
    name = "Hello";
    console.log("Change name:",name);
  }


  return (
    <div>
      <p>
        {name}
      </p>
      <button onClick={handleChangeText}>Change Text</button>
    </div>
  )
}

export default App