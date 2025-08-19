const express = require("express") //Declarando uma variável que recebe express
const app = express(); //Declarando app

const port = 5001; //Porta que usa para node.js

//Tem um servidor e três rotas
app.get("/teste",(req,res)=>{
    res.send("Olá Servidor - Teste")
});

app.get("/sistema",(req,res)=>{
    res.send("Seja Bem-Vindo ao Sistema")
});

app.get("/sobre",(req,res)=>{
    res.send("Página - Sobre")
});

app.listen(port, ()=>{
    console.log(`Servidor Rodando http://localhost:${port}`)
});