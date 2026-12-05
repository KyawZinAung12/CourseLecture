import { useRef } from "react";

function App() {




  return (
    <div className="w-full h-screen flex items-center justify-center">
      <AutoFocusInput />
    </div>
  )
}

export default App;


export function AutoFocusInput() {
  // 1. Declare ref typed for an HTMLInputElement
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFocus() {
    // 3. Access native DOM methods via inputRef.current
    if (inputRef.current) {
      inputRef.current.focus();
      // inputRef.current.scrollTo({
      //   top: 0,
      //   left: 0,
      //   behavior: "smooth"
      // });
    }
  }


  console.log(inputRef.current); // This will log the input element or null

  return (
    <div className="p-4 space-y-3 border rounded-md max-w-sm">
      {/* 2. Attach ref to the DOM node */}
      <input
        ref={inputRef}
        type="text"
        placeholder="Click button to focus..."
        className="px-3 py-2 border rounded-md w-full"
      />
      <button
        onClick={handleFocus}
        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
      >
        Focus Input Field
      </button>
    </div>
  );
}