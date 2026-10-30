"use strict";

const p1 = document.getElementById("nome"); // Recebe o nome do produto
const p2 = document.getElementById("textoDesc"); // Recebe a descrição
const p3 = document.getElementById("preco"); // Recebe o preço

function formatarValor(valor) {
    return new Intl.NumberFormat ('pt-br', {
        style: "currency",
        currency: 'BRL'
    }).format(valor);
}

function receberParametro(id) {
    return new URLSearchParams(location.search).get(id);
}

class Imagem {
    constructor(nome, caminho) {
        this.nome = nome;
        this.caminho = caminho;
    }

    criarElemento() {
        const img = document.createElement("img");
        img.src = this.caminho;
        img.alt = this.nome;
        img.onerror = () => {
            console.error("Não foi possivel carregar a imagem: " + this.caminho);
        }
        return img;
    }

    exibir(containerId) {
        const container = document.getElementById(containerId);
        const img = this.criarElemento();
        container.appendChild(img);
    }
};

class Produto {
    constructor(nome, preco, desc, nomeFoto, caminhoFoto, chave) {
        this.nome = nome;
        this.preco = preco;
        this.desc = desc;
        this.nf = nomeFoto;
        this.cf = caminhoFoto;
        this.chave = chave
    }

    descricao() {
        const conteiner = document.querySelector("#imagem");
        let imagem = 0;
        if (!conteiner) {
            return;
        }
        const url = location.pathname;
        if (url == "/Arquivos/index.html") {
            imagem = new Imagem(this.nf, this.cf)
        }
        else {
            imagem = new Imagem(this.nf, "../" + this.cf);
        }
        const foto = imagem;
        foto.exibir("imagem");
        p1.textContent = this.nome;
        p2.textContent = this.desc;
        const valor = formatarValor(this.preco);
        p3.textContent = valor;
    }

    criarCard() {
        const conteiner = document.querySelector("#lista-produtos");
        if (!conteiner) {
            return;
        }
        const card = document.createElement("div");
        card.className = "produto";
        const foto = new Imagem(this.nf, this.cf);
        const imagem = foto.criarElemento();
        const nome_produto = document.createElement("h3");
        nome_produto.textContent = this.nome;
        const preco_p = document.createElement("p");
        preco_p.className = "preco";
        preco_p.textContent = formatarValor(this.preco);
        const link = document.createElement("a");
        link.href = "pages/Produto.html?id=" + this.chave;
        link.textContent = "ver produto";
        card.append(imagem, nome_produto, preco_p, link);
        conteiner.appendChild(card);
    }
};

function registrarNoCarrinho() {
    // Recebe o id do produto
    const produto = receberParametro("id");
    if (!catalogo.has(produto)) {
        return;
    }
    const seletor = document.querySelector("#seletor");
    const btn = document.querySelector("#quantidade");
    btn.addEventListener("click", () => {
        const quant = Number(seletor.value);
        const obj = JSON.parse(localStorage.getItem("carrinho-produto")) ?? {};
        obj[produto] = (obj[produto] ?? 0) + quant;
        const guardar = JSON.stringify(obj);
        localStorage.setItem("carrinho-produto", guardar);
    })
}

async function carregarProdutos() {
    const resposta = await fetch("script/produtos.json");
    if (!resposta.ok) {
        console.log("Falha ao carregar. Status", resposta.status);
        return;
    }
    return await resposta.json();
}

async function main() {
    const itens = await carregarProdutos();
    for (const p of itens) {
        catalogo.set(p.id, new Produto(p.nome, p.preco, p.desc, p.nomeFoto, p.caminhoFoto, p.id))
    }
    const id = receberParametro("id");
    const produto = catalogo.get(id);
    if (produto) {
        produto.descricao();
    }

    const destaques = ["gabinete", "mouse", "processador"];

    for (const i of destaques) {
        const item = catalogo.get(i);
        if (item) {
            item.criarCard();
        } 
    }
}


const catalogo = new Map();
main();