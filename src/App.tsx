import StateTest from "./components/StateTest";

import { ThemeProvider } from "./context/ThemeContext";

function App() {
  return (
    <>
      <ThemeProvider>
        <div className="p-8">
          <StateTest />
        </div>
      </ThemeProvider>
    </>
  );
}

export default App;
