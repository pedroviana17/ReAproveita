import "./style.css"
import "./ods12.css"
import "./teste.css"

const produtos = [
    {
        nome: "Maçã",
        categoria: "Fruta",
        preco: 2.00,
        unidade: "KG"
    },
    {
        nome: "Banana",
        categoria: "Fruta",
        preco: 2.00,
        unidade: "KG"
    },
    {
        nome: "Alface",
        categoria: "Verdura",
        preco: 1.00,
        unidade: "KG"
    },
    {
        nome: "Tomate",
        categoria: "Verdura",
        preco: 1.00,
        unidade: "KG"
    },
    {
        nome: "Pão Francês",
        categoria: "Padaria",
        preco: 1.00,
        unidade: "KG"
    },
    {
        nome: "Bolo",
        categoria: "Padaria",
        preco: 10.00,
        unidade: "KG"
    },
    {
        nome: "Queijo",
        categoria: "Laticínios",
        preco: 1.00,
        unidade: "KG"
    },
    {
        nome: "Leite",
        categoria: "Laticínios",
        preco: 1.00,
        unidade: "Litro"
    }
]
const campoBusca = document.querySelector("#campoBusca")
const listaProdutos = document.querySelector("#listaProdutos")
const quantidade = document.querySelector("#quantidade")
const mensagemVazia = document.querySelector("#mensagemVazia")
const limparBusca = document.querySelector("#limparBusca")

function normalizarTexto(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
}

function formatarPreco(preco) {
    return preco.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
}

function mostrarProdutos(lista) {
    if (!listaProdutos) return

    listaProdutos.innerHTML = lista.map(produto => `
        <article class="produto">
            <span class="produto-categoria">
                ${produto.categoria}
            </span>

            <h2>${produto.nome}</h2>

            <p>Produto demonstrativo para teste</p>

            <strong>
                ${formatarPreco(produto.preco)} / ${produto.unidade}
            </strong>
        </article>
    `).join("")

    if (quantidade) {
        quantidade.textContent =
            `${lista.length} ${lista.length === 1 ? "produto encontrado" : "produtos encontrados"}`
    }

    if (mensagemVazia) {
        mensagemVazia.hidden = lista.length > 0
    }

    listaProdutos.hidden = lista.length === 0

    if (window.lucide) {
        window.lucide.createIcons()
    }
}

function buscarProdutos() {
    if (!campoBusca) return

    const pesquisa = normalizarTexto(campoBusca.value)

    const resultado = produtos.filter(produto => {
        const nome = normalizarTexto(produto.nome)
        const categoria = normalizarTexto(produto.categoria)

        return nome.includes(pesquisa) || categoria.includes(pesquisa)
    })

    mostrarProdutos(resultado)

    if (limparBusca) {
        limparBusca.style.display = pesquisa ? "flex" : "none"
    }
}

if (campoBusca && listaProdutos) {
    campoBusca.addEventListener("input", buscarProdutos)

    limparBusca?.addEventListener("click", () => {
        campoBusca.value = ""
        buscarProdutos()
        campoBusca.focus()
    })

    mostrarProdutos(produtos)
}