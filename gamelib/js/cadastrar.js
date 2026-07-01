const sal = "k_lnjsfvsdfu89fw3jgsdfnvjksv";
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("formularioCadastro");

    form.addEventListener("submit", async  (e) => {
        e.preventDefault();

        const dados = new FormData(form);
        //pega os dados do formulário
        let usuario = dados.get('usuario');
        let email = dados.get('email');
        let senha = dados.get('senha');
        let checkSenha = dados.get('confirmaSenha');
        let aceitaAds = document.getElementById("aceitaAds");
        if(checkSenha != senha) {//valida senha
            alert("As senhas estão diferentes, favor informar a mesma senha nos dois campos para validação");
            return;
        }
        if(!aceitaAds.checked) {
            alert("Aceita os Ads ai que a gente não vive apenas de boas intenções");
            return;
        }
        //verifica se tem algum usuario na base de dados
        let usuarios = [];
        try {
            //verifica se já exista usuario ou email na base de dados
            const resposta = await fetch("http://localhost:3000/api/usuarios");
            usuarios = await resposta.json();
            for(let i = 0; i < usuarios.length; i++) {
                if(usuarios[i].usuario == usuario) {
                    alert("Usuário já cadastrado. Por favor informe outro usuário");
                    return;
                } else if(usuarios[i].email == email) {
                    alert("Email já cadastrado. Por favor informe outro Email");
                    return;
                }
            }
        } catch {
            alert("Erro ao conectar com o servidor!");
            return; 
        }
        //criptografa a senha
        let hash = await gerarHash(senha);
        //cadastra usuario na base de dados
        usuarios.push({
            usuario: usuario,
            email: email,
            senha: hash,
            jogos: []
        })
        await fetch('http://localhost:3000/api/usuarios', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(usuarios)
        });
        alert("Cadastro realizado com sucesso");
        form.reset();
    })
})

async function gerarHash(pass) {
    const buffer = new TextEncoder('utf-8').encode(pass + sal);
    const digest = await crypto.subtle.digest('SHA-1', buffer);
    const hash = Array.from(new Uint8Array(digest)).map(x => x.toString(16).padStart(2,'0') ).join('');
    return hash;
}