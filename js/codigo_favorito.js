async function mostrarFavorito() {

    let nome = document.getElementById("pokemonFav").value.trim().toLowerCase();

    if (nome === "") {
        document.getElementById("respostaFav").innerText =
            "Digite o nome de um Pokémon primeiro!";
        return;
    }

    try {

        // Fazendo o GET na API
        const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`);

        // Se o Pokémon não existir
        if (!resposta.ok) {
            throw new Error("Pokémon não encontrado");
        }

        // Convertendo para JSON
        const dados = await resposta.json();

        // Pegando o tipo
        const tipos = dados.types.map(tipo => tipo.type.name).join(", ");

        // Pegando a imagem
        const imagem = dados.sprites.front_default;

        // Mostrando no HTML
        document.getElementById("respostaFav").innerHTML = `
            <h4>${dados.name.toUpperCase()}</h4>
            <img src="${imagem}" alt="${dados.name}">
            <p><strong>Tipo:</strong> ${tipos}</p>
        `;

    } catch (erro) {

        document.getElementById("respostaFav").innerText =
            "Pokémon não encontrado 😢";

    }
}