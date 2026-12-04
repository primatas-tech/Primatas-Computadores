"use strict";

const p1 = document.getElementById("nome"); // Recebe o nome do produto
const p2 = document.getElementById("textoDesc"); // Recebe a descrição
const p3 = document.getElementById("preco"); // Recebe o preço

function formatarValor(valor) {
    return new Intl.NumberFormat ('pt-br', {
        style: "currency",
        currency: 'BRL'
    }).format(valor);
} // Exibe os preços na formatação da moeda

function receberParametro(id) {
    return new URLSearchParams(location.search).get(id);
} // Usado para receber informações que vem do HTML

function mudarQuant(id, variacao) {
    const carrinho = JSON.parse(localStorage.getItem("carrinho-produto")) ?? {};
    const quant_atual = carrinho[id] ?? 0;
    const quant_novo = quant_atual + variacao;
    if (quant_novo <= 0) {
        delete carrinho[id];
    }
    else {
        carrinho[id] = quant_novo;
    }
    localStorage.setItem("carrinho-produto", JSON.stringify(carrinho));
    carregarCarrinho();
}

class Imagem {
    constructor(nome, caminho) {
        this.nome = nome;
        this.caminho = caminho;
    }

    criarElemento() { // Cria a tag imagem no html com as informações passadas
        const img = document.createElement("img");
        img.src = this.caminho;
        img.alt = this.nome;
        img.onerror = () => {
            console.error("Não foi possivel carregar a imagem: " + this.caminho);
        }
        return img;
    }

    exibir(containerId) {
        const container = document.querySelector(containerId);
        const img = this.criarElemento();
        container.appendChild(img);
    } // Exibe a imagem
};

class Produto {
    constructor(nome, preco, desc, nomeFoto, caminhoFoto, chave, categoria) {
        this.nome = nome;
        this.preco = preco;
        this.desc = desc;
        this.nf = nomeFoto;
        this.cf = caminhoFoto;
        this.chave = chave;
        this.categoria = categoria;
    }

    descricao() { // Exibe o produto com suas informações na página produto
        const conteiner = document.querySelector("#imagem");
        let imagem = 0;
        if (!conteiner) { // Verifica, se não estiver na página produto, a função é imediatamente interrompida
            return;
        }
        const url = location.pathname;
        if (url == "/index.html") {
            imagem = new Imagem(this.nf, this.cf)
        }
        else {
            imagem = new Imagem(this.nf, "../" + this.cf);
        }  // Verifica em qual página está para ir a pasta de imagens de forma certa

        const foto = imagem;
        foto.exibir("#imagem");
        p1.textContent = this.nome;
        p2.textContent = this.desc;
        const valor = formatarValor(this.preco);
        p3.textContent = valor; 
        // Escrevem as informações
    }

    criarCard() { // Cria os cards na página home
        const conteiner = document.querySelector("#lista-produtos");
        if (!conteiner) {
            return;
        }
        const card = document.createElement("div");
        card.className = "produto";
        let foto = 0;
        const url = location.pathname;
        if (url == "/index.html") {
            foto = new Imagem(this.nf, this.cf)
        }
        else {
            foto = new Imagem(this.nf, "../" + this.cf);
        }    
        const imagem = foto.criarElemento();
        const nome_produto = document.createElement("h3");
        nome_produto.textContent = this.nome;
        const preco_p = document.createElement("p");
        preco_p.className = "preco";
        preco_p.textContent = formatarValor(this.preco);
        const link = document.createElement("a");
        link.href = "/pages/Produto.html?id=" + this.chave;
        link.textContent = "ver produto";
        card.append(imagem, nome_produto, preco_p, link);
        conteiner.appendChild(card);
        // Basicamente, isso tudo vai criar todos os elementos do HTML configurados com suas classes e o que cada um deve exibir
    }

    cardCarrinho(quantidade) {
        const conteiner = document.querySelector(".itens-carrinho");
        let imagem = 0;
        if (!conteiner) {
            return;
        }
        const card = document.createElement("article");
        card.className = "item";
        const url = location.pathname;
        if (url == "/Arquivos/index.html") {
            imagem = new Imagem(this.nf, this.cf)
        }
        else {
            imagem = new Imagem(this.nf, "../" + this.cf);
        }
        const foto = imagem.criarElemento();
        foto.className = "imagem";

        const info = document.createElement("div");
        info.className = "info";

        const titulo = document.createElement("h3");
        titulo.textContent = this.nome;

        const p = document.createElement("p");
        p.className = "preco";
        p.textContent = formatarValor(this.preco);

        const controle_q = document.createElement("div");
        controle_q.className = "controle-quantidade";

        const btn_mais = document.createElement("button");
        const btn_menos = document.createElement("button");
        btn_mais.type = "button";
        btn_menos.type = "button";
        btn_mais.textContent = "+";
        btn_menos.textContent = "-";
        btn_mais.className = "btn-quantidade";
        btn_menos.className = "btn-quantidade";
        btn_mais.addEventListener("click", () => { mudarQuant(this.chave, +1) });
        btn_menos.addEventListener("click", () => { mudarQuant(this.chave, -1) });

        const quantidade_elemento = document.createElement("span");
        quantidade_elemento.className = "badge";
        quantidade_elemento.textContent = quantidade;
        controle_q.append(btn_menos, quantidade_elemento, btn_mais);

        const remover = document.createElement("div");
        remover.className = "remover";
        const btn_remover = document.createElement("button");
        btn_remover.className = "remover";
        btn_remover.textContent = "X";
        btn_remover.addEventListener("click", () => {
            const carrinho = JSON.parse(localStorage.getItem("carrinho-produto")) ?? {};
            delete carrinho[this.chave];
            localStorage.setItem("carrinho-produto", JSON.stringify(carrinho));
            carregarCarrinho();
        })
        remover.appendChild(btn_remover);

        const frete = document.querySelector("#frete");
        frete.textContent = formatarValor(0);
        info.append(titulo, p, controle_q, remover);
        if (quantidade_elemento) {
            frete.textContent = formatarValor(25);
        }
        card.append(foto, info);
        conteiner.appendChild(card);
    }

    cardCatalogo() {
        const conteiner = document.querySelector(".catalogo-produtos");
        if (!conteiner) {
            return;
        }

        const card = document.createElement("div");
        card.className = "produto";

        let foto = 0;
        const url = location.pathname;
        foto = new Imagem(this.nf, "../" + this.cf);
        const imagem = foto.criarElemento();

        const nome_produto = document.createElement("h3");
        nome_produto.textContent = this.nome;

        const preco_p = document.createElement("p");
        preco_p.className = "preco";
        preco_p.textContent = formatarValor(this.preco);

        const link = document.createElement("a");
        link.href = "/pages/Produto.html?id=" + this.chave;
        link.textContent = "ver produto";

        const aba = document.querySelector(".aba.ativa");
        if (aba && aba.dataset.categoria === "geral") {
            const categoria_etiqueta = document.createElement("div");
            categoria_etiqueta.className = "categoria_etiqueta";

            const categoria_p = document.createElement("p");
            categoria_p.textContent = this.categoria;

            categoria_etiqueta.appendChild(categoria_p);

            card.append(imagem, categoria_etiqueta, nome_produto, preco_p, link);
        }
        else {
            card.append(imagem, nome_produto, preco_p, link);
        }

        conteiner.appendChild(card);
    }
};

function notificar(id_produto, opcao = 1) {
    const conteiner = document.body;
    const verificar = document.querySelector(".mostrar");
    if (!conteiner || verificar) {
        return;
    }
    const toast = document.createElement("div");
    toast.className = "esconder";

    const mensagem = document.createElement("p");
    const produto_nome = catalogo.get(id_produto);
    if (opcao == 1 || opcao == 2) {
        if (opcao == 1) {
            mensagem.textContent = `${produto_nome.nome} foi adicionado ao carrinho`;
        }
        else if (opcao == 2) {
            mensagem.textContent = "Seu carrinho está vazio";
        }
    }

    toast.appendChild(mensagem);
    conteiner.appendChild(toast);
    void toast.offsetWidth;
    toast.classList.add("mostrar");
    setTimeout(() => toast.remove(), 3500);
}

function registrarNoCarrinho() {
    // Recebe o id do produto para colocá-lo no carrinho
    const produto = receberParametro("id");
    if (!catalogo.has(produto)) {
        return;
    }
    const seletor = document.querySelector("#seletor");
    const btn = document.querySelector("#btnCarrinho"); // Auxiliar do seletor 
    btn.addEventListener("click", () => {
        const quant = Number(seletor.value);
        const obj = JSON.parse(localStorage.getItem("carrinho-produto")) ?? {};
        obj[produto] = (obj[produto] ?? 0) + quant;
        notificar(produto);
        const guardar = JSON.stringify(obj);
        localStorage.setItem("carrinho-produto", guardar);
    })

    
    // Recebe o id do produto com um número que informa quantas unidades vão ao carrinho. Se o cliente quiser 2 unidades, e depois mais 3, as unidades se somarão em 5. Essa função vai fazer essa verificação, procurando saber se na página carrinho já existe o id de determinado produto. Caso tenha, apenas a quantidade aumenta, se não, o produto é registrado com pelo menos 1 unidade. O processo para isso é feito com localStorage e JSON stringify
}

function carregarCarrinho() {
    const conteiner = document.querySelector(".itens-carrinho");
    if (!conteiner) {
        return;
    }
    conteiner.innerHTML = "";
    const carrinho = JSON.parse(localStorage.getItem("carrinho-produto")) ?? {};
    if (Object.keys(carrinho).length === 0) {
        const paragrafo = document.createElement("p");
        paragrafo.textContent = "Seu carrinho está vazio";

        const divParagrafo = document.createElement("div");
        divParagrafo.className = "vazio";
        divParagrafo.appendChild(paragrafo);
        conteiner.appendChild(divParagrafo);
    }
    let tot = 0;
    const frete = document.querySelector("#frete");
    frete.textContent = formatarValor(0);
    for (const [item, quant] of Object.entries(carrinho)) {
        const obj = catalogo.get(item);
        obj.cardCarrinho(quant);
        tot += obj.preco * quant;
    }
    const subtotal = document.querySelector("#subtotal");
    subtotal.textContent = formatarValor(tot);
    const total = document.querySelector("#total");
    if (tot > 0) {
        total.textContent = formatarValor(tot + 25);
    }
    else {
        total.textContent = formatarValor(0);
    }
}

async function carregarProdutos() { // Carrega todos os objetos a partir do .json
    const conteiner = document.querySelector("#imagem"); // Verifica se está na página produto ou na página carrinho
    const carrinho = document.querySelector(".itens-carrinho");
    const catalogo = document.querySelector(".catalogo");
    const f_compra = document.querySelector(".pagamento-pai");
    let resposta = 0;
    if (conteiner || carrinho || catalogo) {
        resposta = await fetch("../script/produtos.json"); 
    }
    else if (f_compra) {
        return;
    }
    else {
        resposta = await fetch("script/produtos.json");
    } // A condicional muda o caminho de acordo com em qual página está

    if (!resposta.ok) {
        console.log("Falha ao carregar. Status", resposta.status);
        return;
    }
    return await resposta.json();
}

function carregarCatalogo(categoria) {
    const conteiner = document.querySelector(".catalogo-produtos");
    if (!conteiner) {
        return;
    }
    conteiner.innerHTML = "";
    for (const [chave, produto] of catalogo) {
        if (categoria === "geral" || produto.categoria === categoria) {
            produto.cardCatalogo();
        }
    }
}

async function main() { // Código inteiro do JS, que agora é assíncrono por causa do json
    const itens = await carregarProdutos();

    const f_compra = document.querySelector(".pagamento-pai");
    if (!f_compra) {
        for (const p of itens) {
            catalogo.set(p.id, new Produto(p.nome, p.preco, p.desc, p.nomeFoto, p.caminhoFoto, p.id, p.categoria))
        }
    }
    registrarNoCarrinho();
    const id = receberParametro("id");
    const produto = catalogo.get(id);
    if (produto) {
        produto.descricao();
    }

    const principal = document.querySelector(".destaque");
    if (principal) {
        const destaques = ["gabinete", "mouse", "processador"];
        for (const i of destaques) {
            const item = catalogo.get(i);
            if (item) {
                item.criarCard();
            } 
        }
    }

    carregarCarrinho();
    const btn = document.getElementById("finalizar-compra");
    if (btn) {
        btn.addEventListener('click', () => {   
            const carrinho = JSON.parse(localStorage.getItem("carrinho-produto")) ?? {};
            if (Object.keys(carrinho).length != 0) {
                btn.href = "FinalizarCompra.html";
                localStorage.removeItem("carrinho-produto");
                const limpar_carrinho = document.querySelector(".itens-carrinho");
                const limpar_preco = document.querySelector(".total-valor");
                const limpar_subtotal = document.querySelector("#subtotal");
                const limpar_frete = document.querySelector("#frete");
                limpar_carrinho.innerHTML = "";
                limpar_preco.textContent = formatarValor(0);
                limpar_subtotal.textContent = formatarValor(0);
                limpar_frete.textContent = formatarValor(0);
            }
            else {
                notificar(0, 2);
            }
        });
    }


    const footer = document.body;
    if (footer) {
        const rodape = document.createElement("footer");

        const card = document.createElement("div");
        card.className = "informacoes-loja";

        const div1 = document.createElement("div");

        const nome = document.createElement("h3");
        nome.textContent = "Primatas Computadores";

        const desc = document.createElement("p");
        desc.textContent = "Sua loja de computador e hardware";

        div1.append(nome, desc);

        const div2 = document.createElement("div");

        const contato = document.createElement("h3");
        const email = document.createElement("p");
        contato.textContent = "Contato: ";
        email.textContent = "Email: primatas.tech0101@gmail.com";

        div2.append(contato, email);

        const direitos = document.createElement("p");
        direitos.className = "direitos";
        direitos.textContent = " 2026 Primatas Computadores. todos os direitos reservados.";
        card.append(div1, div2);

        rodape.append(card, direitos);
        footer.appendChild(rodape);

        const toastConteiner = document.createElement("div");
        toastConteiner.id = "toast-conteiner";
        document.body.appendChild(toastConteiner);
    }

    
    const cabecalho = document.querySelector(".header");
    if (cabecalho) {
        const menu = document.createElement("div");
        menu.className = "menu";

        const marca = document.createElement("div");
        marca.className = "marca";

        const marcaTexto = document.createElement("div");
        marcaTexto.className = "marca-texto";

        const marca_nome = document.createElement("h1");
        const texto = document.createElement("p");
        marca_nome.textContent = "Primatas Computadores";
        texto.textContent = "Seu setup começa aqui";

        const imagem = new Imagem("logo", "../img/logo.png");
        const foto = document.createElement("div");
        foto.className = "imagem";
        foto.appendChild(imagem.criarElemento());

        marcaTexto.append(marca_nome, texto);
        marca.append(foto, marcaTexto);
        
        const acoes = document.createElement("div");
        acoes.className = "acoes";
        
        const carrinho = document.createElement("a");
        carrinho.href = "Carrinho.html";
        carrinho.textContent = "Carrinho";
        acoes.appendChild(carrinho);

        menu.append(marca, acoes);

        const categorias = document.createElement("nav");
        categorias.className = "categorias";

        const inicio = document.createElement("a");
        const sobre_nos = document.createElement("a");
        
        inicio.href = "../index.html";
        inicio.textContent = "Inicio";
        sobre_nos.href = "QuemSomos.html";
        sobre_nos.textContent = "Sobre Nós";
        categorias.append(inicio, sobre_nos);

        cabecalho.append(menu, categorias);
    }

    const catalogo_page = document.querySelector(".catalogo");
    if (catalogo_page) {
        carregarCatalogo("geral");
        document.querySelectorAll(".aba").forEach(btn => {
            btn.addEventListener("click", () => {
                document.querySelector(".aba.ativa")?.classList.remove("ativa");
                btn.classList.add("ativa");
                carregarCatalogo(btn.dataset.categoria);
            })
        });
    }

    const conteiner_pagamento = document.querySelector(".pagamento-pai");
    if (conteiner_pagamento) {
        const btn = document.querySelector(".pagar")
        btn.addEventListener("click", () => {
            const formulario = document.querySelector(".pagamento-form");
            formulario.innerHTML = " ";

            const mensagem = document.createElement("p");
            mensagem.className = "redirecionamento";
            mensagem.innerHTML = "Pagamento realizado, obrigado por comprar na primatas <br> Voltando ao menu em breve";
            conteiner_pagamento.appendChild(mensagem);

            setTimeout(function () {window.location.href = "/index.html"}, 3500);
        })
    }
}

const catalogo = new Map();
main();