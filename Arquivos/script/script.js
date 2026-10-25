"use strict";

const p1 = document.getElementById("nome"); // Recebe o nome do produto
const p2 = document.getElementById("textoDesc"); // Recebe a descrição
const p3 = document.getElementById("preco"); // Recebe o preço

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
    constructor(nome, preco, desc, nomeFoto, caminhoFoto) {
        this.nome = nome;
        this.preco = preco;
        this.desc = desc;
        this.nf = nomeFoto;
        this.cf = caminhoFoto;
    }

    descricao() {
        const foto = new Imagem(this.nf, this.cf);
        foto.exibir("imagem");
        p1.textContent = this.nome;
        p2.textContent = this.desc;
        p3.textContent = "R$" + this.preco;
    }
};


const m = new Produto("Zerístico", "9.90", 'abububububb', "processador", "../img/processador.jpg");
m.descricao(); 