/**
 * ARQUIVO PRINCIPAL - INDEX.JS
 * 
 * Este é o ponto de entrada da aplicação (definido no package.json como "main")
 * Contém exemplos comentados de diferentes conceitos do Node.js
 */

// ===== EXEMPLO 1: IMPORTAÇÃO E USO DE CLASSES =====

// IMPORTAÇÃO COMMONJS (Named Import com Destructuring)
// Como Person foi exportado como named export, usamos destructuring para importar
// const { Person } = require('./person.js');

// INSTANCIAÇÃO DE CLASSE
// Criamos uma nova instância da classe Person passando 'John' como nome
// let p = new Person('John')

// ACESSO A PROPRIEDADES
// Acessamos diretamente a propriedade 'name' do objeto
// console.log(p.name)  // Saída: John

// CHAMADA DE MÉTODOS
// Chamamos o método toString() que retorna uma representação em string do objeto
// console.log(p.toString())  // Saída: Person: John

// DESTRUCTURING ASSIGNMENT (Desestruturação)
// Extraímos a propriedade 'name' do objeto 'p' e criamos uma variável local 'name'
// const { name } = p
// console.log(name)  // Saída: John

//------------------------------------------------

// ===== EXEMPLO 2: MANIPULAÇÃO DE ARQUIVOS =====
// Os exemplos abaixo mostram diferentes formas de trabalhar com o sistema de arquivos

// SISTEMA DE ARQUIVOS COM CALLBACKS (Padrão mais antigo)
// Demonstra operações básicas: criar, ler, escrever, deletar arquivos e diretórios
// require('./module/fs.js')

// PROMISES (Programação Assíncrona)
// Exemplos de como trabalhar com Promises, .then(), .catch(), async/await
// require('./module/promise.js')

// SISTEMA DE ARQUIVOS COM PROMISES (Padrão mais moderno)
// Mesmas operações de fs.js mas usando async/await em vez de callbacks
// require('./module/fsPromise.js')

// MANIPULAÇÃO DE CAMINHOS DE ARQUIVOS
// Utilitários para trabalhar com paths de arquivos de forma cross-platform
// require('./module/path.js')

/**
 * PARA EXECUTAR OS EXEMPLOS:
 * 
 * 1. Descomente as linhas do exemplo que deseja testar
 * 2. Execute: node index.js
 * 3. Observe o comportamento no console
 * 
 * NOTA: Execute apenas um exemplo por vez para evitar conflitos
 */



