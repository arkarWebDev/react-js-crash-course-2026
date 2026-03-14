import { createBrowserRouter, RouterProvider } from "react-router";

function App() {
  const router = createBrowserRouter([]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
