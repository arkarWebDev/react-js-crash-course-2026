import HeaderText from "./HeaderText";

interface HeaderProps {
  username?: string;
}

function Header({ username = "user" }: HeaderProps) {
  return (
    <header>
      <h2>React App</h2>
      <p>username - {username}</p>
      <HeaderText text={username} />
    </header>
  );
}

export default Header;
