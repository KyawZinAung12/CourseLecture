import { useRef, useState } from "react";

function App() {

  const [name, setName] = useState('Hello');
  const countRef = useRef(0);
  let count = 0;

  const handleClick = () => {
    countRef.current += 1;
    count += 1;

    setName('World');
    console.log('ref' , countRef.current);
    console.log('let' , count);
  }
  

  console.log('ref' , countRef);
  console.log('let' , count);



  return (
    <div className="w-full h-screen flex items-center justify-center">
      <button onClick={handleClick}>Click</button>
    </div>
  )
}

export default App;