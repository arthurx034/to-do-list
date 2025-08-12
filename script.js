let tarefas = [];

function adicionarTarefa() {
    const titulo = document.getElementById("titulo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();

    if (titulo === "" || descricao === "") {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    if (tarefas.some(t => t.titulo === titulo)) {
        alert("Já existe uma tarefa com esse título.");
        return;
    }

    if (tarefas.some(t => t.descricao === descricao)) {
        alert("Já existe uma tarefa com essa descrição.");
        return;
    }

    tarefas.push({ titulo, descricao, status: "Pendente" });

    document.getElementById("titulo").value = "";
    document.getElementById("descricao").value = "";

    mostrarTarefas();
}

function editar(i) {
    const titulo = prompt("Editar título:", tarefas[i].titulo);
    const descricao = prompt("Editar descrição:", tarefas[i].descricao);

    if (titulo === null || descricao === null) return;

    if (titulo.trim() === "" || descricao.trim() === "") {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    if (tarefas.some((t, index) =>
        (t.titulo === titulo || t.descricao === descricao) && index !== i)) {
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

    let filtroValor = document.getElementById("filtroStatus").value;
    let tarefasFiltradas = tarefas.filter(t =>
        filtroValor === "Todos" || t.status === filtroValor
    );

    tarefasFiltradas.forEach((tarefa) => {
        let corStatus = tarefa.status === "Pendente" ? "orange" : "green";
        let i = tarefas.indexOf(tarefa);

        let item = document.createElement("li");
        item.innerHTML = `
            ${tarefa.titulo} - ${tarefa.descricao} 
            [<span style="color:${corStatus}; font-weight:bold;">${tarefa.status}</span>]
            <button class="btnScript" onclick="concluir(${i})">Concluir</button>
            <button class="btnScript" onclick="tarefas.splice(${i}, 1); mostrarTarefas();">Excluir</button>
            <button class="btnScript" onclick="editar(${i})">Editar</button>
        `;

        if (tarefa.status === "Concluída") {
            item.style.textDecoration = "line-through";
            item.style.color = "gray";
            item.querySelector("button").remove();
        }

        listaTarefas.appendChild(item);
    });

    if (tarefasFiltradas.length > 0) {  // <-- aqui usa tarefasFiltradas.length
        const limpar = document.createElement("button");
        limpar.innerHTML = "Limpar Todas";
        limpar.onclick = function () {
            tarefas = [];
            mostrarTarefas();
        };
        limpar.style.marginTop = "1em";
        limpar.style.backgroundColor = "red";
        limpar.style.color = "white";
        limpar.style.cursor = "pointer";
        listaTarefas.appendChild(limpar);
    }
}

function concluir(i) {
    tarefas[i].status = "Concluída";
    mostrarTarefas();
}