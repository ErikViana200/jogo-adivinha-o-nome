const nomes = [
  "GABRIEL", "ISABELA", "MATEUS", "JULIANA", "RAFAEL",
  "BEATRIZ", "LUCAS", "CAMILA", "FELIPE", "MARINA",
  "GUSTAVO", "LARISSA", "DANIEL", "VITORIA", "MIGUEL"
];

const alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const limiteTentativas = 6;

const elementoPalavra = document.querySelector("#word");
const elementoTeclado = document.querySelector("#keyboard");
const elementoTentativas = document.querySelector("#attempts");
const elementoTamanho = document.querySelector("#word-length");
const elementoMensagem = document.querySelector("#message");
const botaoNovoJogo = document.querySelector("#new-game");

let nomeSecreto = "";
let letrasCorretas = [];
let letrasErradas = [];
let tentativasRestantes = limiteTentativas;
let jogoFinalizado = false;

function iniciarJogo() {
  nomeSecreto = nomes[Math.floor(Math.random() * nomes.length)];
  letrasCorretas = [];
  letrasErradas = [];
  tentativasRestantes = limiteTentativas;
  jogoFinalizado = false;

  elementoTamanho.textContent = nomeSecreto.length;
  elementoTentativas.textContent = tentativasRestantes;
  elementoMensagem.textContent = "Escolha uma letra para começar!";
  elementoMensagem.className = "message";

  desenharPalavra();
  criarTeclado();
}

function desenharPalavra() {
  elementoPalavra.innerHTML = "";

  nomeSecreto.split("").forEach((letra) => {
    const espaco = document.createElement("span");
    espaco.classList.add("letter-slot");

    if (letrasCorretas.includes(letra) || jogoFinalizado) {
      espaco.textContent = letra;
      espaco.classList.add("revealed");

      if (jogoFinalizado && !letrasCorretas.includes(letra)) {
        espaco.classList.add("missed");
      }
    } else {
      espaco.textContent = "";
    }

    elementoPalavra.appendChild(espaco);
  });
}

function criarTeclado() {
  elementoTeclado.innerHTML = "";

  alfabeto.forEach((letra) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = letra;
    botao.classList.add("key");
    botao.setAttribute("aria-label", `Letra ${letra}`);

    if (letrasCorretas.includes(letra)) {
      botao.classList.add("correct");
      botao.disabled = true;
    } else if (letrasErradas.includes(letra)) {
      botao.classList.add("wrong");
      botao.disabled = true;
    } else {
      botao.addEventListener("click", () => verificarLetra(letra));
      botao.disabled = jogoFinalizado;
    }

    elementoTeclado.appendChild(botao);
  });
}

function verificarLetra(letra) {
  if (jogoFinalizado || letrasCorretas.includes(letra) || letrasErradas.includes(letra)) {
    return;
  }

  if (nomeSecreto.includes(letra)) {
    letrasCorretas.push(letra);
    mostrarMensagem("Boa! Você encontrou uma letra.", "success");
  } else {
    letrasErradas.push(letra);
    tentativasRestantes--;
    elementoTentativas.textContent = tentativasRestantes;
    mostrarMensagem("Essa letra não aparece no nome. Tente outra!", "error");
  }

  desenharPalavra();
  criarTeclado();
  verificarResultado();
}

function verificarResultado() {
  const venceu = nomeSecreto.split("").every((letra) => letrasCorretas.includes(letra));

  if (venceu) {
    jogoFinalizado = true;
    mostrarMensagem(`Parabéns! Você descobriu o nome ${nomeSecreto}!`, "success");
  } else if (tentativasRestantes === 0) {
    jogoFinalizado = true;
    desenharPalavra();
    mostrarMensagem(`Fim de jogo! O nome era ${nomeSecreto}. Tente novamente!`, "error");
  }

  if (jogoFinalizado) {
    criarTeclado();
  }
}

function mostrarMensagem(texto, tipo = "") {
  elementoMensagem.textContent = texto;
  elementoMensagem.className = `message ${tipo}`;
}

botaoNovoJogo.addEventListener("click", iniciarJogo);

document.addEventListener("keydown", (evento) => {
  const letra = evento.key.toUpperCase();

  if (/^[A-Z]$/.test(letra)) {
    verificarLetra(letra);
  }
});

iniciarJogo();
