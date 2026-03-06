function mostrarPseudo() {

    // pega o radio marcado
    let escolhido = document.querySelector('input[name="pseudo"]:checked');

    // se não marcou nada
    if (!escolhido) {
        document.getElementById("resultado").innerText = "Escolha um Pokémon!";
        return;
    }

    // banco de dados simples
    const pseudos = {

        dragonite: {
            id: "Dragonite",
            numero: "#149",
            desc: "Pokémon dragão extremamente gentil e rápido, conhecido por salvar pessoas no mar."
        },

        tyranitar: {
            id: "Tyranitar",
            numero: "#248",
            desc: "Um Pokémon poderoso que pode derrubar montanhas inteiras com sua força."
        },

        salamence: {
            id: "Salamence",
            numero: "#373",
            desc: "Após evoluir, ganha asas e voa pelo céu com enorme velocidade."
        },

        metagross: {
            id: "Metagross",
            numero: "#376",
            desc: "Supercomputador vivo com inteligência incrível e corpo de aço."
        },

        garchomp: {
            id: "Garchomp",
            numero: "#445",
            desc: "Move-se como um jato e caça presas com extrema velocidade."
        },

        hydreigon: {
            id: "Hydreigon",
            numero: "#635",
            desc: "Pokémon feroz que destrói tudo ao redor com suas três cabeças."
        },

        goodra: {
            id: "Goodra",
            numero: "#706",
            desc: "Apesar da aparência viscosa, é muito amigável e protetor."
        },

        kommoo: {
            id: "Kommoo",
            numero: "#784",
            desc: "Guerreiro orgulhoso que usa as escamas para intimidar inimigos."
        },

        dragapult: {
            id: "Dragapult",
            numero: "#887",
            desc: "Lança seus filhotes como mísseis em batalhas."
        },

        baxcalibur: {
            id: "Baxcalibur",
            numero: "#998",
            desc: "Dragão gelado que libera energia congelante pela lâmina em suas costas."
        }
    };

    // pega dados do escolhido
    let poke = pseudos[escolhido.value];

    // mostra resultado
    document.getElementById("resultado").innerHTML =
        `<b>ID:</b> ${poke.id} <br>
         <b>Nº Pokédex:</b> ${poke.numero} <br>
         <b>Descrição:</b> ${poke.desc}`;
}