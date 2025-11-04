document.addEventListener('DOMContentLoaded', () => {
    // --- Seletores ---
    const jsonInput = document.getElementById('json-input');
    const csvOutput = document.getElementById('csv-output');
    const convertBtn = document.getElementById('convert-btn');
    const clearBtn = document.getElementById('clear-btn');
    const copyBtn = document.getElementById('copy-btn');
    const errorEl = document.getElementById('error-message');
    const tableContainer = document.getElementById('table-container');

    // --- Funções ---

    /** Limpa todas as saídas e erros */
    function clearAll() {
        jsonInput.value = '';
        csvOutput.value = '';
        hideError();
        tableContainer.innerHTML = '<p class="placeholder">A pré-visualização da tabela aparecerá aqui.</p>';
    }

    /** Exibe uma mensagem de erro */
    function showError(message) {
        errorEl.textContent = message;
        errorEl.classList.add('show');
    }

    /** Esconde a mensagem de erro */
    function hideError() {
        errorEl.textContent = '';
        errorEl.classList.remove('show');
    }

    /** (Bônus) Renderiza o CSV como uma tabela HTML */
    function renderTable(csv) {
        tableContainer.innerHTML = '<p class="placeholder">A pré-visualização da tabela aparecerá aqui.</p>';
        if (!csv) return;

        const lines = csv.split('\n');
        
        // Proteção contra CSVs vazios ou malformados
        if (lines.length === 0) return;

        tableContainer.innerHTML = ''; // Limpa o placeholder
        const table = document.createElement('table');
        
        // Cabeçalho (Thead)
        const thead = document.createElement('thead');
        const headerRow = document.createElement('tr');
        const headers = lines[0].split(',');
        
        headers.forEach(headerText => {
            // Remove aspas de cabeçalhos sanitizados (ex: "nome")
            const cleanHeader = headerText.replace(/^"(.*)"$/, '$1'); 
            const th = document.createElement('th');
            th.textContent = cleanHeader;
            headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        table.appendChild(thead);

        // Corpo (Tbody)
        const tbody = document.createElement('tbody');
        for (let i = 1; i < lines.length; i++) {
            if (!lines[i]) continue; // Pula linhas em branco
            
            const dataRow = document.createElement('tr');
            // Regex simples para dividir CSV (não perfeito para casos complexos, mas ok aqui)
            // Este regex tenta lidar com valores entre aspas que contêm vírgulas
            const cells = lines[i].match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g) || [];
            
            cells.forEach(cellText => {
                // Remove aspas que envolvem o valor
                const cleanCell = cellText.replace(/^"(.*)"$/, '$1').replace(/""/g, '"');
                const td = document.createElement('td');
                td.textContent = cleanCell;
                dataRow.appendChild(td);
            });
            tbody.appendChild(dataRow);
        }
        table.appendChild(tbody);
        tableContainer.appendChild(table);
    }


    /** Função principal de conversão */
    async function handleConvert() {
        // 1. Limpa erros e saídas antigas
        hideError();
        csvOutput.value = '';
        tableContainer.innerHTML = '';

        // 2. Validação de front-end (User Story)
        const jsonText = jsonInput.value.trim();
        if (!jsonText) {
            showError('A caixa de texto JSON está vazia.');
            return;
        }

        // 3. Envia para o backend (Node.js)
        try {
            const response = await fetch('/convert', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ jsonText })
            });

            const result = await response.json();

            // 4. Trata a resposta
            if (!response.ok) {
                // Se a resposta não for 2xx, o backend enviou um erro
                throw new Error(result.error || 'Erro desconhecido');
            }
            
            // Sucesso!
            csvOutput.value = result.csv;
            
            // Bônus: Renderiza a tabela
            renderTable(result.csv);

        } catch (error) {
            // Pega erros de rede (fetch) ou erros do backend (throw)
            console.error('Erro na conversão:', error);
            showError(error.message);
        }
    }

    /** Copia o conteúdo do CSV para a área de transferência */
    async function handleCopy() {
        const csvText = csvOutput.value;
        if (!csvText) return;

        try {
            await navigator.clipboard.writeText(csvText);
            
            // Feedback visual para o usuário
            const originalText = copyBtn.querySelector('span').textContent;
            copyBtn.querySelector('span').textContent = 'Copiado!';
            setTimeout(() => {
                copyBtn.querySelector('span').textContent = originalText;
            }, 2000);

        } catch (err) {
            console.error('Falha ao copiar CSV: ', err);
            // Opcional: mostrar um erro para o usuário se a cópia falhar
            showError('Não foi possível copiar para a área de transferência.');
        }
    }


    // --- Event Listeners ---
    convertBtn.addEventListener('click', handleConvert);
    clearBtn.addEventListener('click', clearAll);
    copyBtn.addEventListener('click', handleCopy);
});