// função que recebe qual Pokémon foi clicado
function mostrarInicial(nome) {

    // pequeno banco de dados dos iniciais
    const iniciais = {

        gecqua: {
            id: "Gecqua",
            tipo: "Água"
        },

        pombon: {
            id: "Pombon",
            tipo: "Fogo"
        },

        browt: {
            id: "Browt",
            tipo: "Planta"
        }
    };

    // pega os dados do Pokémon clicado
    let poke = iniciais[nome];

    // escreve na tela
    document.getElementById("resultadoInicial").innerHTML =
        `<b>Você escolheu:</b> ${poke.id} <br>
         <b>Tipo:</b> ${poke.tipo}`;
}