"use strict";
class Produto {
    constructor(nome, preco, descricao) {
        this.nome = nome;
        this.preco = preco;
        this.desc = descricao;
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
};