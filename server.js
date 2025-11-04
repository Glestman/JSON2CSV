const express = require('express');
const path = require('path');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares de Segurança
app.use(helmet()); // Adiciona cabeçalhos de segurança HTTP

// Middleware para parsear JSON no body das requisições
app.use(express.json());
// Middleware para servir arquivos estáticos da pasta 'public'
app.use(express.static(path.join(__dirname, 'public')));

/**
 * Lida com valores que contêm vírgulas, aspas ou quebras de linha.
 * @param {any} value - O valor da célula
 * @returns {string} - O valor formatado para CSV
 */
function sanitizeCsvValue(value) {
    if (value == null) { // Trata null e undefined
        return '';
    }
    
    const strValue = String(value);

    // Se o valor contém vírgula, aspas ou quebra de linha, ele precisa ser encapsulado em aspas
    if (strValue.includes(',') || strValue.includes('"') || strValue.includes('\n')) {
        // 1. Substitui todas as aspas (") por aspas duplas ("")
        // 2. Encapsula o valor todo em aspas
        return `"${strValue.replace(/"/g, '""')}"`;
    }

    return strValue;
}

/**
 * Converte um array de objetos JSON para uma string CSV.
 * Lida com objetos que possuem chaves diferentes.
 * @param {Array<Object>} jsonData 
 * @returns {string} - A string CSV
 */
function convertJsonToCsv(jsonData) {
    if (!Array.isArray(jsonData) || jsonData.length === 0) {
        return "";
    }

    // Coleta todas as chaves de todos os objetos para lidar com estruturas inconsistentes
    const headersSet = new Set();
    jsonData.forEach(row => {
        Object.keys(row).forEach(key => headersSet.add(key));
    });
    const headers = Array.from(headersSet);
    const csvHeader = headers.map(sanitizeCsvValue).join(',');

   
    const csvRows = jsonData.map(row => {
      
        return headers.map(header => {
            return sanitizeCsvValue(row[header]);
        }).join(',');
    });


    return [csvHeader, ...csvRows].join('\n');
}

// --- Configuração do Rate Limiter ---
const apiLimiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 minutos
	max: 100, // Limita cada IP a 100 requisições por janela
	standardHeaders: true, // Retorna informações do limite nos headers `RateLimit-*`
	legacyHeaders: false, // Desabilita os headers `X-RateLimit-*`
    message: { error: 'Muitas requisições enviadas deste IP, por favor tente novamente após 15 minutos.' }
});


// --- Rota da API ---

// Aplica o middleware de rate limit a esta rota
app.post('/convert', apiLimiter, (req, res) => {
    const { jsonText } = req.body;

    // Validação 1: Vazio
    if (!jsonText) {
        return res.status(400).json({ error: 'A caixa de texto JSON está vazia.' });
    }

    let jsonData;
    // Validação 2: JSON Inválido (Parse)
    try {
        jsonData = JSON.parse(jsonText);
    } catch (e) {
        return res.status(400).json({ error: 'JSON inválido. Verifique a formatação.' });
    }

    // Validação 3: Não é um Array (Não suportamos um objeto único, apenas lista)
    if (!Array.isArray(jsonData)) {
        // A menos que queira suportar, poderíamos envolvê-lo em [jsonData]
        return res.status(400).json({ error: 'Formato não suportado. O JSON deve ser um array (lista) de objetos.' });
    }

    // Validação 4: Array Vazio
    if (jsonData.length === 0) {
        return res.status(400).json({ error: 'O array JSON está vazio. Nada para converter.' });
    }

    // Validação 5: Todos os itens do array são objetos e não há objetos aninhados
    for (let i = 0; i < jsonData.length; i++) {
        const item = jsonData[i];
        if (typeof item !== 'object' || item === null || Array.isArray(item)) {
            return res.status(400).json({ 
                error: `Formato não suportado. O item na posição ${i} não é um objeto.` 
            });
        }
        // Validação 6: Objetos aninhados
        for (const key in item) {
            if (typeof item[key] === 'object' && item[key] !== null && !Array.isArray(item[key])) {
                return res.status(400).json({ error: `Estrutura aninhada não suportada (na chave: "${key}").` });
            }
        }
    }

  
    try {
        const csv = convertJsonToCsv(jsonData);
        res.json({ csv });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Ocorreu um erro interno no servidor.' });
    }
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log('Acesse http://localhost:3000 para ver o app.');
});

// Exporta as funções para serem usadas nos testes
module.exports = {
    sanitizeCsvValue,
    convertJsonToCsv
};