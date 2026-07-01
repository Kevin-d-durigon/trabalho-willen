const sal = "k_lnjsfvsdfu89fw3jgsdfnvjksv";
let usuario;

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("formularioLogin");


    form.addEventListener("submit", async  (e) => {
        e.preventDefault();

        const dados = new FormData(form);
        //pega os dados do formulário
        let usuario = dados.get('usuario');
        let senha = dados.get('senha');
        //verifica se tem algum usuario na base de dados
        let usuarios = [];
        let hash = await gerarHash(senha);
        try {
            //verifica se já exista usuario ou email na base de dados
            const usuarioEncontrado = await fetch(`http://localhost:3000/api/login/${usuario}/${hash}`);
            if (usuarioEncontrado.status !== 200) {
                alert("Usuário e/ou senha inválidos");
                return;
            }
        } catch {
            alert("Erro ao conectar com o servidor!");
            return; 
        }
        
        alert("Login efetuado com sucesso");
        sessionStorage.setItem('usuarioLogado', usuario); // ✅ salva
        alert("Login efetuado com sucesso!");
        window.location.href = "../index.html?info=" + encodeURIComponent(usuario);
        form.reset();
    })
})

async function gerarHash(pass) {
    const buffer = new TextEncoder('utf-8').encode(pass + sal);
    const digest = await crypto.subtle.digest('SHA-1', buffer);
    const hash = Array.from(new Uint8Array(digest)).map(x => x.toString(16).padStart(2,'0') ).join('');
    return hash;
}