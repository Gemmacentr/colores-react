import { useContext, useState } from "react";
import { Navigate } from "react-router";
import Contexto from "./Contexto";
function Login() {
  let { token, setToken } = useContext(Contexto);
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  let [error, setError] = useState(false);
  function handleSubmit(e) {
    e.preventDefault();

    fetch("https://api-colores-iota.vercel.app/login", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ usuario, password }),
    })
      .then((resp) => {
        if (!resp.ok) {
          throw "Usuario o password incorrectos";
        }
        return resp.json();
      })
      .then((data) => {
        console.log(data);
        setToken(data.token);
      })
      .catch((error) => console.log(error), setError(true));
  }

  return token ? (
    <Navigate to="/" />
  ) : (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="usuario"
        onChange={(e) => setUsuario(e.target.value)}
        value={usuario}
      />
      <input
        type="password"
        value={password}
        placeholder="password"
        onChange={(e) => setPassword(e.target.value)}
      />
      {error ? <p className="error">Error!</p> : null}
      <input type="submit" value="Login" />
    </form>
  );
}

export default Login;
