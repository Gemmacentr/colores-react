import Formulario from "./Formulario";
import Colors from "./Colors";
import { useState, useEffect, useContext } from "react";
import { Navigate } from "react-router";
import Context from "./Contexto.jsx";

function Colores() {
  let { token } = useContext(Context);
  const [colores, setColores] = useState([]);
  useEffect(() => {
    if (token) {
      fetch("https://api-colores-iota.vercel.app/colores", {
        headers: {
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMDVhNTVlN2JiNDI0NGU4YTY1NzQ0NyIsImlhdCI6MTc5NTcxMDIyM30.t29Nj2Wj8xEuOxfCqAkv5BtALCYKz5VhNt8nE89lApw",
        },
      })
        .then((respuesta) => {
          if (respuesta.status == 200) {
            return respuesta.json();
          }
          throw "error";
        })
        .then((colores) => setColores(colores))
        .catch((e) => {
          console.log("error");
        });
    }
  }, []);
  function crearColor(objColor) {
    setColores([...colores, objColor]);
  }
  function borrarColor(id) {
    setColores(colores.filter((color) => color._id != id));
  }
  function editarColor(id, r, g, b) {
    if (typeof r === "object") {
      ({ r, g, b } = r);
    }
    setColores((prev) =>
      prev.map((color) => (color._id === id ? { ...color, r, g, b } : color)),
    );
  }

  return !token ? (
    <Navigate to="/login" />
  ) : (
    <>
      <Formulario crearColor={crearColor} />

      <ul>
        {colores.map((item) => (
          <Colors
            key={item._id}
            color={item}
            borrarColor={borrarColor}
            editarColor={editarColor}
          />
        ))}
      </ul>
    </>
  );
}

export default Colores;
