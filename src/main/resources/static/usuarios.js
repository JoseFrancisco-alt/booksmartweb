const API = "http://localhost:8080/usuarios";

document
.getElementById("formUsuario")
?.addEventListener("submit", salvarUsuario);

async function salvarUsuario(e){

    e.preventDefault();

    const usuario = {

        nome:
        document.getElementById("nome").value,

        cpf:
        document.getElementById("cpf").value,

        telefone:
        document.getElementById("telefone").value

    };

    await fetch(API,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(usuario)
    });

    alert("Usuário cadastrado!");

    document
    .getElementById("formUsuario")
    .reset();

    listarUsuarios();
}

async function listarUsuarios(){

    const resposta =
    await fetch(API);

    const usuarios =
    await resposta.json();

    const tabela =
    document.getElementById("listaUsuarios");

    if(!tabela) return;

    tabela.innerHTML="";

    usuarios.forEach(u => {

        tabela.innerHTML += `
        <tr>
            <td>${u.id}</td>
            <td>${u.nome}</td>
            <td>${u.cpf}</td>
            <td>${u.telefone}</td>

            <td>
                <button onclick="excluirUsuario(${u.id})">
                    Excluir
                </button>
            </td>
        </tr>
        `;
    });
}

async function excluirUsuario(id){

    await fetch(
        `${API}/${id}`,
        {
            method:"DELETE"
        }
    );

    listarUsuarios();
}

listarUsuarios();