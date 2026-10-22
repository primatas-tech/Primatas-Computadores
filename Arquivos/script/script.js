"use strict";
class Produto {
    constructor(nome, preco, desc) {
        this.nome = nome;
        this.preco = preco;
        this.desc = desc;
    }

    descricao() {
        
    }
};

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

const m = new Imagem("../img/D_NQ_NP_913882-MLA112207799502_062026-O.webp", "Descricao");
const o = document.getElementById("imagem");
m.exibir("imagem");

