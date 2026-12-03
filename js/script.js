
/* =====================================
   CONFIGURACION DE LA API
===================================== */

const API_BASE = "https://portfolio-api-three-black.vercel.app/api/v1";

const ITSON_ID = "216578";


/* =====================================
   GRAFICA DE TECNOLOGIAS
===================================== */

const tecnologias = document.querySelectorAll(".tecnologia");

tecnologias.forEach(function(tecnologia) {

    // Generar numero aleatorio entre 10 y 95
    const nivel = Math.floor(Math.random() * 86) + 10;

    // Seleccionar elementos
    const porcentaje = tecnologia.querySelector(".nivel");
    const barra = tecnologia.querySelector(".progreso");

    // Mostrar porcentaje
    porcentaje.textContent = nivel;

    // Cambiar altura de la barra
    barra.style.height = nivel + "%";

    // Posicionar porcentaje arriba de la barra
    porcentaje.style.bottom = (30 + (nivel * 1.9) + 3) + "px";

});


/* =====================================
   OBTENER PROYECTOS PUBLICOS
===================================== */

async function getPublicProjects(itsonId) {

    const url = `${API_BASE}/publicProjects/${itsonId}`;

    console.log("Consultando API:", url);

    const res = await fetch(url);

    console.log("Estado HTTP:", res.status);

    // Obtener respuesta del servidor
    const texto = await res.text();

    let datos;

    try {
        datos = JSON.parse(texto);
    } catch (error) {
        datos = texto;
    }

    // Comprobar errores
    if (!res.ok) {

        const mensaje = typeof datos === "object"
            ? datos.message || JSON.stringify(datos)
            : datos;

        throw new Error(
            `Error HTTP ${res.status}: ${mensaje}`
        );

    }

    console.log("Proyectos recibidos:", datos);

    return datos;

}


/* =====================================
   MOSTRAR PROYECTOS
===================================== */

async function mostrarProyectos() {

    const contenedor = document.getElementById("lista-proyectos");

    try {

        // Consultar proyectos
        const proyectos = await getPublicProjects(ITSON_ID);

        // Limpiar contenedor
        contenedor.innerHTML = "";

        // Comprobar respuesta
        if (!Array.isArray(proyectos)) {
            throw new Error("La API no devolvió una lista de proyectos.");
        }

        // Comprobar si existen proyectos
        if (proyectos.length === 0) {

            const mensaje = document.createElement("p");

            mensaje.classList.add("mensaje-api");
            mensaje.textContent = "No hay misiones públicas registradas.";

            contenedor.appendChild(mensaje);

            return;

        }

        // Recorrer proyectos
        proyectos.forEach(function(proyecto) {

            // Crear tarjeta
            const tarjeta = document.createElement("div");

            tarjeta.classList.add("proyecto");


            // TITULO

            const titulo = document.createElement("h3");

            titulo.textContent = proyecto.title || "Proyecto sin título";

            tarjeta.appendChild(titulo);


            // DESCRIPCION

            const descripcion = document.createElement("p");

            descripcion.textContent =
                proyecto.description || "Sin descripción disponible.";

            tarjeta.appendChild(descripcion);


            // TECNOLOGIAS

            const tecnologiasProyecto = document.createElement("p");

            const listaTecnologias = Array.isArray(proyecto.technologies)
                ? proyecto.technologies.join(", ")
                : "No especificadas";

            tecnologiasProyecto.textContent =
                "Tecnologías: " + listaTecnologias;

            tarjeta.appendChild(tecnologiasProyecto);


            // IMAGENES

            if (Array.isArray(proyecto.images)) {

                proyecto.images.forEach(function(imagen) {

                    if (typeof imagen === "string" && imagen.trim() !== "") {

                        const img = document.createElement("img");

                        img.src = imagen;
                        img.alt = proyecto.title || "Imagen del proyecto";
                        img.loading = "lazy";

                        tarjeta.appendChild(img);

                    }

                });

            }


            // REPOSITORIO

            if (proyecto.repository) {

                const enlace = document.createElement("a");

                enlace.textContent = "Ver repositorio";

                enlace.href = proyecto.repository;

                enlace.target = "_blank";

                enlace.rel = "noopener noreferrer";

                tarjeta.appendChild(enlace);

            }


            // AGREGAR TARJETA

            contenedor.appendChild(tarjeta);

        });

    } catch (error) {

        console.error("Error al cargar proyectos:", error);

        contenedor.innerHTML = "";

        const mensaje = document.createElement("p");

        mensaje.classList.add("mensaje-api");

        mensaje.textContent = error.message;

        contenedor.appendChild(mensaje);

    }

}


/* =====================================
   INICIAR PORTAFOLIO
===================================== */

mostrarProyectos();
