const API = "http://localhost:8080/livros";

document
.getElementById("formLivro")
?.addEventListener("submit", salvarLivro);

async function salvarLivro(e){

    e.preventDefault();

    const livro = {

        titulo:
        document.getElementById("titulo").value,

        autor:
        document.getElementById("autor").value,

        ano:
        parseInt(
            document.getElementById("ano").value
        ),

        quantidade:
        parseInt(
            document.getElementById("quantidade").value
        )
    };

    await fetch(API,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(livro)
    });

    alert("Livro cadastrado!");

    document
    .getElementById("formLivro")
    .reset();

    listarLivros();
}

async function listarLivros(){

    const resposta =
    await fetch(API);

    const livros =
    await resposta.json();

    const tabela =
    document.getElementById("listaLivros");

    if(!tabela) return;

    tabela.innerHTML="";

    livros.forEach(livro => {

        tabela.innerHTML += `
        <tr>

            <td>${livro.id}</td>
            <td>${livro.titulo}</td>
            <td>${livro.autor}</td>
            <td>${livro.ano}</td>
            <td>${livro.quantidade}</td>

            <td>
                <button onclick="excluirLivro(${livro.id})">
                    Excluir
                </button>
            </td>

        </tr>
        `;
    });
}

async function excluirLivro(id){

    await fetch(
        `${API}/${id}`,
        {
            method:"DELETE"
        }
    );

    listarLivros();
}

listarLivros();