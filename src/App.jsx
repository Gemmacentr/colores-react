import { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Login from "./Login";
import Contexto from "./Contexto";
import Colores from "./Colores";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Colores />,
  },
  {
    path: "/login",
    element: <Login />,
  },
]);
function App() {
  let [token, setToken] = useState(null);

  return (
    <>
      <Contexto.Provider value={{ token, setToken }}>
        <RouterProvider router={router} />
      </Contexto.Provider>
    </>
  );
}

export default App;
