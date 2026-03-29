// Definição da Classe Parquimetro (Lógica POO)
class Parquimetro {
    constructor() {
        // Tabela de preços decrescente para facilitar a busca do maior tempo possível
        this.tabelaPrecos = [
            { valorMinimo: 3.00, tempo: 120 }, // 120 minutos por R$ 3,00
            { valorMinimo: 1.75, tempo: 60 },  // 60 minutos por R$ 1,75
            { valorMinimo: 1.00, tempo: 30 }   // 30 minutos por R$ 1,00
        ];
    }

    calcularTempoETroco(valorPago) {
        // Regra de negócio: Valor menor que R$ 1,00
        if (valorPago < 1.00) {
            return { erro: "Valor insuficiente. O valor mínimo é R$ 1,00." };
        }

        // Encontra a primeira tarifa na tabela onde o valor pago é maior ou igual ao exigido
        const tarifaAplicada = this.tabelaPrecos.find(tarifa => valorPago >= tarifa.valorMinimo);

        // Calcula o troco
        const troco = valorPago - tarifaAplicada.valorMinimo;

        return {
            tempo: tarifaAplicada.tempo,
            troco: troco
        };
    }
}

// Instanciando o objeto a partir da classe
const sistemaEstacionamento = new Parquimetro();

// Interação com a Interface (DOM)
document.getElementById('btnCalcular').addEventListener('click', () => {
    const inputValor = document.getElementById('valor').value;
    const divResultado = document.getElementById('resultado');
    
    // Converte a string do input para um número decimal
    const valorInserido = parseFloat(inputValor);

    // Mostra a div de resultado
    divResultado.classList.remove('oculta');

    // Validação básica se o campo está vazio
    if (isNaN(valorInserido)) {
        divResultado.innerHTML = `<p class="erro">Por favor, insira um valor válido.</p>`;
        return;
    }

    // Chama o método do objeto para processar os dados
    const resultado = sistemaEstacionamento.calcularTempoETroco(valorInserido);

    // Exibe o retorno da lógica POO na tela
    if (resultado.erro) {
        divResultado.innerHTML = `<p class="erro">${resultado.erro}</p>`;
    } else {
        divResultado.innerHTML = `
            <p class="sucesso">Ticket emitido com sucesso!</p>
            <p><strong>Tempo liberado:</strong> ${resultado.tempo} minutos</p>
            <p><strong>Troco:</strong> R$ ${resultado.troco.toFixed(2).replace('.', ',')}</p>
        `;
    }
});