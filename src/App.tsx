import Header from "./components/Header";

function App() {
  const name = "Arkar";

  return (
    <div>
      <Header username="arkarwebdev" />
      <h2 className="text-2xl my-10">Hello world</h2>
      <p>I am {name.toUpperCase()}</p>
      <p>I am {20 + 4} years old.</p>
    </div>
  );
}

export default App;
