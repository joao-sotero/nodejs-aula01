/**
 * MÓDULO FS/PROMISES - Sistema de Arquivos com Async/Await
 * 
 * Esta é a versão MODERNA do módulo fs que usa Promises em vez de callbacks.
 * Permite usar async/await para código mais limpo e sequencial.
 * 
 * VANTAGENS sobre fs com callbacks:
 * - Código mais legível e sequencial
 * - Melhor tratamento de erros com try/catch
 * - Evita "callback hell"
 * - Controle de execução mais previsível
 */

// IMPORTAÇÕES
const fs = require('fs/promises'); // Versão com Promises do módulo fs
const path = require('path');      // Módulo para manipulação de caminhos

/**
 * FUNÇÃO PRINCIPAL - Demonstra operações sequenciais com o sistema de arquivos
 * 
 * A palavra-chave 'async' permite usar 'await' dentro da função.
 * Todas as operações serão executadas em SEQUÊNCIA, uma após a outra.
 */
async function manipularArquivos() {
    // DEFINIÇÃO DOS CAMINHOS
    const dir = path.join(__dirname, 'teste');      // Diretório a ser criado
    const file = path.join(dir, 'teste.js');        // Arquivo a ser criado

    try {
        console.log('========== OPERAÇÕES SEQUENCIAIS COM FS/PROMISES ==========\n');

        // ===== 1. CRIAR DIRETÓRIO =====
        /**
         * fs.mkdir() com opção {recursive: true}
         * - recursive: true = cria diretórios pais se não existirem
         * - Evita erro se o diretório já existir
         */
        console.log('1️⃣ Criando diretório...');
        await fs.mkdir(dir, { recursive: true });
        console.log('✅ Diretório criado com sucesso\n');

        // ===== 2. CRIAR ARQUIVO =====
        /**
         * fs.writeFile() - Cria arquivo com conteúdo inicial
         * await garante que aguardamos a operação terminar antes de continuar
         */
        console.log('2️⃣ Criando arquivo...');
        await fs.writeFile(file, 'teste hello world');
        console.log('✅ Arquivo criado com sucesso\n');

        // ===== 3. ADICIONAR CONTEÚDO =====
        /**
         * fs.appendFile() - Adiciona conteúdo ao final do arquivo
         * '\n' adiciona uma nova linha antes do texto
         */
        console.log('3️⃣ Adicionando conteúdo ao arquivo...');
        await fs.appendFile(file, '\nconsole.log("olá mundo")');
        console.log('✅ Conteúdo adicionado com sucesso\n');

        // ===== 4. LER ARQUIVO =====
        /**
         * fs.readFile() - Lê o conteúdo completo do arquivo
         * 'utf-8' especifica a codificação de caracteres
         * O resultado é armazenado na variável 'conteudo'
         */
        console.log('4️⃣ Lendo conteúdo do arquivo...');
        const conteudo = await fs.readFile(file, 'utf-8');
        console.log('📖 Conteúdo lido:');
        console.log('-------------------');
        console.log(conteudo);
        console.log('-------------------\n');

        // ===== 5. VERIFICAR SE ARQUIVO EXISTE =====
        /**
         * fs.access() - Verifica se um arquivo existe e as permissões
         * Com promises, usamos try/catch em vez de callback
         * 
         * fs.constants.F_OK - verifica se o arquivo existe
         * fs.constants.R_OK - verifica permissão de leitura
         * fs.constants.W_OK - verifica permissão de escrita
         */
        console.log('5️⃣ Verificando se arquivo existe...');
        // Verifica apenas se o arquivo existe
        await fs.access(file, fs.constants.F_OK);
        console.log('✅ Arquivo existe e pode ser acessado');

        // Verifica permissões específicas
        await fs.access(file, fs.constants.R_OK | fs.constants.W_OK);
        console.log('📝 Arquivo tem permissões de leitura e escrita');
        console.log('');

        // ===== 6. LISTAR CONTEÚDO DO DIRETÓRIO =====
        /**
         * fs.readdir() - Lista arquivos e pastas no diretório
         * Retorna um array com os nomes dos itens
         */
        console.log('6️⃣ Listando conteúdo do diretório...');
        const arquivos = await fs.readdir(dir);
        console.log('📁 Arquivos encontrados:', arquivos);
        console.log('');

        // ===== 7. RENOMEAR ARQUIVO =====
        /**
         * fs.rename() - Renomeia ou move um arquivo
         * ATENÇÃO: Esta operação deve vir ANTES de deletar o arquivo
         */
        console.log('7️⃣ Renomeando arquivo...');
        const novoNome = path.join(dir, 'infoAtualizado.txt');
        await fs.rename(file, novoNome);
        console.log('📝 Arquivo renomeado com sucesso\n');

        // ===== 8. DELETAR ARQUIVO =====
        /**
         * fs.unlink() - Remove o arquivo do sistema
         * Usamos 'novoNome' porque o arquivo foi renomeado acima
         */
        console.log('8️⃣ Deletando arquivo...');
        await fs.unlink(novoNome);
        console.log('🗑️ Arquivo deletado com sucesso\n');

        // ===== 9. REMOVER DIRETÓRIO =====
        /**
         * fs.rmdir() - Remove o diretório (deve estar vazio)
         * Como deletamos o arquivo acima, o diretório agora está vazio
         */
        console.log('9️⃣ Removendo diretório...');
        await fs.rmdir(dir);
        console.log('🗂️ Diretório removido com sucesso\n');

        console.log('🎉 TODAS AS OPERAÇÕES COMPLETADAS COM SUCESSO! 🎉');

    } catch (err) {
        /**
         * TRATAMENTO DE ERRO CENTRALIZADO
         * 
         * Se qualquer operação falhar, o erro será capturado aqui.
         * Isso é muito melhor que tratar erros em cada callback individual.
         */
        console.log('❌ Erro durante as operações:', err.message);
        console.log('📍 Tipo do erro:', err.code); // Código específico do erro
    }
}

/**
 * FUNÇÃO UTILITÁRIA - Verificar se arquivo existe de forma elegante
 * 
 * Esta função encapsula a verificação de existência e retorna true/false
 * em vez de lançar exceção, tornando o código mais limpo.
 */
async function arquivoExiste(caminho) {
    try {
        await fs.access(caminho, fs.constants.F_OK);
        return true; // Arquivo existe
    } catch {
        return false; // Arquivo não existe
    }
}

/**
 * EXEMPLO DE USO DA FUNÇÃO UTILITÁRIA
 */
async function exemploVerificacao() {
    console.log('\n========== EXEMPLO DE VERIFICAÇÃO DE EXISTÊNCIA ==========');

    const arquivoTeste = path.join(__dirname, 'arquivo-inexistente.txt');
    const arquivoAtual = __filename; // Este próprio arquivo

    // Testando arquivo que não existe
    const existe1 = await arquivoExiste(arquivoTeste);
    console.log(`📁 ${path.basename(arquivoTeste)} existe? ${existe1 ? '✅ Sim' : '❌ Não'}`);

    // Testando arquivo que existe (este próprio arquivo)
    const existe2 = await arquivoExiste(arquivoAtual);
    console.log(`📁 ${path.basename(arquivoAtual)} existe? ${existe2 ? '✅ Sim' : '❌ Não'}`);

    // Exemplo prático: só criar arquivo se não existir
    if (!await arquivoExiste(arquivoTeste)) {
        console.log('📝 Arquivo não existe, criando...');
        await fs.writeFile(arquivoTeste, 'Conteúdo do arquivo de teste');
        console.log('✅ Arquivo criado com sucesso');

        // Limpar: deletar arquivo de teste
        await fs.unlink(arquivoTeste);
        console.log('🗑️ Arquivo de teste removido');
    }
}

// EXECUÇÃO DAS FUNÇÕES
console.log('🚀 Iniciando demonstração de fs/promises...\n');
manipularArquivos().then(() => {
    // Após completar as operações principais, executa o exemplo de verificação
    return exemploVerificacao();
}).catch((err) => {
    console.log('❌ Erro geral:', err.message);
});

/**
 * COMPARAÇÃO: FS CALLBACKS vs FS PROMISES
 * 
 * FS COM CALLBACKS (fs.js):
 * ❌ Operações executam em paralelo (ordem imprevisível)
 * ❌ Callback hell quando precisamos de sequência
 * ❌ Tratamento de erro em cada callback
 * ❌ Código mais difícil de ler e debuggar
 * 
 * FS COM PROMISES (este arquivo):
 * ✅ Operações executam em sequência (com await)
 * ✅ Código linear e fácil de ler
 * ✅ Tratamento de erro centralizado (try/catch)
 * ✅ Melhor controle do fluxo de execução
 * 
 * QUANDO USAR CADA UM:
 * - Callbacks: Quando trabalhando com código legado ou bibliotecas antigas
 * - Promises/Async-Await: Para novos projetos (recomendado)
 * 
 * EXEMPLO DE CALLBACK HELL (evitado com async/await):
 * 
 * fs.mkdir(dir, (err) => {
 *     if (err) throw err;
 *     fs.writeFile(file, 'content', (err) => {
 *         if (err) throw err;
 *         fs.readFile(file, (err, data) => {
 *             if (err) throw err;
 *             fs.unlink(file, (err) => {
 *                 if (err) throw err;
 *                 // ... e por aí vai (pyramid of doom)
 *             });
 *         });
 *     });
 * });
 */