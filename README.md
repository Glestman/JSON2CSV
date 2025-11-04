# 📊 Conversor JSON para CSV

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![Test Coverage](https://img.shields.io/badge/coverage-95%25-green)
![Security](https://img.shields.io/badge/security-Helmet_&_RateLimit-blue)
![License](https://img.shields.io/badge/license-ISC-yellow)

Uma ferramenta web robusta para converter arrays de objetos JSON para o formato CSV. Este projeto Full-Stack utiliza um frontend intuitivo em HTML, CSS e JavaScript puro, e um backend seguro e eficiente em Node.js com Express.

---

### 📍 Sumário

* [🎬 Demonstração](#-demonstração)
* [🛠️ Tecnologias Utilizadas](#️-tecnologias-utilizadas)
* [✨ Funcionalidades Principais](#-funcionalidades-principais)
* [🚀 Como Executar o Projeto](#-como-executar-o-projeto)
* [🧠 Arquitetura e Decisões de Design](#-arquitetura-e-decisões-de-design)
* [📄 Licença](#-licença)

---

### 🎬 Demonstração

Abaixo está uma demonstração do fluxo de uso da aplicação.

*(**Recomendação:** Grave um GIF curto da tela usando a ferramenta e substitua a imagem estática. Ferramentas como GIPHY Capture ou LICEcap são ótimas para isso. GIFs são muito mais valorizados por recrutadores.)*

<img width="995" height="631" alt="Demonstração da aplicação convertendo JSON para CSV" src="https://github.com/user-attachments/assets/87b0d535-9f17-472d-be31-e481727a3bc3" />

---

### 🛠️ Tecnologias Utilizadas

Este projeto utiliza um conjunto de tecnologias modernas para garantir performance, segurança e manutenibilidade.

**Frontend**
<p>
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
</p>

**Backend**
<p>
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" />
  <img alt="Express.js" src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
</p>

**Testes & Segurança**
<p>
  <img alt="Jest" src="https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white" />
  <img alt="Helmet" src="https://img.shields.io/badge/Helmet-000000?style=for-the-badge&logo=helmet&logoColor=white" />
</p>

---

### ✨ Funcionalidades Principais

- **Conversão Precisa:** Converte arrays de objetos JSON para CSV, lidando corretamente com vírgulas, aspas e quebras de linha nos dados (sanitização de valores).
- **Interface Responsiva:** O layout se adapta perfeitamente a desktops, tablets e celulares.
- **Validação Robusta:** O backend valida a entrada em múltiplas etapas (JSON válido, tipo array, não-vazio), fornecendo feedback claro.
- **Segurança Reforçada:** Utiliza `helmet` para proteção contra vulnerabilidades web comuns (XSS, etc.) e `express-rate-limit` para prevenir abuso da API (ataques de força bruta).
- **Pré-visualização em Tabela:** Exibe os dados convertidos em uma tabela HTML formatada para fácil verificação antes do download.
- **Cobertura de Testes:** A lógica de negócio no backend é coberta por testes unitários com **Jest**, garantindo a confiabilidade do conversor.
- **UX Aprimorada:** Inclui funcionalidades como "Copiar para Área de Transferência" e "Limpar Campos".

---

## 🚀 Como Executar o Projeto

Siga os passos abaixo para executar o projeto em seu ambiente local.

### Pré-requisitos

-   [Node.js](https://nodejs.org/en/) (v14 ou superior)
-   [npm](https://www.npmjs.com/) (instalado com o Node.js)

### 1. Clone o Repositório

```bash
git clone https://github.com/Glestman/JSON2CSV
cd json2csv
```


### 2. Instale as Dependências

Este comando irá instalar todas as dependências listadas no arquivo `package.json`, incluindo Express, Helmet e Jest.

```bash
npm install
```

### 3. Inicie o Servidor

Este comando inicia o servidor local.

```bash
npm start
```

Após a execução, você verá a seguinte mensagem no terminal:

```
Servidor rodando em http://localhost:3000
Acesse http://localhost:3000 para ver o app.
```

Abra seu navegador e acesse `http://localhost:3000`.

### 4. Execute os Testes

Para verificar a integridade da lógica de conversão, execute a suíte de testes com o Jest.

```bash
npm test
```

---

## 🧠 Decisões de Design e Arquitetura

Este projeto foi construído com algumas decisões chave para garantir qualidade e profissionalismo:

1.  **Separação de Responsabilidades:** A estrutura do projeto separa claramente o **Frontend** (pasta `public`) do **Backend** (`server.js`), facilitando a manutenção e a escalabilidade.

2.  **Defensive Programming no Backend:** Em vez de confiar na entrada do usuário, a API `/convert` implementa uma cadeia de validações para garantir que apenas dados bem-formados sejam processados. Isso previne erros inesperados e torna o sistema mais resiliente.

3.  **Sanitização de Dados:** A função `sanitizeCsvValue` foi criada para tratar casos complexos de CSV, como valores contendo vírgulas ou aspas, seguindo as especificações do formato. Isso garante que o CSV gerado seja compatível com a maioria dos softwares de planilha.

4.  **Test-Driven Mindset:** A lógica de negócio (`convertJsonToCsv` e `sanitizeCsvValue`) foi desenvolvida com testes em mente. A suíte de testes no `server.test.js` não apenas valida o "caminho feliz", mas também casos de borda, como arrays vazios, chaves inconsistentes e valores nulos.

---

## 📄 Licença

Este projeto está sob a licença ISC. Veja o arquivo `LICENSE` para mais detalhes.

---

*Desenvolvido com ❤️ para demonstrar habilidades em desenvolvimento Full-Stack.*
