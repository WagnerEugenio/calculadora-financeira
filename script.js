function calcular() {
    const ganhos = Number(document.getElementById("ganhos").value);
    const gastos = Number(document.getElementById("gastos").value);

    const resultado = document.getElementById("resultado");

    if (
        document.getElementById("ganhos").value === "" ||
        document.getElementById("gastos").value === ""
    ) {
        resultado.textContent = "Preencha os dois campos!";
        resultado.style.color = "#dc2626";
        return;
    }

    const saldo = ganhos - gastos;

    resultado.textContent = "Saldo: " + saldo.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    resultado.style.color = saldo >= 0 ? "#16a34a" : "#dc2626";
}
