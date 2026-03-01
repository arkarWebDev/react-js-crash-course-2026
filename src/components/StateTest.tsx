import { useEffect, useState } from "react";
import Header from "./Header";

interface User {
  id: number;
  name: string;
  email: string;
}

function StateTest() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) {
          throw new Error("Failed to fetch");
        }
        const data: User[] = await res.json();
        setUsers(data);
      } catch (error) {
        console.log(error);
        setError(error instanceof Error ? error.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <p>Loading ...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <Header point={0} />
      {users.map((user, index) => (
        <li key={index}>{user.email}</li>
      ))}
    </div>
  );
}

export default StateTest;
