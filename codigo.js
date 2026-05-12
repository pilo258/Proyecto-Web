function ir(){
    window.location.href="/pedido.html";
}

function calcular(event) {
    // 1. ESTO EVITA QUE LA PÁGINA SE RECARGUE (Fundamental)
    event.preventDefault();

    // 2. Traemos el valor del input
    var cantidad = document.getElementById("cantidad").value;
    
    // 3. Traemos el lugar donde vamos a escribir
    var visual = document.getElementById("resul");

    // 4. El precio por unidad
    var precio = 1500;

    // 5. El IF para validar que no sea más de 10
    if (cantidad > 10) {
        visual.textContent = "¡Ey! El máximo son 10 galletas";
    } 
    else if (cantidad == "" || cantidad <= 0) {
        visual.textContent = "Por favor, pon una cantidad válida";
    } 
    else {
        // 6. HACEMOS LA CUENTA MATEMÁTICA
        var total = cantidad * precio;

        // 7. MOSTRAMOS EL RESULTADO (Cantidad x Precio = Total)
        document.getElementById("resul").textContent="$" + total;
    }
}

function pedir(event){
const formulario = document.getElementById('pedido');

formulario.addEventListener('submit', function(evento) {
  // Previene que la página se recargue (el comportamiento por defecto)
  evento.preventDefault(); 
  
  // Si JS llega a esta línea, significa que todos los 'required' se cumplieron
  // Aquí pones tu código para cambiar de página
  window.location.href = "/final.html"; 
});
}