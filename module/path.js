/**
 * MÓDULO PATH - Manipulação de Caminhos de Arquivos
 * 
 * O módulo 'path' do Node.js fornece utilitários para trabalhar com caminhos de arquivos
 * de forma cross-platform (funciona em Windows, Linux, macOS)
 */

// IMPORTAÇÃO COMMONJS
// 'path' é um módulo interno do Node.js, não precisa ser instalado
const path = require('path');

console.log('========== EXEMPLOS DO MÓDULO PATH ==========\n');

// ===== VARIÁVEIS GLOBAIS DO NODE.JS =====
console.log('__filename (caminho completo do arquivo atual):', __filename);
console.log('__dirname (diretório do arquivo atual):', __dirname);
console.log(''); // Linha em branco para organização

// ===== MÉTODOS DO MÓDULO PATH =====

// BASENAME - Retorna apenas o nome do arquivo (com extensão)
console.log("Nome do arquivo: ", path.basename(__filename));
// Exemplo: se __filename = '/Users/user/projeto/module/path.js'
// basename retorna: 'path.js'

// DIRNAME - Retorna o diretório pai do arquivo
console.log("Nome do diretorio: ", path.dirname(__filename));
// Exemplo: se __filename = '/Users/user/projeto/module/path.js'
// dirname retorna: '/Users/user/projeto/module'

// EXTNAME - Retorna apenas a extensão do arquivo
console.log("Extensão do arquivo: ", path.extname(__filename));
// Exemplo: se __filename = '/Users/user/projeto/module/path.js'
// extname retorna: '.js'

// PARSE - Analisa um caminho e retorna um objeto com todas as partes
console.log("Objeto path.parse(): ", path.parse(__filename));
// Retorna um objeto com: { root, dir, base, ext, name }
// - root: raiz do sistema de arquivos ('/' no Unix, 'C:\' no Windows)
// - dir: diretório do arquivo
// - base: nome do arquivo com extensão
// - ext: extensão do arquivo
// - name: nome do arquivo sem extensão

// JOIN - Junta segmentos de caminho de forma segura e cross-platform
console.log("Juntar diretórios: ", path.join(__dirname, 'teste', 'teste.js'));
// Une os caminhos usando o separador correto do sistema operacional
// Windows: usa backslash (\)
// Unix/Linux/macOS: usa forward slash (/)

/**
 * POR QUE USAR O MÓDULO PATH?
 * 
 * 1. CROSS-PLATFORM: Funciona em todos os sistemas operacionais
 * 2. SEGURANÇA: Evita problemas com separadores de caminho
 * 3. NORMALIZAÇÃO: Resolve caminhos relativos e absolutos corretamente
 * 4. LEGIBILIDADE: Torna o código mais claro e fácil de entender
 * 
 * EXEMPLO SEM path.join():
 * Problemático: __dirname + '/teste/' + 'teste.js'  // Pode não funcionar no Windows
 * 
 * EXEMPLO COM path.join():
 * Correto: path.join(__dirname, 'teste', 'teste.js')  // Funciona em qualquer OS
 */