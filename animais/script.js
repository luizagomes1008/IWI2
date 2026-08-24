function Animal() {

    // Array com os animais
    let animais = ["cachorro", "gato", "urso", "raposa", "pato"];

    // Sorteia um número de 0 até 4
    let numero = Math.floor(Math.random() * animais.length);

    // Pega o animal sorteado
    let animal = animais[numero];

    // Elementos da página
    let nome = document.getElementById("nome");
    let imagem = document.getElementById("imagem");

    // Cachorro
    if (animal == "cachorro") {

        fetch("https://dog.ceo/api/breeds/image/random")
            .then(response => response.json())
            .then(data => {
                nome.innerText = "Cachorro";
                imagem.src = data.message;
            });
    }

    // Gato
    if (animal == "gato") {

        fetch("https://api.thecatapi.com/v1/images/search")
            .then(response => response.json())
            .then(data => {
                nome.innerText = "Gato";
                imagem.src = data[0].url;
            });
    }

    // Urso
    if (animal == "urso") {

        nome.innerText = "Urso";
        imagem.src = "https://placebear.com/200/300";
    }

    // Raposa
    if (animal == "raposa") {

        fetch("https://randomfox.ca/floof/")
            .then(response => response.json())
            .then(data => {
                nome.innerText = "Raposa";
                imagem.src = data.image;
            });
    }

    // Pato
    if (animal == "pato") {

        fetch("https://random-d.uk/api/v2/random")
            .then(response => response.json())
            .then(data => {
                nome.innerText = "Pato";
                imagem.src = data.url;
            });
    }
}
