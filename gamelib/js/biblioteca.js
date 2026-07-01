document.addEventListener("DOMContentLoaded", async function () {
    let usuarioLogado = sessionStorage.getItem('usuarioLogado');

    let btnSairDesk = document.getElementById("sairDesk");
    let btnSairMob = document.getElementById("sairMob");
    let btnEntrarDesk = document.getElementById("entrarDesk");
    let btnEntrarMob = document.getElementById("entrarMob");
    let user = document.getElementById("nomeUsuario");
    let jogosUsuario = [];
    const parent = document.querySelector('#area-jogos');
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
                jogosUsuario.push({id: jogo.id,instalado: jogo.instalado});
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
        let texto = document.createElement('h1');
        texto.textContent = "Entre na sua conta para ver seus jogos";
        texto.style.textAlign = "center";
        parent.appendChild(texto);
    }
    const parentLista = document.querySelector('#lista-lateral');
    const imgDir = "../images/";
    const el = document.createElement('p');
    el.className = 'd-none d-sm-block';
    await fetch("http://localhost:3000/api/jogos")
        .then(res => res.json())
        .then(jogos => {
            jogos.forEach(jogo => {
                let jogoUsuario = jogosUsuario.find(j => j.id === jogo.id);
                if(jogoUsuario) {
                    let li = document.createElement('li');
                    let ancoraCard = document.createElement('a');
                    li.className = 'text-truncate list-group-item';
                    ancoraCard.textContent = jogo.title;
                    ancoraCard.href = `#${jogo.title}`;
                    ancoraCard.style.textDecoration = "none";
                    ancoraCard.classList.add("text-dark");
                    li.appendChild(ancoraCard);
                    parentLista.appendChild(li);
                    let div1 = document.createElement('div');
                    div1.className = 'col-lg-3 col-sm-6 mt-2 mb-2';
                    let div2 = document.createElement('div');
                    div2.className = 'card text-bg-dark  h-100';
                    let img = document.createElement('img');
                    img.className ='w-100';
                    img.setAttribute("src", jogo.img);
                    img.setAttribute("object-fit", "cover");
                    img.setAttribute("height", "250vh");
                    img.setAttribute("width", "10vw");
                    
                    let div3 = document.createElement('div');
                    div3.className = 'card-body d-flex flex-column';

                    let title = document.createElement('h5');
                    title.className = 'card-title';
                    title.textContent = jogo.title;
                    div1.setAttribute("id", jogo.title);
                    let desc = document.createElement('p');
                    desc.className = 'card-text';
                    desc.textContent = jogo.desc;

                    let divBtns = document.createElement('div');
                    divBtns.className = 'd-flex gap-2 mt-auto';
                    let btn = document.createElement('a');
                    let btnIcon = document.createElement('i');
                    let btnRmv = document.createElement('a');
                    let lixo = document.createElement('i');
                    lixo.className = 'bi bi-trash-fill';
                    btnRmv.className = 'btn btn-danger';
                    btnRmv.title = "Remover o jogo da conta";
                    let btnDesinstalar = document.createElement('a');
                    let desinstalIncon = document.createElement('i');
                    desinstalIncon.className = 'bi bi-download';
                    btnDesinstalar.className = 'btn btn-warning';
                    btnDesinstalar.title = "Desinstalar";
                    let acao = ["instalar", "desinstalar", "remover"];
                    if(jogoUsuario.instalado === "1") {
                        btnIcon.className = 'bi bi-play-fill';
                        btn.className = 'btn btn-success';
                        btn.title = "Jogar";
                    } else {
                        btnIcon.className = 'bi bi-download';
                        btn.className = 'btn btn-primary';
                        btn.title = "Instalar";
                        btnDesinstalar.style.display = "none";
                        btn.onclick = async function(e) {
                            if(usuarioLogado) {
                                e.preventDefault();

                                console.log("Clique install");
                                const res = await fetch(
                                    `http://localhost:3000/api/biblioteca/${usuarioLogado}/${jogo.id}/instalar`,
                                    {
                                        method: "POST"
                                    }
                                );
                                if(res.status === 200) {
                                    alert("O jogo " + jogo.title + " foi instalar com sucesso");
                                    jogosUsuario.push(jogo.id);
                                    location.reload();
                                } else {
                                    alert("Ocorreu uma falha ao instalar o jogo.\nTente novamente mais tarde");
                                }
                            } else {
                                alert("Entre na sua conta para adicionar o jogo a sua biblioteca");
                            }
                        };
                    }
                    btnDesinstalar.onclick = async function(e) {
                        if(usuarioLogado) {
                            e.preventDefault();

                            console.log("Clique uninstall");
                            let res = await fetch(`http://localhost:3000/api/biblioteca/${usuarioLogado}/${jogo.id}/desinstalar`,{method: "POST"});
                            if(res.status === 200) {
                                alert("O jogo " + jogo.title + " foi desinstalado");
                                jogosUsuario.push(jogo.id);
                                location.reload();
                            } else {
                                alert("Ocorreu uma falha ao desisntalar o jogo da sua biblioteca.\nTente novamente mais tarde");
                            }
                            
                        } else {
                            alert("Entre na sua conta para adicionar o jogo a sua biblioteca");
                        }
                    };
                    btnRmv.onclick = async function(e) {
                        e.preventDefault();

                        console.log("Clique remove");
                        if(usuarioLogado) {
                            let res = await fetch(`http://localhost:3000/api/biblioteca/${usuarioLogado}/${jogo.id}/remover` ,{method: "POST"});
                            if(res.status === 200) {
                                alert("O jogo " + jogo.title + " foi removido da sua conta");
                                jogosUsuario.pop(jogo.id);
                                location.reload();
                            } else {
                                alert("Ocorreu uma falha ao remover o jogo da sua biblioteca.\nTente novamente mais tarde");
                            }
                            
                        } else {
                            alert("Entre na sua conta para adicionar o jogo a sua biblioteca");
                        }
                    };
                    btn.href = "#";
                    btnDesinstalar.href = "#";
                    btnRmv.href = "#";
                    btn.classList.add("mt-auto");
                    btnDesinstalar.classList.add("mt-auto");
                    btnRmv.classList.add("mt-auto");
                    div2.appendChild(img);
                    div3.appendChild(title);
                    div3.appendChild(desc);
                    btn.appendChild(btnIcon);
                    divBtns.appendChild(btn);
                    btnDesinstalar.appendChild(desinstalIncon);
                    divBtns.appendChild(btnDesinstalar);
                    btnRmv.appendChild(lixo);
                    divBtns.appendChild(btnRmv);
                    div3.appendChild(divBtns);
                    div2.appendChild(div3);
                    div1.appendChild(div2);
                    parent.appendChild(div1);
                }
            });
        });
});

function sair(event) {
    sessionStorage.clear();
    window.location.href = "login.html";
}

function entrar(event) {
    window.location.href = "login.html";
}