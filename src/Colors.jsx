import ModalBorrar from "./ModalBorrar";
import { useState } from "react";
import ModalEditar from "./ModalEditar";
function Color({ color, borrarColor, editarColor }) {
  let [borrando, setBorrando] = useState(false);
  let [editar, setEditar] = useState(false);
  return (
    <>
      <li
        style={{ backgroundColor: `rgb(${color.r}, ${color.g}, ${color.b})` }}
      >
        <span>
          {color.r},{color.g},{color.b}
        </span>
        <button onClick={() => setEditar(true)}>editar</button>
        <button onClick={() => setBorrando(true)}>borrar</button>
      </li>
      {borrando ? (
        <ModalBorrar
          borrarColor={borrarColor}
          setBorrando={setBorrando}
          id={color._id}
        />
      ) : null}

      {editar ? (
        <ModalEditar
          setEditar={setEditar}
          id={color._id}
          editarColor={editarColor}
          color={color}
        />
      ) : null}
    </>
  );
}
export default Color;
