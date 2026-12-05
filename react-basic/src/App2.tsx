
import { useState } from 'react'
import './App.css'


function App() {

  return (
    <div onClick={()=> console.log("btn Upper 3")
          }>
       {/* <div onClick={()=> console.log("btn Upper 2")
          // }>
        <div onClick={()=> console.log("btn Upper 1")
          }> */}
          <button onClick={(event)=> {
            console.log("btn click" , event.currentTarget.innerText)
            event.stopPropagation();

          }
          }>
            Add To Cart
          </button>
        {/* </div> */}
       {/* </div> */}
      
    </div>
  )
}

export default App
