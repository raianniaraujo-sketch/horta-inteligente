// HISTÓRICO DAS LEITURAS
let historicoTemperatura = [];
let historicoUmidade = [];

// ATUALIZA OS DADOS
function atualizarDados() {

    const temperatura = Number(
        (20 + Math.random() * 10).toFixed(1)
    );

    const umidade = Number(
        (40 + Math.random() * 40).toFixed(1)
    );

    document.getElementById("temperatura").textContent =
        temperatura + "°C";

    document.getElementById("umidade").textContent =
        umidade + "%";

    // ALERTAS DA HORTA
    const alerta = document.getElementById("alerta-horta");
    const mensagem = document.getElementById("mensagem-alerta");

    if (umidade < 45) {
        alerta.classList.add("atencao");
        mensagem.textContent =
            "Atenção! Umidade baixa. Verifique a necessidade de irrigação.";
    }
    else if (umidade > 70) {
        alerta.classList.add("atencao");
        mensagem.textContent =
            "Atenção! Umidade elevada. Verifique as condições do solo.";
    }
    else {
        alerta.classList.remove("atencao");
        mensagem.textContent =
            "Tudo dentro da faixa definida! Sua horta está sendo monitorada.";
    }

    // ARMAZENA AS ÚLTIMAS 10 LEITURAS
    historicoTemperatura.push(temperatura);
    historicoUmidade.push(umidade);

    if (historicoTemperatura.length > 10) {
        historicoTemperatura.shift();
        historicoUmidade.shift();
    }

    desenharGrafico();

    console.log("Temperatura:", temperatura + "°C");
    console.log("Umidade:", umidade + "%");
}

// DESENHA O GRÁFICO
function desenharGrafico() {

    const canvas = document.getElementById("grafico-historico");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const largura = canvas.clientWidth;
    const altura = 280;
    const escala = window.devicePixelRatio || 1;

    canvas.width = largura * escala;
    canvas.height = altura * escala;

    ctx.setTransform(escala, 0, 0, escala, 0, 0);

    ctx.clearRect(0, 0, largura, altura);

    const esquerda = 45;
    const direita = largura - 45;
    const topo = 20;
    const base = 225;

    const alturaGrafico = base - topo;

    // LINHAS E ESCALAS
    ctx.font = "12px Arial";
    ctx.lineWidth = 1;

    for (let i = 0; i <= 4; i++) {

        const y = topo + (alturaGrafico / 4) * i;

        ctx.strokeStyle = "#e2ebe4";
        ctx.beginPath();
        ctx.moveTo(esquerda, y);
        ctx.lineTo(direita, y);
        ctx.stroke();

        ctx.fillStyle = "#718078";
        ctx.textAlign = "right";
        ctx.fillText((30 - i * 2.5).toFixed(1), esquerda - 8, y + 4);

        ctx.textAlign = "left";
        ctx.fillText(80 - i * 10, direita + 8, y + 4);
    }

    if (historicoTemperatura.length < 2) {
        ctx.fillStyle = "#89968e";
        ctx.textAlign = "center";
        ctx.fillText(
            "Aguardando novas leituras...",
            largura / 2,
            260
        );
        return;
    }

    // DESENHA AS LINHAS
    function desenharLinha(dados, cor, minimo, maximo) {

        ctx.beginPath();
        ctx.strokeStyle = cor;
        ctx.lineWidth = 3;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";

        dados.forEach((valor, i) => {

            const x = esquerda +
                (i / 9) * (direita - esquerda);

            const y = base -
                ((valor - minimo) / (maximo - minimo)) *
                alturaGrafico;

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();

        // MARCADORES
        dados.forEach((valor, i) => {

            const x = esquerda +
                (i / 9) * (direita - esquerda);

            const y = base -
                ((valor - minimo) / (maximo - minimo)) *
                alturaGrafico;

            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fillStyle = cor;
            ctx.fill();
        });
    }

    // TEMPERATURA: ESCALA DE 20 A 30
    desenharLinha(
        historicoTemperatura,
        "#e58a45",
        20,
        30
    );

    // UMIDADE: ESCALA DE 40 A 80
    desenharLinha(
        historicoUmidade,
        "#32966b",
        40,
        80
    );

    // IDENTIFICA AS LEITURAS
    ctx.fillStyle = "#718078";
    ctx.textAlign = "center";

    historicoTemperatura.forEach((valor, i) => {

        const x = esquerda +
            (i / 9) * (direita - esquerda);

        ctx.fillText(i + 1, x, 250);
    });
}

// INICIA O MONITORAMENTO
atualizarDados();

setInterval(atualizarDados, 5000);

// REDIMENSIONA O GRÁFICO
window.addEventListener("resize", desenharGrafico);