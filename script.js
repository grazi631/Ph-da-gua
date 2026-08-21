const perguntas = [

    {
        pergunta: "1. Na escala de pH, uma solução com pH 7 é considerada:",
        alternativas: [
            "Ácida",
            "Neutra",
            "Básica",
            "Muito ácida"
        ],
        correta: 1,
        explicacao: "O pH 7 representa uma solução neutra."
    },

    {
        pergunta: "2. Uma água apresenta pH 4. Como ela é classificada?",
        alternativas: [
            "Ácida",
            "Neutra",
            "Básica",
            "Alcalina"
        ],
        correta: 0,
        explicacao: "Valores de pH menores que 7 indicam substâncias ácidas."
    },

    {
        pergunta: "3. Uma amostra de água apresenta pH 9. Em relação ao pH 7, qual é a diferença?",
        alternativas: [
            "1 unidade",
            "2 unidades",
            "3 unidades",
            "16 unidades"
        ],
        correta: 1,
        explicacao: "A diferença é calculada por 9 - 7 = 2 unidades de pH."
    },

    {
        pergunta: "4. Qual situação pode representar um problema para organismos aquáticos?",
        alternativas: [
            "Alteração significativa do pH da água",
            "Água com temperatura adequada",
            "Presença de oxigênio dissolvido",
            "Água em condições naturais"
        ],
        correta: 0,
        explicacao: "Alterações significativas no pH podem prejudicar organismos aquáticos."
    },

    {
        pergunta: "5. Qual valor representa uma água mais básica?",
        alternativas: [
            "pH 3",
            "pH 5",
            "pH 7",
            "pH 10"
        ],
        correta: 3,
        explicacao: "Quanto maior o valor acima de 7, mais básica é a solução."
    },

    {
        pergunta: "6. Se uma amostra apresenta pH 6 e outra apresenta pH 8, qual delas está na região ácida da escala?",
        alternativas: [
            "A amostra de pH 6",
            "A amostra de pH 8",
            "As duas",
            "Nenhuma"
        ],
        correta: 0,
        explicacao: "O pH 6 está abaixo de 7 e, portanto, está na região ácida."
    },

    {
        pergunta: "7. Qual instrumento pode ser utilizado para medir o pH de uma amostra de água com maior precisão?",
        alternativas: [
            "Régua",
            "Termômetro",
            "pHmetro",
            "Balança"
        ],
        correta: 2,
        explicacao: "O pHmetro é um instrumento utilizado para medir o pH."
    },

    {
        pergunta: "8. Uma água apresenta pH 5. Qual afirmação está correta?",
        alternativas: [
            "É neutra porque está próxima de 7.",
            "É ácida porque seu pH é menor que 7.",
            "É básica porque seu pH é menor que 7.",
            "É sempre própria para consumo."
        ],
        correta: 1,
        explicacao: "Na escala de pH, valores menores que 7 são classificados como ácidos."
    },

    {
        pergunta: "9. Considere três amostras: A = pH 3, B = pH 7 e C = pH 10. Qual apresenta maior basicidade?",
        alternativas: [
            "Amostra A",
            "Amostra B",
            "Amostra C",
            "Todas apresentam a mesma basicidade"
        ],
        correta: 2,
        explicacao: "Entre os valores apresentados, o pH 10 é o maior e está na região básica."
    },

    {
        pergunta: "10. Por que o monitoramento do pH da água é importante para os seres vivos?",
        alternativas: [
            "Porque o pH pode influenciar as condições do ambiente aquático.",
            "Porque o pH determina sozinho todos os nutrientes da água.",
            "Porque qualquer valor de pH torna a água automaticamente potável.",
            "Porque o pH substitui todas as outras análises da água."
        ],
        correta: 0,
        explicacao: "O pH é um dos fatores que ajudam a avaliar as condições químicas do ambiente aquático."
    }

];

let perguntaAtual = 0;
let pontos = 0;
let respondeu = false;

const pergunta = document.getElementById("pergunta");
const alternativas = document.getElementById("alternativas");
const feedback = document.getElementById("feedback");
const proxima = document.getElementById("proxima");
const numero = document.getElementById("numero");
const pontuacao = document.getElementById("pontuacao");
const progresso = document.getElementById("progresso");

function carregarPergunta() {

    respondeu = false;

    const atual = perguntas[perguntaAtual];

    pergunta.textContent = atual.pergunta;

    numero.textContent =
        `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`;

    pontuacao.textContent =
        `Pontuação: ${pontos}`;

    progresso.style.width =
        `${((perguntaAtual + 1) / perguntas.length) * 100}%`;

    alternativas.innerHTML = "";

    feedback.textContent = "";

    proxima.style.display = "none";

    atual.alternativas.forEach((texto, indice) => {

        const botao = document.createElement("button");

        botao.textContent = texto;

        botao.classList.add("alternativa");

        botao.onclick = () => verificarResposta(indice);

        alternativas.appendChild(botao);

    });
}

function verificarResposta(indice) {

    if (respondeu) {
        return;
    }

    respondeu = true;

    const atual = perguntas[perguntaAtual];

    const botoes =
        document.querySelectorAll(".alternativa");

    botoes.forEach(botao => {
        botao.disabled = true;
    });

    if (indice === atual.correta) {

        pontos++;

        botoes[indice].classList.add("correta");

        feedback.textContent =
            "✓ Correto! " + atual.explicacao;

    } else {

        botoes[indice].classList.add("errada");

        botoes[atual.correta].classList.add("correta");

        feedback.textContent =
            "✗ Não é essa. " + atual.explicacao;
    }

    pontuacao.textContent =
        `Pontuação: ${pontos}`;

    proxima.style.display = "block";
}

function proximaPergunta() {

    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {

        carregarPergunta();

    } else {

        mostrarResultado();

    }
}

function mostrarResultado() {

    document.getElementById("quiz").classList.add("escondido");

    document.getElementById("resultado").classList.remove("escondido");

    let mensagem;

    if (pontos >= 9) {

        mensagem =
            "Excelente! Você domina muito bem o tema do pH da água.";

    } else if (pontos >= 7) {

        mensagem =
            "Muito bom! Você apresentou um bom conhecimento sobre o pH da água.";

    } else if (pontos >= 5) {

        mensagem =
            "Bom trabalho! Continue estudando para aprofundar seus conhecimentos.";

    } else {

        mensagem =
            "Continue estudando! Revise a escala de pH e tente novamente.";

    }

    document.getElementById("resultadoTexto").innerHTML =
        `Você acertou <strong>${pontos}</strong> de <strong>${perguntas.length}</strong> perguntas.<br><br>${mensagem}`;
}

function reiniciarQuiz() {

    perguntaAtual = 0;

    pontos = 0;

    document.getElementById("resultado")
        .classList.add("escondido");

    document.getElementById("quiz")
        .classList.remove("escondido");

    carregarPergunta();
}

carregarPergunta();