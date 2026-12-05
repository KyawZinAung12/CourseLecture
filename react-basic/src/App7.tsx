
import { useEffect, useState } from 'react';
import './App.css'


function App() {

  const [show, setShow] = useState(true);

  return (
    <div>
      <DebouncedSearch />
    </div>
  )
}

export default App

export function DebouncedSearch() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [debouncedQuery, setDebouncedQuery] = useState<string>('');
  const [results, setResults] = useState<{ 
    title: string; category: string; id: number; price: number; stock: number 
  }[]>([]);

  // 1. Debounce Effect: Delays updating `debouncedQuery` until typing pauses for 500ms
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedQuery(searchTerm);
    }, 500);

    // Cleanup: If `searchTerm` changes before 500ms passes, cancel the pending timer
    return () => {
      clearTimeout(timerId);
    };
  }, [searchTerm]);

  // 2. Fetch Effect: Only runs when `debouncedQuery` settles
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      return;
    }

    async function fetchResults() {
      try {
        const response = await fetch(
          `https://lesson-api-alpha.vercel.app/products?q=${encodeURIComponent(debouncedQuery)}`
        );
        const { products } = await response.json();

        console.log('Fetched search results:', products);
        setResults(products);

      } catch (err: unknown) {
        if (err instanceof Error) {
          console.error('Search failed:', err.message);
        }
      }
    }

    fetchResults();
  }, [debouncedQuery]);

  return (
    <div className="max-w-md space-y-3 rounded-lg border border-slate-200 p-4 dark:border-slate-800">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search articles..."
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      />

      <p className="text-xs text-slate-500 dark:text-slate-400">
        Active Query: <span className="font-mono">{debouncedQuery || 'None'}</span>
      </p>

      <ul className="space-y-1 text-sm text-slate-700 dark:text-slate-300">
        {results.map((item, idx) => (
          <li key={idx} className="rounded bg-slate-100 px-2.5 py-1.5 dark:bg-slate-800">
            <h3 className="font-bold">{item.title}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {item.category} • ${item.price.toFixed(2)} • {item.stock} in stock
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}