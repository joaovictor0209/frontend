document.addEventListener("DOMContentLoaded", () => {
    const btnsubmit = document.getElementById("btnsubmit");
    btnsubmit.addEventListener("click", (e) => {
        e.preventDefault();

        const nomeProduto = document.getElementById("nome").value;
        const marca = document.getElementById("marca").value;
        const tamanho = document.getElementById("tamanho").value;
        const preco = document.getElementById("preco").value;
        const quantidade = document.getElementById("quantidade").value;
    
        console.log(nomeProduto + marca + tamanho + preco + quantidade);

        const dados = {
            nomeProduto : nomeProduto,
            marca : marca,
            tamanho : tamanho,
            preco : parseFloat(preco),
            quantidade : parseInt(quantidade)
        }

        fetch("http://localhost:8080/roupa", {
            method : 'POST', 
            headers : {
                "Content-Type" : "application/json",
            },

            body : JSON.stringify(dados)

        })

        .then(response => {
            if (response.ok) {
                Swal.fire({
                    title : "ROUPA CADASTRADA COM SUCESSO",
                    text : "ROUPA CADASTRADA",
                    icon : "success",
                    location: "http://127.0.0.1:5500/paginas/produtos.html"
                });
            } else {
                Swal.fire({
                    title : "OCORREU UM ERRO AO TENTAR CADASTRAR UM ÍTEM",
                    text : "ÍTEM NAO CADASTRADO",
                    icon : "error",
                    location: "http://127.0.0.1:5500/paginas/produtos.html"
                });
            }
        })

        .catch(erro => {
            alert(erro)
        });
    });
});