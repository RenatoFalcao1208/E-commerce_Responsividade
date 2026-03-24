// Função para converter os valores
async function converterDolar() {
    try {
        // Buscar a cotação atual do dólar
        const resposta = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL");
        const economia = await resposta.json();
        const dolar = parseFloat(economia.USDBRL.bid);
        
        console.log("Cotação do dólar:", dolar);

        // Converter os 9 produtos (1 a 9)
        for (let i = 1; i <= 9; i++) {
            const valorDolarElement = document.getElementById(`valorDolar${i}`);
            const valorRealElement = document.getElementById(`valorReal${i}`);
            
            if (valorDolarElement && valorRealElement) {
                // Pegar o valor em dólar e converter
                const valorDolar = parseFloat(valorDolarElement.innerHTML);
                
                if (!isNaN(valorDolar)) {
                    // Calcular o valor em real e formatar
                    const valorReal = valorDolar * dolar;
                    
                    // Formatar para o padrão brasileiro (R$ 1.049,95)
                    const valorRealFormatado = valorReal.toLocaleString('pt-BR', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    });
                    
                    // Atualizar o elemento HTML
                    valorRealElement.innerHTML = valorRealFormatado;
                    console.log(`Produto ${i}: $${valorDolar} = R$${valorRealFormatado}`);
                }
            }
        }
        
    } catch (error) {
        console.error("Erro ao converter o valor do dólar:", error);
        // Opcional: mostrar mensagem de erro para o usuário
        alert("Erro ao carregar a cotação do dólar. Tente novamente mais tarde.");
    }
}

// Executar a conversão quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    converterDolar();
    
    // Opcional: atualizar a cada 5 minutos (300000 ms)
    // setInterval(converterDolar, 300000);
});


