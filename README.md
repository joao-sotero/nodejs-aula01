# 📚 Aula 01 - Node.js Fundamentos

Este repositório contém exemplos práticos e didáticos dos conceitos fundamentais do Node.js, ideal para quem está começando a estudar a tecnologia.

## 📋 Estrutura do Projeto

```
aula01/
├── 📄 package.json          # Configuração do projeto Node.js
├── 🎯 index.js             # Arquivo principal com exemplos comentados
├── 👤 person.js            # Exemplo de classe ES6 e módulos
├── 📁 module/              # Pasta com módulos de estudo
│   ├── 📂 fs.js            # Sistema de arquivos com callbacks
│   ├── 🔄 promise.js       # Promises e async/await
│   ├── 📁 fsPromise.js     # Sistema de arquivos com promises
│   └── 🛣️ path.js          # Manipulação de caminhos de arquivos
└── 📖 README.md            # Esta documentação
```

## 🎯 Objetivos de Aprendizado

Após estudar este projeto, você será capaz de:

- ✅ Entender a estrutura básica de um projeto Node.js
- ✅ Trabalhar com classes ES6 e módulos
- ✅ Manipular o sistema de arquivos (callbacks vs promises)
- ✅ Compreender programação assíncrona (Promises, async/await)
- ✅ Usar o módulo `path` para trabalhar com caminhos de arquivos
- ✅ Diferenciar entre CommonJS e ES6 Modules

## 🚀 Como Estudar

### 1. **Configuração Inicial**
```bash
# Clone o repositório (se necessário)
git clone <url-do-repositorio>
cd aula01

# Instale as dependências (se houver)
npm install
```

### 2. **Ordem de Estudo Recomendada**

#### **Passo 1: Entenda o package.json**
- Abra o arquivo `package.json`
- Leia os comentários no README sobre cada propriedade
- Entenda como o Node.js usa este arquivo

#### **Passo 2: Classes e Módulos ES6**
```bash
# Descomente as linhas relacionadas à classe Person no index.js
# Execute para ver como funciona:
node index.js
```

#### **Passo 3: Manipulação de Caminhos**
```bash
# Execute o módulo path para entender manipulação de caminhos:
node module/path.js
```

#### **Passo 4: Promises e Async/Await**
```bash
# Execute para entender programação assíncrona:
node module/promise.js
```

#### **Passo 5: Sistema de Arquivos com Callbacks**
```bash
# Execute para ver operações básicas com arquivos:
node module/fs.js
```

#### **Passo 6: Sistema de Arquivos com Promises**
```bash
# Execute para ver a versão moderna com async/await:
node module/fsPromise.js
```

### 3. **Experimentação**
- Modifique os códigos para testar seu entendimento
- Crie seus próprios exemplos baseados nos fornecidos
- Compare os diferentes padrões (callbacks vs promises)

## 📚 Conceitos Abordados

### 🏗️ **Estrutura do Projeto**
- **package.json**: Configuração e metadados do projeto
- **Módulos**: Organização do código em arquivos separados
- **Imports/Exports**: ES6 Modules vs CommonJS

### 🎭 **Classes e POO**
- **Classes ES6**: Sintaxe moderna para programação orientada a objetos
- **Constructor**: Método especial para inicialização
- **Métodos**: Funções dentro da classe
- **this**: Referência à instância atual

### 📁 **Sistema de Arquivos**
- **fs.mkdir()**: Criar diretórios
- **fs.writeFile()**: Criar/escrever arquivos
- **fs.readFile()**: Ler arquivos
- **fs.appendFile()**: Adicionar conteúdo
- **fs.unlink()**: Deletar arquivos
- **fs.rmdir()**: Remover diretórios

### 🔄 **Programação Assíncrona**
- **Callbacks**: Padrão tradicional (pode gerar callback hell)
- **Promises**: Objetos que representam operações futuras
- **async/await**: Sintaxe moderna e mais limpa
- **try/catch**: Tratamento de erros em código assíncrono

### 🛣️ **Manipulação de Caminhos**
- **path.join()**: Unir caminhos de forma cross-platform
- **path.basename()**: Obter nome do arquivo
- **path.dirname()**: Obter diretório pai
- **path.extname()**: Obter extensão do arquivo

## 🔍 Exemplos Práticos

### **Exemplo 1: Usando a Classe Person**
```javascript
import { Person } from './person.js';

const pessoa = new Person('João');
console.log(pessoa.name);        // João
console.log(pessoa.toString());  // Person: João

// Destructuring
const { name } = pessoa;
console.log(name);              // João
```

### **Exemplo 2: Promise vs Async/Await**
```javascript
// Com Promises (.then)
promise()
    .then(valor => console.log(valor))
    .catch(err => console.log(err));

// Com Async/Await (mais limpo)
async function exemplo() {
    try {
        const valor = await promise();
        console.log(valor);
    } catch (err) {
        console.log(err);
    }
}
```

### **Exemplo 3: Callbacks vs Promises**
```javascript
// CALLBACKS (padrão antigo)
fs.readFile('arquivo.txt', (err, data) => {
    if (err) throw err;
    console.log(data);
});

// PROMISES (padrão moderno)
const data = await fs.readFile('arquivo.txt', 'utf-8');
console.log(data);
```

## ⚠️ Dicas Importantes

### **Sobre Execução Assíncrona**
- Operações com callbacks executam em **paralelo** (ordem imprevisível)
- Operações com `await` executam em **sequência** (ordem garantida)
- Sempre trate erros adequadamente

### **Boas Práticas**
- Use `path.join()` em vez de concatenar strings para caminhos
- Prefira `async/await` em vez de callbacks para código novo
- Sempre use `try/catch` com async/await
- Organize código em módulos para melhor manutenibilidade

### **Debugging**
- Use `console.log()` para acompanhar o fluxo de execução
- Observe que operações assíncronas podem executar fora de ordem
- Use o debugger do VS Code para análise mais profunda

## 🎓 Exercícios Sugeridos

1. **Básico**: Crie uma nova classe `Produto` com propriedades `nome` e `preco`
2. **Intermediário**: Implemente uma função que leia todos os arquivos `.js` de um diretório
3. **Avançado**: Crie um sistema que monitore mudanças em arquivos usando `fs.watch()`
4. **Desafio**: Combine todas as operações de arquivo em uma única função com tratamento de erro robusto

## 📖 Recursos Adicionais

- [Documentação Oficial do Node.js](https://nodejs.org/docs/)
- [MDN - JavaScript Promises](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [Node.js File System Module](https://nodejs.org/api/fs.html)
- [Node.js Path Module](https://nodejs.org/api/path.html)

---
**📅 Última atualização**: Outubro 2025