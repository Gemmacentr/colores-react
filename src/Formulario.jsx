import { useState, useContext } from "react";
import Contexto from "./Contexto.jsx";
function Formulario({ crearColor }) {
  let { token } = useContext(Contexto);
  let [textInput, setTextInput] = useState("");
  let [error, setError] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setError(false);
        if (/^([0-9]{1,3},){2}[0-9]{1,3}$/.test(textInput)) {
          let valores = textInput.split(",").map((n) => Number(n));
          let valido = true;

          let i = 0;

          while (valido && i < 3) {
            valido = valores[i] <= 255;
            i++;
          }
          if (valido) {
            let [r, g, b] = valores;
            return fetch("https://api-colores-iota.vercel.app/colores/nuevo", {
              method: "POST",
              body: JSON.stringify({ r, g, b }),
              headers: {
                Authorization: "Bearer " + token,
                "Content-type": "application/json",
              },
            })
              .then((respusta) => {
                if (respusta.status == 201) {
                  return respusta.json();
                }
                throw "error";
              })
              .then((respuesta) => {
                crearColor({ _id: respuesta.id, r, g, b });
                setTextInput("");
              })
              .catch((e) => console.log(e));
            /*
            crearColor({
              _id: Math.random() * 2187531726,
              r,
              g,
              b,
            });
            return setTextInput("");
            */
          }
        }
        setError(true);
      }}
    >
      <input
        type="text"
        className="text"
        placeholder="rrr,gg,bbb"
        value={textInput}
        onChange={(e) => setTextInput(e.target.value)}
      />

      {error ? (
        <p className="error">
          debe escribir tres numeros entre 0 y 255 separados por comas
        </p>
      ) : null}

      <input type="submit" value="crear color" />
    </form>
  );
}
export default Formulario;
