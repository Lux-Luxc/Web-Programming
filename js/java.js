window.onload = function() {
  // 1. Fondo oscuro de atrás
  let fondoOscuro = document.createElement("div");
  fondoOscuro.id = "miAlertaJS";
  fondoOscuro.style.cssText = `
    position: fixed;
    top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
  `;

  // 2. Cartel redondeado con imagen de fondo (SIN borde rojo)
  let cartel = document.createElement("div");
  cartel.style.cssText = `
    background-image: url('./banner/cici.jpg');
    background-size: cover;
    background-position: center;
    background-color: #fff0f5;
    border-radius: 35px;
    padding: 30px;
    width: 90%;
    max-width: 450px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.4);
  `;

  // 3. Contenido del cartel
  cartel.innerHTML = `
    <div style="background: rgba(255, 255, 255, 0.85); padding: 15px; border-radius: 15px;">
      <h3 style="margin-top: 0; color: #333;">¡Bienvenido a la Cookieweb!</h3>
      <p style="margin-bottom: 0; color: #333;">Conoce esta harina con chocolate</p>
    </div>

    <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: 20px;">
         <img src="./banner/pompom.jpg" alt="Logo" style="width: 85px; height: auto;">


      <button id="btnAceptarAlerta" style="
        background-image: url('./banner/chi.jpg');
        color: white;
        border: none;
        padding: 10px 25px;
        font-size: 16px;
        font-weight: bold;
        border-radius: 10px;
        cursor: pointer;
      ">Aceptar</button>
    </div>
  `;

  // 4. Metemos el cartel en la página
  fondoOscuro.appendChild(cartel);
  document.body.appendChild(fondoOscuro);

  // 5. Cerrar al hacer clic en Aceptar
  document.getElementById("btnAceptarAlerta").onclick = function() {
    fondoOscuro.remove();
  };
};
//
//
//
function cambiarfondo1() {
  document.body.classList.toggle("oscuro");
}
//
//
function infos() { alert("૮꒰ ˶• ༝ •˶꒱ა__ miacristalvecces@gmail.com ⋆｡°✩")}
