// 1. CLASSE PARQUIMETRO (Programação Orientada a Objetos)

class Parquimetro {
    //Propriedade para armazenar as regras de tarifação
    //Ordem decrescente de custo é importante para o cálculo
    tarifas = [
        { custo: 3.00, tempo: '120 minutos (2 horas)' },
        { custo: 2.50, tempo: '90 minutos (1 hora e 30 minutos)' },
        { custo: 1.50, tempo: '60 minutos (1 hora)' },
        { custo: 1.00, tempo: '30 minutos' }
    ];

    
    calcularTempoEtroco(valor) {
        const VALOR_MINIMO = 1.00;

        //Requisito: Exibir mensagem se o valor for insuficiente
        if (valor < VALOR_MINIMO) {
            return {
                erro: true,
                mensagem: `❌ Valor insuficiente. O valor mínimo para estacionar é R$${VALOR_MINIMO.toFixed(2).replace('.', ',')}.`
            };
        }

        //Procura a tarifa que o valor cobre, começando da mais cara
        for (const tarifa of this.tarifas) {
            if (valor >= tarifa.custo) {
                // Cálculo do troco
                const troco = valor - tarifa.custo;
                
                // Retorna o resultado com o tempo e o troco formatado
                return {
                    erro: false,
                    tempo: tarifa.tempo,
                    troco: troco.toFixed(2) // Garante 2 casas decimais
                };
            }
        }

        // Esta linha só será atingida se houver alguma regra abaixo do mínimo       
        return {
            erro: true,
            mensagem: '⚠️ Não foi possível calcular o tempo com o valor inserido.'
        };
    }
}


// 2. LÓGICA DE INTERAÇÃO COM O DOM

// Aguarda o carregamento completo do HTML
document.addEventListener('DOMContentLoaded', () => {
    //Seleção dos elementos do DOM
    const inputValor = document.getElementById('valor');
    const calcularBtn = document.getElementById('calcularBtn');
    const resultadoDiv = document.getElementById('resultado');

    //Instância da nossa classe Parquimetro (Objeto)
    const parquimetro = new Parquimetro();

    //Adiciona o ouvinte de evento ao botão
    calcularBtn.addEventListener('click', () => {
        // Pega o valor do input e converte para número de ponto flutuante
        const valorInserido = parseFloat(inputValor.value);
        
        // Limpa resultados anteriores
        resultadoDiv.innerHTML = '';
        resultadoDiv.classList.remove('erro', 'sucesso');


        // Validação básica para garantir que o input não está vazio ou é NaN
        if (isNaN(valorInserido) || valorInserido <= 0) {
             resultadoDiv.innerHTML = '<span class="erro">Por favor, insira um valor válido (maior que zero).</span>';
             resultadoDiv.classList.add('erro');
             return;
        }

        // Chama o método da nossa classe Parquimetro para obter o resultado
        const resultado = parquimetro.calcularTempoEtroco(valorInserido);

        //Exibe o resultado na interface
        if (resultado.erro) {
            resultadoDiv.innerHTML = `<p class="erro">${resultado.mensagem}</p>`;
            resultadoDiv.classList.add('erro');
        } else {
            let htmlResultado = `<p>✅ **Tempo de Estacionamento:** **${resultado.tempo}**</p>`;
            htmlResultado += `<p>💰 **Valor Inserido:** R$${valorInserido.toFixed(2).replace('.', ',')}</p>`;
            htmlResultado += `<p>💸 **Troco:** R$${resultado.troco.replace('.', ',')}</p>`;

            resultadoDiv.innerHTML = htmlResultado;
            resultadoDiv.classList.add('sucesso');
        }
    });
});