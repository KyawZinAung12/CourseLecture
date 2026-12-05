
import { useEffect, useState } from 'react';
import './App.css'


function App() {

  const [show, setShow] = useState(true);  
  
  return (
    <div className="App">
      <UserProfileCard userId={1} />
    </div>
  )
}

export default App

type UserProfile = {
  id: number;
  name: string;
  email: string;
};

type UserProfileProps = {
  userId: number;
};

export function UserProfileCard({ userId }: UserProfileProps) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    async function fetchUser() {
      try {
        const response = await fetch(`https://lesson-api-alpha.vercel.app/users/${userId}`);

        if (!response.ok) {
          throw new Error('Failed to fetch user profile');
        }

        const {user} = await response.json();

        console.log("Fetched user data:", user);
        setUser(user);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, [userId]); // Re-runs whenever `userId` prop changes

  if (loading) return <div className="p-4 text-sm text-slate-500">Loading profile...</div>;
  if (error) return <div className="p-4 text-sm text-red-600">Error: {error}</div>;
  if (!user) return null;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{user.name}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-400">{user.email}</p>
    </div>
  );
}
