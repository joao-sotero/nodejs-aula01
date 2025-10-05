/**
 * CLASSE PERSON - Exemplo de POO (Programação Orientada a Objetos) em JavaScript
 * 
 * Esta classe demonstra conceitos básicos de:
 * - Declaração de classes em ES6+
 * - Constructor (método construtor)
 * - Métodos de instância
 * - Exportação de módulos ES6
 */

class Person {
    /**
     * CONSTRUTOR - Método especial chamado quando uma nova instância é criada
     * @param {string} name - Nome da pessoa que será armazenado na propriedade 'name'
     */
    constructor(name) {
        // 'this' se refere à instância atual da classe
        // Criamos uma propriedade 'name' e atribuímos o valor recebido no parâmetro
        this.name = name;
    }

    /**
     * MÉTODO TOSTRING - Sobrescreve o método toString() padrão dos objetos JavaScript
     * @returns {string} Uma representação em string do objeto Person
     */
    toString(){
        // Template literals (crase ``) permite interpolação de variáveis com ${}
        return `Person: ${this.name}`;
    }
}

/**
 * EXPORTAÇÃO COMMONJS
 * 
 * Named export: exporta a classe Person como uma exportação nomeada
 * Isso significa que ao importar, precisamos usar: const { Person } = require('./person.js')
 * 
 * Alternativas seriam:
 * - module.exports = Person (default export) → const Person = require('./person.js')
 * - export { Person } (ES6 modules) → import { Person } from './person.js'
 */
module.exports = { Person };


