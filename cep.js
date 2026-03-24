async function enviar() {
    //preencher os inputs com arrow functions
    const preencherFormulario = (endereco) => {
        document.getElementById("rua").value = endereco.logradouro;
        document.getElementById("bairro").value = endereco.bairro;
        document.getElementById("cidade").value = endereco.localidade;
        document.getElementById("estado").value = endereco.uf;
        frete(endereco.uf)

    }
    //autopreenchimento
    const cepValido = (cep) => {
        cep = cep.trim();
        if (cep.length == 8) {
            return true;
        } else {
            return false;
        }
    }
    //buscar API
    //Com async e await podemos trabalhar com código assíncrono em um estilo mais parecido com o bom e velho código síncrono.
    const pesquisarCep = async () => {
        const cep = document.getElementById("cep").value.trim();
        // CORRIGIDO: use https em vez de http
        const url = `https://viacep.com.br/ws/${cep}/json/`;
        if (cepValido(cep)) {
            try {
                const dados = await fetch(url);
                const endereco = await dados.json();
                if (endereco.erro) {
                    alert("CEP não encontrado!");
                    limparFormulario();
                } else {
                    preencherFormulario(endereco);
                }
            } catch (error) {
                console.error("Erro ao buscar CEP:", error);
                alert("Erro ao consultar o CEP. Tente novamente.");
            }
        } else {
            alert("CEP inválido! Digite 8 números.");
        }
    }
    
    // Adicionar evento focusout se não existir
    const cepInput = document.getElementById("cep");
    if (!cepInput.hasAttribute("data-listener")) {
        cepInput.setAttribute("data-listener", "true");
        cepInput.addEventListener("focusout", pesquisarCep);
    }
    
    await pesquisarCep();
}

function frete(uf) {
    //Sudeste: SP, RJ, MG , ES
    if (uf == "SP" || uf == "RJ" || uf == "MG" || uf == "ES") {
        console.log("O frete é de R$ 10,00");
        document.getElementById("frete").value = "R$ 10,00";
        //Sul: RS, SC, PR
    } else if (uf == "RS" || uf == "SC" || uf == "PR") {
        console.log("O frete é de R$ 20,00");
        document.getElementById("frete").value = "R$ 20,00";
    }
    //Norte: AM, PA, AC, RO, RR, AP, TO
    else if (uf == "AM" || uf == "PA" || uf == "AC" || uf == "RO" || uf == "RR" || uf == "AP" || uf == "TO") {
        console.log("O frete é de R$ 30,00");
        document.getElementById("frete").value = "R$ 30,00";
    }
    //Nordeste: BA, PE, CE, AL, SE, PB, RN, MA, PI
    else if (uf == "BA" || uf == "PE" || uf == "CE" || uf == "AL" || uf == "SE" || uf == "PB" || uf == "RN" || uf == "MA" || uf == "PI") {
        console.log("O frete é de R$ 25,00");
        document.getElementById("frete").value = "R$ 25,00";
    }
    //Centro-Oeste: DF, GO, MT, MS
    else if (uf == "DF" || uf == "GO" || uf == "MT" || uf == "MS") {
        console.log("O frete é de R$ 18,00");
        document.getElementById("frete").value = "R$ 18,00";
    }
    else {
        console.log("UF não encontrado");
        document.getElementById("frete").value = "UF não encontrada";
    }
}

// Função para limpar formulário
function limparFormulario() {
    document.getElementById("cep").value = "";
    document.getElementById("rua").value = "";
    document.getElementById("numero").value = "";
    document.getElementById("bairro").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("estado").value = "";
    document.getElementById("frete").value = "";
}

// Função para testar CEP
function testarCEP(cep) {
    document.getElementById("cep").value = cep;
    enviar();
}
