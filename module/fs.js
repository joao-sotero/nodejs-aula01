/**
 * MÓDULO FS (FILE SYSTEM) - Sistema de Arquivos com Callbacks
 * 
 * O módulo 'fs' permite interagir com o sistema de arquivos do computador.
 * Esta versão usa CALLBACKS - padrão mais antigo, mas ainda muito usado.
 * 
 * IMPORTANTE: Todas as operações aqui são ASSÍNCRONAS e usam callbacks.
 * Isso significa que elas não bloqueiam a execução do programa.
 */

// IMPORTAÇÕES
const fs = require('fs');      // Módulo de sistema de arquivos
const path = require('path');  // Módulo para manipulação de caminhos

console.log('========== OPERAÇÕES COM SISTEMA DE ARQUIVOS (CALLBACKS) ==========\n');

// ===== 1. CRIAR DIRETÓRIO =====
/**
 * fs.mkdir() - Cria um novo diretório
 * Parâmetros:
 * 1. Caminho do diretório a ser criado
 * 2. Callback function que recebe (err) como parâmetro
 */
fs.mkdir(path.join(__dirname, 'teste'), (err) => {
    if (err) {
        // Se houver erro (ex: diretório já existe), mostra a mensagem
        return console.log('Erro ao criar diretório:', err.message);
    }
    
    console.log('✅ Diretório criado com sucesso');
});

// ===== 2. CRIAR/ESCREVER ARQUIVO =====
/**
 * fs.writeFile() - Cria um novo arquivo ou sobrescreve um existente
 * Parâmetros:
 * 1. Caminho do arquivo
 * 2. Conteúdo a ser escrito
 * 3. Callback function que recebe (err)
 */
fs.writeFile(path.join(__dirname, 'teste', 'teste.js'), 'teste', err => {
    if (err) {
        return console.log('Erro ao criar arquivo:', err.message);
    }
    
    console.log('✅ Arquivo criado com sucesso');
});

// ===== 3. ADICIONAR CONTEÚDO AO ARQUIVO =====
/**
 * fs.appendFile() - Adiciona conteúdo ao final de um arquivo existente
 * Parâmetros:
 * 1. Caminho do arquivo
 * 2. Conteúdo a ser adicionado
 * 3. Callback function que recebe (err)
 */
fs.appendFile(path.join(__dirname, 'teste', 'teste.js'), '\nconsole.log("olá mundo")', err => {
    if (err) {
        return console.log('Erro ao adicionar conteúdo:', err.message);
    }
    
    console.log('✅ Conteúdo adicionado com sucesso');
});

// ===== 4. LER ARQUIVO =====
/**
 * fs.readFile() - Lê o conteúdo de um arquivo
 * Parâmetros:
 * 1. Caminho do arquivo
 * 2. Encoding (utf-8 para texto, omitir para binary)
 * 3. Callback function que recebe (err, data)
 */
fs.readFile(path.join(__dirname, 'teste', 'teste.js'), 'utf-8', (err, data) => {
    if (err) {
        return console.log('Erro ao ler conteúdo:', err.message);
    }
    
    console.log('📖 Conteúdo do arquivo:');
    console.log(data);
});

// ===== 5. VERIFICAR SE ARQUIVO EXISTE =====
/**
 * fs.access() - Verifica se um arquivo ou diretório existe e se temos permissões
 * Parâmetros:
 * 1. Caminho do arquivo/diretório
 * 2. Modo de acesso (opcional) - fs.constants.F_OK para verificar existência
 * 3. Callback function que recebe (err)
 * 
 * NOTA: fs.exists() está DEPRECATED, use fs.access() em seu lugar
 */
fs.access(path.join(__dirname, 'teste', 'teste.js'), fs.constants.F_OK, (err) => {
    if (err) {
        console.log('❌ Arquivo NÃO existe:', err.message);
    } else {
        console.log('✅ Arquivo existe e pode ser acessado');
    }
});

// Exemplo alternativo: Verificar permissões específicas
fs.access(path.join(__dirname, 'teste', 'teste.js'), fs.constants.R_OK | fs.constants.W_OK, (err) => {
    if (err) {
        console.log('❌ Arquivo existe mas sem permissões de leitura/escrita');
    } else {
        console.log('📝 Arquivo existe com permissões de leitura e escrita');
    }
});

// ===== 6. DELETAR ARQUIVO =====
/**
 * fs.unlink() - Remove/deleta um arquivo
 * Parâmetros:
 * 1. Caminho do arquivo a ser deletado
 * 2. Callback function que recebe (err)
 */
fs.unlink(path.join(__dirname, 'teste', 'teste.js'), err => {
    if (err) {
        return console.log('Erro ao apagar arquivo:', err.message);
    }
    
    console.log('🗑️ Arquivo apagado com sucesso');
});

// ===== 7. REMOVER DIRETÓRIO =====
/**
 * fs.rmdir() - Remove um diretório VAZIO
 * Parâmetros:
 * 1. Caminho do diretório a ser removido
 * 2. Callback function que recebe (err)
 * 
 * NOTA: O diretório deve estar vazio para ser removido
 */
fs.rmdir(path.join(__dirname, 'teste'), err => {
    if (err) {
        return console.log('Erro ao apagar diretório:', err.message);
    }
    
    console.log('🗂️ Diretório apagado com sucesso');
});

// ===== 8. RENOMEAR/MOVER ARQUIVO =====
/**
 * fs.rename() - Renomeia um arquivo ou move para outro local
 * Parâmetros:
 * 1. Caminho atual do arquivo
 * 2. Novo caminho/nome do arquivo
 * 3. Callback function que recebe (err)
 */
fs.rename(
    path.join(__dirname, 'teste', 'teste.js'),           // Arquivo original
    path.join(__dirname, 'teste', 'infoAtualizado.txt'), // Novo nome/local
    err => {
        if (err) {
            return console.log('Erro ao renomear arquivo:', err.message);
        }
        
        console.log('📝 Arquivo renomeado com sucesso');
    }
);

// ===== 9. LISTAR CONTEÚDO DE DIRETÓRIO =====
/**
 * fs.readdir() - Lista todos os arquivos e pastas dentro de um diretório
 * Parâmetros:
 * 1. Caminho do diretório
 * 2. Callback function que recebe (err, files)
 *    - files é um array com os nomes dos arquivos/pastas
 */
fs.readdir(path.join(__dirname, 'teste'), (err, files) => {
    if (err) {
        return console.log('Erro ao ler diretório:', err.message);
    }
    
    console.log('📁 Arquivos encontrados no diretório:', files);
});

/**
 * IMPORTANTE SOBRE A ORDEM DE EXECUÇÃO:
 * 
 * Como todas essas operações são ASSÍNCRONAS, elas não executam na ordem
 * que aparecem no código! Cada uma executa quando termina, independentemente.
 * 
 * Por exemplo: o fs.readFile() pode executar ANTES do fs.writeFile() terminar.
 * 
 * PROBLEMA COMUM: Tentar ler um arquivo antes dele ser criado.
 * 
 * SOLUÇÕES:
 * 1. Usar callbacks aninhados (callback hell - não recomendado)
 * 2. Usar Promises (melhor organização)
 * 3. Usar async/await com fs/promises (mais moderno - veja fsPromise.js)
 * 
 * CALLBACKS vs PROMISES vs ASYNC/AWAIT:
 * - Callbacks: Padrão mais antigo, pode gerar "callback hell"
 * - Promises: Melhor organização, permite .then() chains
 * - Async/Await: Sintaxe mais limpa, código mais legível
 */

console.log('\n⚠️  ATENÇÃO: As operações acima executam de forma assíncrona!');
console.log('A ordem das mensagens no console pode variar a cada execução.\n');