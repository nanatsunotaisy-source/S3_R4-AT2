// Importa o modulo express
const express = require("express");

// criar uma instância do express, que representa o aplicativo web
const app = express();

// Define o número da porta onde o servidor vai escutar  requisições
const PORT = 8081;

// Inicia o servidor, que fica "escutando" na porta definida
// sempre a última do côdigo
app.listen(PORT,()=>{
    console.log(`servidor de Usuarios rodando na porta ${PORT}`)
});