const perguntas = [
  {
    pergunta: "Quanto é 2 + 2?",
    respostas: ["3", "4", "5"],
    correta: 1
  },
  {
    pergunta: "Qual é a cor do céu?",
    respostas: ["Azul", "Verde", "Vermelho"],
    correta: 0
  },
  {
    pergunta: "Quanto é 5 - 2?",
    respostas: ["2", "3", "4"],
    correta: 1
  }
];

let indice = 0;
let pontos = 0;

function carregarPergunta() {
  document.getElementById("pergunta").innerText = perguntas[indice].pergunta;

  perguntas[indice].respostas.forEach((resp, i) => {
    document.getElementById("btn" + i).innerText = resp;
  });

  document.getElementById("resultado").innerText = "";
}

function responder(resposta) {
  if (resposta === perguntas[indice].correta) {
    document.getElementById("resultado").innerText = "🎉 Acertou!";
    document.getElementById("resultado").style.color = "green";
    pontos++;
  } else {
    document.getElementById("resultado").innerText = "❌ Errou!";
    document.getElementById("resultado").style.color = "red";
  }

  document.getElementById("pontuacao").innerText = "Pontuação: " + pontos;
}

function proximaPergunta() {
  indice++;

  if (indice < perguntas.length) {
    carregarPergunta();
  } else {
    document.getElementById("pergunta").innerText = "🎉 Fim do Quiz!";
  }
}

carregarPergunta();