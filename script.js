 document.addEventListener("DOMContentLoaded", function () {

    let carrinho = [];

    const produtos = document.querySelectorAll(".produto");

    produtos.forEach(produto => {
        produto.addEventListener("click", function (e) {
            e.preventDefault();

            const nome = this.dataset.nome;
            const preco = parseFloat(this.dataset.preco);

            carrinho.push({ nome, preco });

            mostrarCarrinho();
        });
    });

    function mostrarCarrinho() {
        let mensagem = "🛒 Carrinho:\n\n";
        let total = 0;

        carrinho.forEach((item, index) => {
            mensagem += `${index + 1} - ${item.nome} - R$ ${item.preco.toFixed(2)}\n`;
            total += item.preco;
        });

        mensagem += `\nTotal: R$ ${total.toFixed(2)}`;

        alert(mensagem);
    }

});
