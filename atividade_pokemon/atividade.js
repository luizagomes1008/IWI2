let pokemon;

function callAPI() {

    const numero = Number(document.getElementById("numero").value);

    const imagem = document.getElementById("imagem");
    const nome = document.getElementById("nome");
    const tipo = document.getElementById("tipo");

    if (!Number.isInteger(numero) || numero < 1 || numero > 1025) {
        alert("Digite um número entre 1 e 1025.");
        return;
    }

    fetch(`https://pokeapi.co/api/v2/pokemon/${numero}`)
        .then(response => {

            if (!response.ok) {
                throw new Error("Pokémon não encontrado.");
            }

            return response.json();

        })
        .then(data => {

            pokemon = data;

            nome.textContent = data.name;

            imagem.src = data.sprites.front_default;

            tipo.textContent = "Tipo: " + data.types[0].type.name;

        })
        .catch(error => {

            console.error(error);

            alert("Não foi possível carregar os dados do Pokémon.");

        });

}

function mostrarShiny() {

    if (pokemon) {

        document.getElementById("imagem").src =
            pokemon.sprites.front_shiny;

    } else {

        alert("Pesquise um Pokémon primeiro.");

    }

}