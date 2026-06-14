const API = "http://localhost:8080/emprestimos";

document
.getElementById("formEmprestimo")
?.addEventListener("submit", salvarEmprestimo);

async function salvarEmprestimo(e){

    e.preventDefault();

    const emprestimo = {

        usuario:
        document.getElementById("usuario").value,

        livro:
        document.getElementById("livro").value,

        dataEmprestimo:
        document.getElementById("dataEmprestimo").value
    };

    await fetch(API,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(emprestimo)
    });

    alert("Empréstimo registrado!");

    document
    .getElementById("formEmprestimo")
    .reset();

    listarEmprestimos();
}

async function listarEmprestimos(){

    const resposta =
    await fetch(API);

    const emprestimos =
    await resposta.json();

    const tabela =
    document.getElementById("listaEmprestimos");

    if(!tabela) return;

    tabela.innerHTML="";

    emprestimos.forEach(e => {

        tabela.innerHTML += `
        <tr>

            <td>${e.id}</td>
            <td>${e.usuario}</td>
            <td>${e.livro}</td>
            <td>${e.dataEmprestimo}</td>

            <td>
                <button onclick="excluirEmprestimo(${e.id})">
                    Excluir
                </button>
            </td>

        </tr>
        `;
    });
}

async function excluirEmprestimo(id){

    await fetch(
        `${API}/${id}`,
        {
            method:"DELETE"
        }
    );

    listarEmprestimos();
}

listarEmprestimos();