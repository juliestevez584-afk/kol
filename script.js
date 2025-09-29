function verificarRangoEspecifico() {
    let valor = parseInt(document.getElementById("inputValor").value);
    let mensaje = document.getElementById("mensaje");

    if (valor >= 100 && valor <= 300) {
        mensaje.textContent = `✅ El valor ${valor} está en el primer rango (100–300).`;
        mensaje.style.color = "green";
    } else if (valor >= 500 && valor <= 800) {
        mensaje.textContent = `✅ El valor ${valor} está en el segundo rango (500–800).`;
        mensaje.style.color = "blue";
    } else {
        mensaje.textContent = `❌ El valor ${valor} no está en ningún rango válido.`;
        mensaje.style.color = "red";
    }
}
