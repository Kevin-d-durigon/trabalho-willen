document.addEventListener("DOMContentLoaded", async function () {
    let usuarioLogado = sessionStorage.getItem('usuarioLogado');
    let btnSairDesk = document.getElementById("sairDesk");
    let btnSairMob = document.getElementById("sairMob");
    let btnEntrarDesk = document.getElementById("entrarDesk");
    let btnEntrarMob = document.getElementById("entrarMob");
    let user = document.getElementById("nomeUsuario");
    let jogosUsuario = [];
    if (usuarioLogado && user) {
        btnSairDesk.addEventListener('click', sair);
        btnSairMob.addEventListener('click', sair);
        btnEntrarDesk.classList.remove("d-md-inline");
        btnEntrarDesk.classList.remove("col-md-4");
        btnEntrarMob.classList.add("d-none");
        user.textContent = "Bem-vindo " + usuarioLogado;
        try {
            //verifica se já exista usuario ou email na base de dados
            const res = await fetch(`http://localhost:3000/api/loja/${usuarioLogado}`);
            console.log("Status:", res.status);
            console.log("Usuario:", usuarioLogado);
            if (res.status !== 200) {
                alert("Erro ao buscar os jogos do usuario");
                return;
            }
            let dados = await res.json();
            dados.jogos.forEach(jogo => {
                jogosUsuario.push(jogo.id);
            });

            console.log(jogosUsuario);
        } catch {
            alert("Erro ao conectar com o servidor!");
            return; 
        }    
    } else {
        btnEntrarDesk.addEventListener('click', entrar);
        btnEntrarMob.addEventListener('click', entrar);
        btnSairDesk.classList.remove("d-md-inline");
        btnSairDesk.classList.remove("col-md-3");
        btnSairMob.classList.add("d-none");
        console.log(btnSairDesk.className);
    }
    await fetch("http://localhost:3000/api/jogos")
        .then(res => res.json())
        .then(jogos => {
            const parent = document.querySelector('#jogos');

            jogos.forEach(jogo => {
                let div1 = document.createElement('div');
                div1.className = 'col-lg-3 col-sm-6 mt-2 mb-2';

                let div2 = document.createElement('div');
                div2.className = 'card text-bg-dark  h-100';

                let img = document.createElement('img');
                img.className = 'card-img-top';
                img.setAttribute("src", jogo.img);
                img.setAttribute("object-fit", "cover");
                img.setAttribute("height", "250vh");
                img.setAttribute("width", "10vw");

                let div3 = document.createElement('div');
                div3.className = 'card-body d-flex flex-column';

                let title = document.createElement('h5');
                title.className = 'card-title';
                title.textContent = jogo.title;

                let desc = document.createElement('p');
                desc.className = 'card-text';
                desc.textContent = jogo.desc;

                let btn = document.createElement('a');
                if(usuarioLogado && jogosUsuario.includes(jogo.id)) {
                    btn.className = 'btn btn-success';
                    btn.textContent = 'Adicionado';
                    btn.setAttribute("href", "../pages/biblioteca.html");
                } else {
                    btn.className = 'btn btn-primary';
                    btn.textContent = "Adicionar";
                    btn.onclick = async function(e) {
                        if(usuarioLogado) {
                            let res = await fetch(`http://localhost:3000/api/loja/${usuarioLogado}/${jogo.id}`,{method: "POST"});
                            if(res.status === 200) {
                                alert("O jogo " + jogo.title + " foi adicionado a sua conta");
                                btn.className = 'btn btn-success';
                                btn.textContent = 'Adicionado';
                                btn.setAttribute("href", "../pages/biblioteca.html");
                                jogosUsuario.push(jogo.id);
                            } else {
                                alert("Ocorreu uma falha ao adicionar o jogo a sua biblioteca.\nTente novamente mais tarde");
                            }
                            
                        } else {
                            alert("Entre na sua conta para adicionar o jogo a sua biblioteca");
                        }
                    };
                }
                btn.classList.add("mt-auto");
                div2.appendChild(img);
                div3.appendChild(title);
                div3.appendChild(desc);
                div3.appendChild(btn);
                div2.appendChild(div3);
                div1.appendChild(div2);
                parent.appendChild(div1);
            });
        });
});


function sair(event) {
    sessionStorage.clear();
    usuarioLogado = null;
    window.location.href = "login.html";
}

function entrar(event) {
    window.location.href = "login.html";
}