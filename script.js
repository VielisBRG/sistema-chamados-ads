let chamados = JSON.parse(localStorage.getItem("chamados")) || [];

function salvarDados() {
  localStorage.setItem("chamados", JSON.stringify(chamados));
}

function abrirChamado() {
  const titulo = document.getElementById("titulo").value;
  const tipo = document.getElementById("tipo").value;
  const prioridade = document.getElementById("prioridade").value;
  const descricao = document.getElementById("descricao").value;

  if (titulo === "" || tipo === "" || prioridade === "" || descricao === "") {
    alert("Preencha todos os campos!");
    return;
  }

  const chamado = {
    titulo,
    tipo,
    prioridade,
    descricao,
    status: "Aberto"
  };

  chamados.push(chamado);
  salvarDados();
  atualizarListas();

  document.getElementById("titulo").value = "";
  document.getElementById("tipo").value = "";
  document.getElementById("prioridade").value = "";
  document.getElementById("descricao").value = "";
}

function resolverChamado(index) {
  chamados[index].status = "Resolvido";
  salvarDados();
  atualizarListas();
}

function atualizarListas() {
  const listaAbertos = document.getElementById("listaAbertos");
  const listaResolvidos = document.getElementById("listaResolvidos");

  listaAbertos.innerHTML = "";
  listaResolvidos.innerHTML = "";

  chamados.forEach((chamado, index) => {
    const item = document.createElement("li");

    let classePrioridade = "";
    if (chamado.prioridade === "Alta") classePrioridade = "alta";
    if (chamado.prioridade === "Média") classePrioridade = "media";
    if (chamado.prioridade === "Baixa") classePrioridade = "baixa";

    item.className = `chamado ${classePrioridade} ${chamado.status === "Resolvido" ? "resolvido" : ""}`;

    item.innerHTML = `
      <strong>${chamado.titulo}</strong><br>
      Tipo: ${chamado.tipo}<br>
      Prioridade: ${chamado.prioridade}<br>
      Status: ${chamado.status}<br>
      ${chamado.status === "Aberto" 
        ? `<button class="resolver" onclick="resolverChamado(${index})">Resolver</button>` 
        : ""}
    `;

    if (chamado.status === "Aberto") {
      listaAbertos.appendChild(item);
    } else {
      listaResolvidos.appendChild(item);
    }
  });
}

atualizarListas();




