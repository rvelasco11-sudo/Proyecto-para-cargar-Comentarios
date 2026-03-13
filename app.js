let usuarios = [];
const btnCargar = document.getElementById("btnCargar");
const selectUsuario = document.getElementById("selectUsuario");
const contenedorPosts = document.getElementById("contenedorPosts");

btnCargar.addEventListener("click", () => {
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(respuesta => respuesta.json())
        .then(datos => {
            usuarios = datos;
            let opciones = '<option value="">-- Elige un usuario --</option>';
            usuarios.forEach(usuario => {
                opciones += `<option value="${usuario.id}">${usuario.name}</option>`;
            });
            selectUsuario.innerHTML = opciones;
            alert("Usuarios cargados correctamente");
        })
        .catch(error => console.error("Error al cargar usuarios:", error));
});

selectUsuario.addEventListener("change", (evento) => {
    const idUsuario = evento.target.value;

    if (idUsuario === "") {
        contenedorPosts.innerHTML = "";
        return;
    }

    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${idUsuario}`)
        .then(respuesta => respuesta.json())
        .then(posts => {
            let htmlPosts = "";
            
            posts.forEach(post => {
                htmlPosts += `
                    <div class="card mb-3 shadow-sm">
                        <div class="card-body">
                            <h5 class="card-title text-primary">${post.title}</h5>
                            <p class="card-text">${post.body}</p>
                            
                            <button class="btn btn-success btn-sm me-2" onclick="verComentarios(${post.id})">Ver Comentarios</button>
                            <button class="btn btn-secondary btn-sm" onclick="ocultarComentarios(${post.id})">Ocultar Comentarios</button>
                            
                            <div id="caja-comentarios-${post.id}" class="mt-3 p-3 bg-light border rounded" style="display: none;">
                                </div>
                        </div>
                    </div>
                `;
            });

            contenedorPosts.innerHTML = htmlPosts;
        });
});

const funcionVerComentarios = (idPost) => {
    const caja = document.getElementById(`caja-comentarios-${idPost}`);
    
    caja.style.display = "block";

    if (caja.innerHTML.trim() === "") {
        caja.innerHTML = "<p class='text-muted'>Cargando comentarios...</p>";
        
        fetch(`https://jsonplaceholder.typicode.com/comments?postId=${idPost}`)
            .then(respuesta => respuesta.json())
            .then(comentarios => {
                let htmlComentarios = "<h6>Comentarios:</h6><ul class='list-group list-group-flush'>";
                comentarios.forEach(comentario => {
                    htmlComentarios += `
                        <li class="list-group-item bg-transparent">
                            <strong>${comentario.email}</strong>: <br>
                            <small>${comentario.body}</small>
                        </li>
                    `;
                });
                htmlComentarios += "</ul>";
                caja.innerHTML = htmlComentarios;
            });
    }
};

const funcionOcultarComentarios = (idPost) => {
    const caja = document.getElementById(`caja-comentarios-${idPost}`);
    caja.style.display = "none";
};

window.verComentarios = funcionVerComentarios;
window.ocultarComentarios = funcionOcultarComentarios;