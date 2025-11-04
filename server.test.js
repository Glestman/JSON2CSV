const { sanitizeCsvValue, convertJsonToCsv } = require('./server');

describe('sanitizeCsvValue', () => {
    test('deve retornar uma string vazia para valores nulos ou indefinidos', () => {
        expect(sanitizeCsvValue(null)).toBe('');
        expect(sanitizeCsvValue(undefined)).toBe('');
    });

    test('deve converter números para string', () => {
        expect(sanitizeCsvValue(123)).toBe('123');
        expect(sanitizeCsvValue(0)).toBe('0');
    });

    test('deve encapsular valores com vírgula em aspas', () => {
        expect(sanitizeCsvValue('valor, com virgula')).toBe('"valor, com virgula"');
    });

    test('deve escapar aspas duplas dentro de um valor', () => {
        expect(sanitizeCsvValue('valor com "aspas"')).toBe('"valor com ""aspas"""');
    });

    test('deve encapsular valores com quebra de linha', () => {
        expect(sanitizeCsvValue('primeira\nsegunda')).toBe('"primeira\nsegunda"');
    });

    test('deve lidar com múltiplos casos especiais juntos', () => {
        expect(sanitizeCsvValue('um "valor", com\nquebra de linha')).toBe('"um ""valor"", com\nquebra de linha"');
    });
});

describe('convertJsonToCsv', () => {
    test('deve retornar uma string vazia para um array vazio', () => {
        expect(convertJsonToCsv([])).toBe('');
    });

    test('deve converter um array de objetos simples', () => {
        const json = [{ id: 1, nome: 'Ana' }, { id: 2, nome: 'Bia' }];
        const expectedCsv = 'id,nome\n1,Ana\n2,Bia';
        expect(convertJsonToCsv(json)).toBe(expectedCsv);
    });

    test('deve lidar com valores que precisam ser sanitizados', () => {
        const json = [{ id: 1, desc: 'Item com, vírgula' }, { id: 2, desc: 'Item com "aspas"' }];
        const expectedCsv = 'id,desc\n1,"Item com, vírgula"\n2,"Item com ""aspas"""';
        expect(convertJsonToCsv(json)).toBe(expectedCsv);
    });

    test('deve lidar com chaves inconsistentes entre objetos', () => {
        const json = [{ a: 1, b: 2 }, { b: 3, c: 4 }];
        // A ordem dos cabeçalhos pode variar (a,b,c ou b,c,a etc.), então testamos as partes
        const result = convertJsonToCsv(json);
        const headers = result.split('\n')[0].split(',');
        const row1 = result.split('\n')[1];
        const row2 = result.split('\n')[2];

        expect(headers).toHaveLength(3);
        expect(headers).toContain('a');
        expect(headers).toContain('b');
        expect(headers).toContain('c');

        // Exemplo de verificação de linha (depende da ordem do header, que é estável com Array.from(Set))
        const expectedCsv = 'a,b,c\n1,2,\n,3,4';
        expect(result).toBe(expectedCsv);
    });

    test('deve lidar com valores nulos ou ausentes', () => {
        const json = [{ a: 1, b: null }, { a: 3 }];
        const expectedCsv = 'a,b\n1,\n3,';
        expect(convertJsonToCsv(json)).toBe(expectedCsv);
    });
});