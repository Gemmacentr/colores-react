import { useContext } from "react";
import Contexto from "./Contexto.jsx";
function ModalBorrar({ id, borrarColor, setBorrando }) {
  let { token } = useContext(Contexto);
  return (
    <div className="modal-borrar">
      <div>
        <button
          onClick={() => {
            return fetch(
              "https://api-colores-iota.vercel.app/colores/borrar/" + id,
              {
                method: "DELETE",
                headers: {
                  Authorization: "Bearer " + token,
                  "Content-type": "application/json",
                },
              },
            ).then((resp) => {
              if (resp.status == 204) {
                return borrarColor(id);
              }
              throw "erro";
            });
          }}
        >
          Borrar
        </button>
        <button onClick={() => setBorrando(false)}>Cancelar</button>
      </div>
    </div>
  );
}

export default ModalBorrar;
