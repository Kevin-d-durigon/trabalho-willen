const express = require('express');
const fs = require('fs');
const cors = require('cors'); 
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());
console.log("Servidor iniciado");

app.post('/api/usuarios', (req, res) => {
    fs.writeFileSync('./data/usuarios.json', JSON.stringify(req.body, null, 2));
    res.json({ ok: true });
});

app.get('/api/usuarios', (req, res) => {
    const usuarios = fs.readFileSync('./data/usuarios.json', 'utf-8');
    res.json(JSON.parse(usuarios));
});

app.get('/api/login/:usuario/:senha', (req, res) => {
    const usuarios = JSON.parse(fs.readFileSync('./data/usuarios.json', 'utf-8'));
    const encontrado = usuarios.find(u => u.usuario === req.params.usuario && u.senha === req.params.senha);
    encontrado ? res.status(200).json({ ok: true }) 
        : res.status(401).json({ erro: "Usuário não encontrado" });
});
app.get('/api/loja/:usuario', (req, res) => {
    const usuarios = JSON.parse(fs.readFileSync('./data/usuarios.json', 'utf-8'));
    const usuario = usuarios.find(
        u => u.usuario === req.params.usuario
    );
    usuario ? res.status(200).json(usuario) 
        : res.status(404).json({ erro: "Erro na requisicao" });
});

app.post('/api/loja/:usuario/:jogoId', (req, res) => {
    const usuarios = JSON.parse(fs.readFileSync('./data/usuarios.json', 'utf-8'));
    const usuario = usuarios.find(
        u => u.usuario === req.params.usuario
    );
    console.log(`Cliquei em ${req.params.acao}`);
    if(!usuario) {
        return res.status(404).json({
            erro: "Usuário não encontrado"
        });
    }
    if (usuario.jogos.some(j => j.id === req.params.jogoId)) {
            return res.status(409).json({
                erro: "Usuário já possui este jogo"
        });
    }
    usuario.jogos.push({
        id: req.params.jogoId,
        instalado: "0"
    });
    fs.writeFileSync('./data/usuarios.json', JSON.stringify(usuarios, null, 2));
    res.json({ ok: true });
});

app.get('/api/jogos', (req, res) => {
    const jogos = fs.readFileSync('./data/jogos.json', 'utf-8');
    res.json(JSON.parse(jogos));
});

app.post('/teste', (req, res) => {
    res.send("funcionou");
});

console.log("Registrando rota biblioteca");
app.post('/api/biblioteca/:usuario/:jogoId/:acao', (req, res) => {
    console.log("chegou na rota");
    const usuarios = JSON.parse(fs.readFileSync('./data/usuarios.json', 'utf-8'));
    const usuario = usuarios.find(
        u => u.usuario === req.params.usuario
    );
    if(!usuario) {
        return res.status(404).json({
            erro: "Usuário não encontrado"
        });
    }
    let jogoExiste = false;
    if (usuario.jogos.some(j => j.id === req.params.jogoId)) {
            jogoExiste = true;
    }
    if(!jogoExiste) {
        return res.status(409).json({
            erro: "Jogo não encontrado"
        });
    }
    if(req.params.acao === "remover") {
        usuario.jogos = usuario.jogos.filter(jogo => jogo.id !== req.params.jogoId);
    } else {
        let index = usuario.jogos.findIndex(jogo => jogo.id === req.params.jogoId);
        if(req.params.acao === "instalar") usuario.jogos[index].instalado = "1";
        if(req.params.acao === "desinstalar") usuario.jogos[index].instalado = "0";
    }
    fs.writeFileSync('./data/usuarios.json', JSON.stringify(usuarios, null, 2));
    res.json({ ok: true });
});



app.listen(3000, () => console.log('Servidor em http://localhost:3000'));