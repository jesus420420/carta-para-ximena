const btn = document.getElementById("btnInicio");
const musica = document.getElementById("musica");
const inicio = document.getElementById("inicio");
const contenido = document.getElementById("contenido");
const contador = document.getElementById("contador");
const tiempo = document.getElementById("tiempo");
const carta = document.getElementById("carta");

const inicioAmor = new Date("2022-08-08T14:30:00");

btn.addEventListener("click", () => {
  inicio.style.display = "none";
  contenido.classList.remove("oculto");
  musica.play();

  // Mostrar contador lentamente
  setTimeout(() => {
    contador.classList.add("mostrar");
    actualizarTiempo();
    setInterval(actualizarTiempo, 1000);
  }, 3000);

  // Contador se hace chico
  setTimeout(() => {
    contador.classList.add("chico");
  }, 12000);

  // Mostrar carta MUY lento
  setTimeout(() => {
    carta.classList.add("mostrar");
  }, 16000);
});

function actualizarTiempo() {
  const ahora = new Date();
  const diff = ahora - inicioAmor;

  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diff / (1000 * 60)) % 60);
  const segundos = Math.floor((diff / 1000) % 60);

  tiempo.textContent =
    `${dias} días ${horas} h ${minutos} min ${segundos} s`;
}
