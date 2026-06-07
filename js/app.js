document.addEventListener("DOMContentLoaded", iniciarPagina);

const carta = {
    minutas: [
        {
            nombre: "Chivito común",
            descripcion: "Clásico chivito con guarnición.",
            precio: "$450"
        },
        {
            nombre: "Milanesa napolitana",
            descripcion: "Con papas fritas o ensalada.",
            precio: "$520"
        },
        {
            nombre: "Hamburguesa completa",
            descripcion: "Con queso, panceta, huevo y papas.",
            precio: "$390"
        }
    ],
    parrilla: [
        {
            nombre: "Bife de chorizo al verdeo",
            descripcion: "Con papas noisette o guarnición disponible.",
            precio: "$1.500"
        },
        {
            nombre: "Parrilla completa",
            descripcion: "Ideal para compartir en mesa.",
            precio: "$12.900"
        },
        {
            nombre: "Papas con cheddar",
            descripcion: "Porción para compartir.",
            precio: "$450"
        }
    ],
    tragos: [
        {
            nombre: "Fernet",
            descripcion: "Trago clásico de la noche.",
            precio: "$280"
        },
        {
            nombre: "Caipiroska",
            descripcion: "Consultar sabores disponibles.",
            precio: "$320"
        },
        {
            nombre: "Cerveza",
            descripcion: "Opciones según disponibilidad.",
            precio: "$250"
        }
    ],
    postres: [
        {
            nombre: "Postre del día",
            descripcion: "Consultar disponibilidad en el local.",
            precio: "$250"
        },
        {
            nombre: "Helado",
            descripcion: "Sabores según stock.",
            precio: "$220"
        },
        {
            nombre: "Flan casero",
            descripcion: "Con dulce de leche o crema.",
            precio: "$240"
        }
    ]
};

function iniciarPagina() {
    configurarTabsCarta();
    cargarCarta("minutas");
    configurarFormularioSorteo();
    configurarFormularioReserva();
    configurarFormularioComentario();
    configurarSubidaFotos();
    cargarComentarios();
}

function configurarTabsCarta() {
    const botones = document.querySelectorAll(".tabs-carta button");

    botones.forEach(function (boton) {
        boton.addEventListener("click", function () {
            botones.forEach(function (b) {
                b.classList.remove("tab-activa");
            });

            boton.classList.add("tab-activa");
            cargarCarta(boton.dataset.categoria);
        });
    });
}

function cargarCarta(categoria) {
    const contenedor = document.querySelector("#listaCarta");
    const productos = carta[categoria];

    contenedor.innerHTML = "";

    productos.forEach(function (producto) {
        contenedor.innerHTML += `
            <article class="item-carta">
                <div>
                    <h3>${producto.nombre}</h3>
                    <p>${producto.descripcion}</p>
                </div>
                <strong>${producto.precio}</strong>
            </article>
        `;
    });
}

function configurarFormularioSorteo() {
    const formulario = document.querySelector("#formSorteo");
    const mensaje = document.querySelector("#mensajeSorteo");

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nombre = document.querySelector("#nombreSorteo").value.trim();
        const telefono = document.querySelector("#telefonoSorteo").value.trim();

        if (nombre === "" || telefono === "") {
            mensaje.textContent = "Completá nombre y teléfono para participar.";
            return;
        }

        mensaje.textContent = "Listo. Tu participación quedó registrada en esta demo.";
        formulario.reset();
    });
}

function configurarFormularioReserva() {
    const formulario = document.querySelector("#formReserva");
    const mensaje = document.querySelector("#mensajeReserva");

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nombre = document.querySelector("#nombreReserva").value.trim();
        const telefono = document.querySelector("#telefonoReserva").value.trim();
        const fecha = document.querySelector("#fechaReserva").value;
        const hora = document.querySelector("#horaReserva").value;
        const personas = document.querySelector("#personasReserva").value;
        const zona = document.querySelector("#zonaReserva").value;

        if (nombre === "" || telefono === "" || fecha === "" || hora === "" || personas === "" || zona === "") {
            mensaje.textContent = "Completá todos los datos para confirmar la reserva.";
            return;
        }

        mensaje.textContent = "Reserva registrada en esta demo. Para confirmar realmente, usar WhatsApp.";
        formulario.reset();
    });
}

function configurarFormularioComentario() {
    const formulario = document.querySelector("#formComentario");

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nombre = document.querySelector("#nombreComentario").value.trim();
        const email = document.querySelector("#emailComentario").value.trim();
        const comentario = document.querySelector("#textoComentario").value.trim();

        if (nombre === "" || email === "" || comentario === "") {
            alert("Completá todos los campos para enviar tu comentario.");
            return;
        }

        const nuevoComentario = {
            nombre: nombre,
            email: email,
            comentario: comentario,
            fecha: new Date().toLocaleDateString("es-UY")
        };

        const comentarios = obtenerComentarios();
        comentarios.push(nuevoComentario);

        localStorage.setItem("comentariosLosJuanes", JSON.stringify(comentarios));

        formulario.reset();
        cargarComentarios();
    });
}

function obtenerComentarios() {
    const datos = localStorage.getItem("comentariosLosJuanes");

    if (datos === null) {
        return [];
    }

    return JSON.parse(datos);
}

function cargarComentarios() {
    const contenedor = document.querySelector("#listaComentarios");
    const comentarios = obtenerComentarios();

    contenedor.innerHTML = "";

    if (comentarios.length === 0) {
        contenedor.innerHTML = `
            <article class="comentario-card">
                <strong>Los Juanes</strong>
                <small>Comentario demo</small>
                <p>Este espacio mostrará las opiniones que dejen los clientes.</p>
            </article>
        `;
        return;
    }

    for (let i = comentarios.length - 1; i >= 0; i--) {
        const comentario = comentarios[i];

        contenedor.innerHTML += `
            <article class="comentario-card">
                <strong>${comentario.nombre}</strong>
                <small>${comentario.fecha}</small>
                <p>${comentario.comentario}</p>
            </article>
        `;
    }
}

function configurarSubidaFotos() {
    const input = document.querySelector("#inputFoto");
    const galeria = document.querySelector("#galeriaFotos");

    input.addEventListener("change", function () {
        const archivo = input.files[0];

        if (!archivo) {
            return;
        }

        const lector = new FileReader();

        lector.onload = function (evento) {
            const imagen = document.createElement("img");
            imagen.src = evento.target.result;
            imagen.alt = "Foto subida para la galería de Los Juanes";

            galeria.prepend(imagen);
        };

        lector.readAsDataURL(archivo);
    });
}