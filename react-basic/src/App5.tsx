
import { useEffect, useState } from 'react';
import './App.css'


function App() {

  const [show, setShow] = useState(true);  
  
  return (
    <div className="App">
      <button onClick={() => setShow(!show)}>
        {show ? 'Close' : 'Show'}
      </button>
      {show && <DocumentTitleUpdater />}
    </div>
  )
}

export default App


export function DocumentTitleUpdater() {
  const [count, setCount] = useState<number>(0);

  // Runs after every render where `count` changes
  useEffect(() => {
    console.log("mounting and updating document title");
    document.title = `Clicked ${count} times`;

    return () => {
      console.log("unmounting and cleaning up");
    }
  }, [count]); // Dependency array




  return (
    <button
      onClick={() => setCount((prev) => prev + 1)}
      className="btn"
    >
      Increment Count ({count})
    </button>
  );
}
