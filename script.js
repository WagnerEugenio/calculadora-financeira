// Recupera o histórico salvo no navegador
let historico = JSON.parse(
    localStorage.getItem("historicoFinanceiro") || "[]"
);

// Formata valores em reais
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Realiza o cálculo
function calcular() {
    const campoGanhos = document.getElementById("ganhos");
    const campoGastos = document.getElementById("gastos");
    const resultado = document.getElementById("resultado");

    if (campoGanhos.value === "" || campoGastos.value === "") {
        resultado.textContent = "Preencha os dois campos!";
        resultado.style.color = "#dc2626";
        return;
    }

    const ganhos = Number(campoGanhos.value);
    const gastos = Number(campoGastos.value);

    if (!Number.isFinite(ganhos) || !Number.isFinite(gastos) ||
        ganhos < 0 || gastos < 0) {
        resultado.textContent = "Digite valores válidos!";
        resultado.style.color = "#dc2626";
        return;
    }

    const saldo = ganhos - gastos;

    resultado.textContent = "Saldo: " + formatarMoeda(saldo);
    resultado.style.color = saldo >= 0 ? "#16a34a" : "#dc2626";

    // Adiciona o cálculo ao histórico
    const novoCalculo = {
        ganhos: ganhos,
        gastos: gastos,
        saldo: saldo,
        data: new Date().toLocaleString("pt-BR")
    };

    historico.unshift(novoCalculo);

    // Mantém os últimos 50 cálculos
    historico = historico.slice(0, 50);

    salvarHistorico();
    mostrarHistorico();
    atualizarGrafico();
}

// Atualiza os indicadores financeiros
function atualizarIndicadores() {
    const totalGanhos = historico.reduce(
        (total, item) => total + item.ganhos, 0
    );

    const totalGastos = historico.reduce(
        (total, item) => total + item.gastos, 0
    );

    const saldoFinal = totalGanhos - totalGastos;

    document.getElementById("totalGanhos").textContent =
        formatarMoeda(totalGanhos);

    document.getElementById("totalGastos").textContent =
        formatarMoeda(totalGastos);

    const saldoElemento = document.getElementById("saldoFinal");

    saldoElemento.textContent = formatarMoeda(saldoFinal);
    saldoElemento.style.color =
        saldoFinal >= 0 ? "#0284c7" : "#dc2626";
}

// Cria e atualiza o gráfico financeiro
let graficoFinanceiro = null;

function atualizarGrafico() {
    const canvas = document.getElementById("graficoFinanceiro");

    if (!canvas || typeof Chart === "undefined") {
        return;
    }

    const ganhos = historico.reduce(
        (total, item) => total + item.ganhos, 0
    );

    const gastos = historico.reduce(
        (total, item) => total + item.gastos, 0
    );

    if (graficoFinanceiro) {
        graficoFinanceiro.destroy();
    }

    graficoFinanceiro = new Chart(canvas, {
        type: "bar",
        data: {
            labels: ["Ganhos", "Gastos"],
            datasets: [{
                label: "Valores em reais",
                data: [ganhos, gastos],
                backgroundColor: ["#16a34a", "#dc2626"],
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(valor) {
                            return valor.toLocaleString("pt-BR", {
                                style: "currency",
                                currency: "BRL"
                            });
                        }
                    }
                }
            }
        }
    });
}

// Salva no navegador
function salvarHistorico() {
    localStorage.setItem(
        "historicoFinanceiro",
        JSON.stringify(historico)
    );
}

// Exibe o histórico na tela
function mostrarHistorico() {
    const lista = document.getElementById("listaHistorico");

    if (historico.length === 0) {
        lista.innerHTML = "<p>Nenhum cálculo realizado ainda.</p>";
        atualizarGrafico();
        atualizarIndicadores();
        return;
    }

    lista.innerHTML = historico.map(item => `
        <div class="item-historico">
            <p><strong>Data:</strong> ${item.data}</p>
            <p>Ganhos: ${formatarMoeda(item.ganhos)}</p>
            <p>Gastos: ${formatarMoeda(item.gastos)}</p>
            <p class="${item.saldo >= 0 ? "saldo-positivo" : "saldo-negativo"}">
                Saldo: ${formatarMoeda(item.saldo)}
            </p>
        </div>
    `).join("");
    atualizarGrafico();
    atualizarIndicadores();
}

// Limpa o histórico
document.getElementById("limparHistorico").addEventListener("click", function() {
    if (confirm("Deseja realmente apagar todo o histórico?")) {
        historico = [];
        salvarHistorico();
        mostrarHistorico();
    }
});

// Carrega o histórico ao abrir a página
mostrarHistorico();
atualizarGrafico();
