interface HeaderProps {
  username?: string;
  point: number;
}

function Header({ username, point }: HeaderProps) {
  return (
    <header>
      <h2>React App</h2>
      {/* {username ? <p>username - {username}</p> : <p>no username found</p>} */}
      {username && <p>username - {username}</p>}
      <p>current point - {point}</p>
    </header>
  );
}

export default Header;
