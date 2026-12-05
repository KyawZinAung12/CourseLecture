
import { useEffect, useState } from 'react';
import './App.css'


function App() {

  const [show, setShow] = useState(true);

  return (
    <div>
      <PersistentCounter />
    </div>
  )
}

export default App

export function PersistentCounter() {
  // Lazy initializer reads localStorage only once on initial mount
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem('app_count');
    return saved ? JSON.parse(saved) : 0;
  });

  // Synchronize React state changes back to localStorage
  useEffect(() => {
    localStorage.setItem('app_count', JSON.stringify(count));
  }, [count]);

  return (
    <div className="max-w-xs space-y-3 rounded-lg border border-slate-200 p-4 dark:border-slate-800">
      <h3 className="text-lg font-semibold">Persisted Count: {count}</h3>
      <div className="flex gap-2">
        <button
          onClick={() => setCount((prev) => prev + 1)}
          className="rounded bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Increment
        </button>
        <button
          onClick={() => setCount(0)}
          className="rounded bg-slate-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
