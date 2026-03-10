import Header from "./Header";
import { useFetch } from "../hooks/useFetch";

interface User {
  id: number;
  name: string;
  email: string;
}

function StateTest() {
  const {
    data: users,
    loading,
    error,
  } = useFetch<User[]>("https://jsonplaceholder.typicode.com/users");

  if (loading) {
    return <p>Loading ...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <Header point={0} />
      {users && users.map((user, index) => <li key={index}>{user.email}</li>)}
    </div>
  );
}

export default StateTest;
