function atualizarRelogio() {
  const elementoRelogio = document.getElementById("relogio");
  if (!elementoRelogio) return;

  const agora = new Date();
  const horas = String(agora.getHours()).padStart(2, "0");
  const minutos = String(agora.getMinutes()).padStart(2, "0");
  const segundos = String(agora.getSeconds()).padStart(2, "0");

  elementoRelogio.textContent = `🕒 ${horas}:${minutos}:${segundos}`;
}

atualizarRelogio();
setInterval(atualizarRelogio, 1000);