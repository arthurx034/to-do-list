let tarefas = [];

function adicionarTarefa() {
    const titulo = document.getElementById("titulo").value;
    const descricao = document.getElementById("descricao").value;

    if (titulo === "" || descricao === "") {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    if (tarefas.some(tarefa => tarefa.titulo === titulo)) {
        alert("Já existe uma tarefa com esse título.");
        return;
    }

    if (tarefas.some(tarefa => tarefa.descricao === descricao)) {
        alert("Já existe uma tarefa com essa descrição.");
        return;
    }

    let tarefa = {
        titulo: titulo,
        descricao: descricao,
        status: "Pendente"
    };

    tarefas.push(tarefa);
    mostrarTarefas();
}

function editar(i) {
    const titulo = prompt("Editar título:", tarefas[i].titulo);
    const descricao = prompt("Editar descrição:", tarefas[i].descricao);

    if (titulo === null || descricao === null) {
        return; // Usuário cancelou a edição
    }

    if (titulo === "" || descricao === "") {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    if (tarefas.some((tarefa, index) => (tarefa.titulo === titulo || tarefa.descricao === descricao) && index !== i)) {
        alert("Já existe uma tarefa com esse título ou descrição.");
        return;
    }

    tarefas[i].titulo = titulo;
    tarefas[i].descricao = descricao;
    mostrarTarefas();
}

function mostrarTarefas() {
    let listaTarefas = document.getElementById("listaTarefas");
    listaTarefas.innerHTML = "";

    for (let i = 0; i < tarefas.length; i++) {
        let corStatus = tarefas[i].status === "Pendente" ? "orange" : "green";
        let fontStatus = tarefas[i].status === font

        let item = document.createElement("li");
        item.innerHTML = `${tarefas[i].titulo} - ${tarefas[i].descricao} 
            [<span style="color:${corStatus}; font-weight:bold;">${tarefas[i].status}</span>]` +
            `<button class="btnScript" onclick="concluir(${i})">Concluir</button>` +
            `<button class="btnScript" onclick="tarefas.splice(${i}, 1); mostrarTarefas();">Excluir</button>` +
            `<button class="btnScript" onclick="editar(${i})">Editar</button>`;

        listaTarefas.appendChild(item);

        if (tarefas[i].status === "Concluída") {
            item.style.textDecoration = "line-through";
            item.style.color = "gray";
            item.querySelector("button").remove();
        }
    }

    if (tarefas.length >= 1) {
        let limpar = document.createElement("button");
        limpar.innerHTML = "Limpar Tarefas";
        limpar.onclick = function () {
            tarefas = [];
            mostrarTarefas();
        };
        limpar.style.marginTop = "2em";
        limpar.style.backgroundColor = "red";
        limpar.style.color = "white";
        limpar.style.cursor = "pointer"
        listaTarefas.appendChild(limpar);
    }
}

function concluir(i) {
    tarefas[i].status = "Concluída";
    mostrarTarefas();
}