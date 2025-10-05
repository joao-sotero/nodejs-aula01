/**
 * PROMISES - Programação Assíncrona em JavaScript
 * 
 * Promises são objetos que representam o resultado futuro de uma operação assíncrona.
 * Elas resolvem o problema do "callback hell" e tornam o código mais legível.
 * 
 * Estados de uma Promise:
 * - Pending (pendente): estado inicial, não foi resolvida nem rejeitada
 * - Fulfilled (resolvida): operação completada com sucesso
 * - Rejected (rejeitada): operação falhou
 */

console.log('========== EXEMPLO 1: PROMISES COM .THEN() E .CATCH() ==========\n');

/**
 * CRIAÇÃO DE UMA PROMISE
 * 
 * Uma Promise é criada com o construtor new Promise() que recebe uma função
 * com dois parâmetros: resolve e reject
 */
const promise = () => new Promise((resolve, reject) => {
    console.log('Executando a promise...');
    
    // SIMULAÇÃO DE OPERAÇÃO ASSÍNCRONA
    // setTimeout simula uma operação que demora (ex: requisição HTTP, leitura de arquivo)
    setTimeout(() => {
        const success = true; // Simula se a operação foi bem-sucedida
        
        if (success) {
            // RESOLVE: Chama quando a operação é bem-sucedida
            // O valor passado para resolve() será recebido no .then()
            resolve(2);
        } else {
            // REJECT: Chama quando a operação falha
            // O valor passado para reject() será recebido no .catch()
            reject('Deu errado');
        }
        
    }, Math.floor(Math.random() * 3000)); // Tempo aleatório de 0 a 3 segundos
});

// EXECUÇÃO DA PROMISE COM CHAIN DE .THEN()
promise() // Executa a promise que retorna 2
    .then(num => {
        // PRIMEIRO THEN: recebe o valor resolvido (2)
        console.log('Primeiro then: ' + num); // Saída: Primeiro then: 2
        return num * 2; // Retorna 4 para o próximo .then()
    })
    .then(num => {
        // SEGUNDO THEN: recebe o valor retornado do then anterior (4)
        console.log('Segundo then: ' + num); // Saída: Segundo then: 4
        // Se não retornar nada, o próximo .then() receberia undefined
    })
    .catch(err => {
        // CATCH: captura qualquer erro que ocorra na chain
        console.log('Erro capturado:', err);
    });

console.log('\n========== EXEMPLO 2: ASYNC/AWAIT (SINTAXE MAIS MODERNA) ==========\n');

/**
 * ASYNC/AWAIT - Sintaxe mais limpa para trabalhar com Promises
 * 
 * - async: declara que uma função retorna uma Promise
 * - await: pausa a execução até que a Promise seja resolvida
 */

// CRIAÇÃO DE UMA SEGUNDA PROMISE (Similar à primeira)
const promise2 = () => new Promise((resolve, reject) => {
    setTimeout(() => {
        const success = true;
        
        if (success)
            resolve(2);
        else
            reject('Deu errado2');
            
    }, Math.floor(Math.random() * 3000));
});

/**
 * FUNÇÃO ASYNC - Permite usar await dentro dela
 * Toda função async retorna automaticamente uma Promise
 */
async function executarPromise() {
    try {
        // AWAIT: espera a promise2() resolver antes de continuar
        let valor = await promise2();
        console.log('Async/Await 1: ' + valor); // Saída: Async/Await 1: 2
        
        // Processamento síncrono normal
        valor *= 2;
        console.log('Async/Await 2: ' + valor); // Saída: Async/Await 2: 4
        
    } catch (err) {
        // TRATAMENTO DE ERRO: captura rejeições da Promise
        console.log('Erro no async/await:', err);
    }
}

// EXECUÇÃO DA FUNÇÃO ASYNC
executarPromise();

/**
 * COMPARAÇÃO: .THEN() vs ASYNC/AWAIT
 * 
 * COM .THEN() (mais verboso):
 * promise()
 *     .then(valor => {
 *         console.log(valor);
 *         return valor * 2;
 *     })
 *     .then(valor => console.log(valor))
 *     .catch(err => console.log(err));
 * 
 * COM ASYNC/AWAIT (mais limpo):
 * try {
 *     let valor = await promise();
 *     console.log(valor);
 *     valor *= 2;
 *     console.log(valor);
 * } catch (err) {
 *     console.log(err);
 * }
 * 
 * VANTAGENS DO ASYNC/AWAIT:
 * 1. Código mais legível e similar ao síncrono
 * 2. Melhor tratamento de erro com try/catch
 * 3. Evita o "callback hell" e "promise hell"
 * 4. Mais fácil de debuggar
 */

console.log('\nEste console.log() executa IMEDIATAMENTE, antes das Promises terminarem!');
console.log('Isso demonstra que o JavaScript é assíncrono por natureza.\n');