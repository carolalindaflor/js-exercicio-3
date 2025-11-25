// Função Construtora Pessoa
function Pessoa(nome, idade, corFavorita) {
  this.nome = nome;
  this.idade = idade;
  this.corFavorita = corFavorita;
}

// Array para guardar pessoas
let pessoas = [];

// Formulário
document.getElementById("formPessoa").addEventListener("submit", function(event) {
  event.preventDefault();

  let nome = document.getElementById("nome").value;
  let idade = Number(document.getElementById("idade").value);
  let cor = document.getElementById("cor").value;

  // Cria objeto e adiciona no array
  pessoas.push(new Pessoa(nome, idade, cor));

  // Atualiza tabela de dados
  atualizarTabela();

  // Limpa formulário
  this.reset();
});

// Atualiza tabela visual
function atualizarTabela() {
  let tbody = document.querySelector("#tabelaPessoas tbody");
  tbody.innerHTML = "";

  pessoas.forEach(p => {
    let linha = `
      <tr>
        <td>${p.nome}</td>
        <td>${p.idade}</td>
        <td>${p.corFavorita}</td>
      </tr>
    `;
    tbody.innerHTML += linha;
  });
}

// Comparação 1 – Descobrir pessoa mais velha
function comparaIdade() {
  if (pessoas.length === 0) return "";
  
  let maisVelho = pessoas[0];

  for (let p of pessoas) {
    if (p.idade > maisVelho.idade) {
      maisVelho = p;
    }
  }

  return `• ${maisVelho.nome} é a pessoa mais velha com ${maisVelho.idade} anos.\n`;
}

// Comparação 2 – Lista de cores
function listaCores() {
  if (pessoas.length === 0) return "";

  let texto = "• Cores favoritas:\n\n";

  pessoas.forEach(p => {
    texto += `${p.nome} gosta de ${p.corFavorita}.\n`;
  });

  return texto;
}

// Exibe comparações
function mostrarResultados() {
  let resultado = document.getElementById("resultado");

  let textoFinal = "";
  textoFinal += comparaIdade() + "\n";
  textoFinal += listaCores();

  resultado.innerText = textoFinal || "Nenhum registro cadastrado.";
}

// Limpar registros e tela
function limparTudo() {
  pessoas = [];
  atualizarTabela();
  document.getElementById("resultado").innerText = "";
}
