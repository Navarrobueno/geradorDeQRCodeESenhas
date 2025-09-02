# 🔐 Gerador de QR Code e Senhas (Node.js)

Este projeto é uma aplicação em **Node.js** que permite gerar **QR Codes diretamente no terminal** e **senhas aleatórias seguras** via linha de comando.  
Ele utiliza pacotes simples para entrada de dados, exibição de QR Codes e estilização colorida no console.

---

## 🚀 Funcionalidades

- 📷 **Gerar QR Code no terminal** a partir de qualquer link ou texto  
- 🔑 **Gerar senhas seguras e aleatórias**  
- 🎨 **Exibir mensagens estilizadas com cores** usando `chalk`  
- ⚡ **Interação fácil** via `prompt`

---

## 📦 Tecnologias utilizadas

- [Node.js](https://nodejs.org/)  
- [chalk](https://www.npmjs.com/package/chalk) → para estilizar mensagens no console  
- [prompt](https://www.npmjs.com/package/prompt) → para entrada de dados no terminal  
- [qrcode-terminal](https://www.npmjs.com/package/qrcode-terminal) → para gerar QR Codes direto no console  

---

## ⚙️ Instalação

1. Clone este repositório:
   ```bash
   git clone https://github.com/Navarrobueno/geradorDeQRCodeESenhas.git

2. Acesse a pasta do projeto:

    cd qrcode

3. Instale as dependências:

    npm install chalk
    npm install prompt
    npm install qrcode-terminal

---

▶️ Como usar

Execute o programa no terminal:

    node index.js

---

Você poderá escolher:

Gerar um QR Code → insira um link ou texto, e o QR Code será exibido no console.

Gerar uma senha → Gere uma senha com números letras e caracteres de até 8 digitos.


