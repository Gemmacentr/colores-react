import { useState, useContext } from "react";
import Contexto from "./Contexto.jsx";
function ModalEditar({ color, id, editarColor, setEditar }) {
  const [rgb, setRgb] = useState({
    r: color.r ?? 0,
    g: color.g ?? 0,
    b: color.b ?? 0,
  });

  const handleChange = (e) => {
    setRgb({ ...rgb, [e.target.name]: Number(e.target.value) });
  };
  function saveColor() {
    editarColor(id, rgb);
    setEditar(false);
  }
  let { token } = useContext(Contexto);
  return (
    <div className="modal-editar">
      <div>
        <div
          className="color"
          style={{ backgroundColor: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` }}
        ></div>
        <input
          type="range"
          min="0"
          max="255"
          className="slider"
          name="r"
          value={rgb.r}
          onChange={handleChange}
        />
        <input
          type="range"
          min="0"
          max="255"
          className="slider"
          name="g"
          id={rgb.g}
          value={rgb.g}
          onChange={handleChange}
        />
        <input
          type="range"
          min="0"
          max="255"
          className="slider"
          name="b"
          id={rgb.b}
          value={rgb.b}
          onChange={handleChange}
        />
        <button
          onClick={() => {
            return fetch(
              "https://api-colores-iota.vercel.app/colores/actualizar/" + id,
              {
                method: "PATCH",
                body: JSON.stringify(rgb),
                headers: {
                  Authorization: "Bearer " + token,
                  "Content-type": "application/json",
                },
              },
            ).then((resp) => {
              if (resp.status == 204) {
                return editarColor(id, rgb);
              }
              throw "erro";
            });
          }}
        >
          Editar
        </button>
        <button onClick={() => setEditar(false)}>Close</button>
      </div>
    </div>
  );
}

export default ModalEditar;
