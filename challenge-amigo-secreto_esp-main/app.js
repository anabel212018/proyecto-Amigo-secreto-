// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Arreglo para almacenar los nombres de los amigos
let amigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
    // Capturar el valor del input
    let input = document.getElementById("amigo");
    let nombre = input.value.trim(); // Elimina espacios innecesarios

    // Validar si el campo está vacío
    if (nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }
    // Importante no repetir nombres
    // Validar si el nombre del amigo ya existe en la lista 
    if (amigos.some(amigo => amigo.toLowerCase() === nombre.toLowerCase())) {
        alert("Ese nombre ya fue agregado.");
        input.value = "";
        return;
    }

    // Agregar el nombre al arreglo
    amigos.push(nombre);

    // Limpiar el campo de entrada
    input.value = "";

    // Actualizar la lista en pantalla
    mostrarLista();
}

// Función para mostrar la lista de amigos
function mostrarLista() {
    let lista = document.getElementById("listaAmigos");

    // Limpiar la lista antes de actualizar
    lista.innerHTML = "";

    // Recorrer el arreglo amigos y crear elementos <li>
    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

// Función para sortear amigo secreto
function sortearAmigo() {
    let resultado = document.getElementById("resultado");

    // Validar que haya amigos en la lista
    if (amigos.length === 0) {
        alert("No hay amigos en la lista para sortear.");
        return;
    }

    // Generar un indice aleatorio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // Obtener nombre sorteado
    let amigoSorteado = amigos[indiceAleatorio];

    // Mostrar resultado
    resultado.innerHTML = `<li> El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}
