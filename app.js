// Importa o módulo Express
const express = require("express");

// Cria uma instância do Express, que representa o aplicativo web
const app = express();

// Define o número da porta onde o servidor vai escutar requisições
const PORT = 8081;

// Inicia o servidor, que fica "escutando" na porta definida
// SEMPRE ÚLTIMA LINHA DO CÓDIGO
app.listen(PORT, () => {
    console.log(`Servidor de Produtos rodando na porta ${PORT}`);
});