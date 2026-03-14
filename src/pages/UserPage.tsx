import { Form, useLoaderData } from "react-router";
import type { User } from "../components/StateTest";

function UserPage() {
  const users = useLoaderData() as User[];

  return (
    <div>
      <Form action="/users" method="post">
        <input name="id" type="text" placeholder="Search user..." />
        <button type="submit">Search</button>
      </Form>
      {users && users.map((user, index) => <li key={index}>{user.email}</li>)}
    </div>
  );
}

export default UserPage;
