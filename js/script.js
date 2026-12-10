
// Manipulação - DOM
const resposta = document.querySelector('#resposta');
const lista = document.querySelector('#lista-pokemon');
const modelo = document.querySelector('#modelo-pokemon');

// URL da PokéAPI
const apiUrl = 'https://pokeapi.co/api/v2/type/';

// Identificar o tipo de Pokémon pela página
let tipo = '';

if (document.body.classList.contains('tema-fogo')) {
    tipo = 'fire';
} else if (document.body.classList.contains('tema-agua')) {
    tipo = 'water';
} else if (document.body.classList.contains('tema-terra')) {
    tipo = 'ground';
} else if (document.body.classList.contains('tema-planta')) {
    tipo = 'grass';
}

// Função para traduzir os tipos
function traduzirTipo(tipo) {

    const tipos = {
        fire: 'Fogo',
        water: 'Água',
        ground: 'Terra',
        grass: 'Planta',
        poison: 'Veneno',
        flying: 'Voador',
        bug: 'Inseto',
        normal: 'Normal',
        electric: 'Elétrico',
        fairy: 'Fada',
        fighting: 'Lutador',
        psychic: 'Psíquico',
        rock: 'Pedra',
        steel: 'Aço',
        ice: 'Gelo',
        ghost: 'Fantasma',
        dragon: 'Dragão',
        dark: 'Sombrio'
    };

    return tipos[tipo] || tipo;
}

// Função que busca os Pokémon da API
async function buscarPokemon() {

    resposta.textContent = 'Carregando Pokémon...';

    try {

        // Fazer requisição GET para buscar o tipo
        const retorno = await fetch(apiUrl + tipo);

        if (!retorno.ok) {
            throw new Error('Não foi possível buscar os Pokémon');
        }

        // Converter para JSON
        const resultado = await retorno.json();

        // Selecionar os primeiros 6 Pokémon
        const pokemonSelecionados = resultado.pokemon.slice(0, 6);

        // Buscar os detalhes dos 6 Pokémon
        const detalhesPokemon = await Promise.all(

            pokemonSelecionados.map(async (item) => {

                const retornoPokemon = await fetch(item.pokemon.url);

                if (!retornoPokemon.ok) {
                    throw new Error('Erro ao buscar detalhes do Pokémon');
                }

                return await retornoPokemon.json();

            })

        );

        // Limpar a lista
        lista.innerHTML = '';

        // Percorrer os Pokémon e montar os cards
        for (const pokemon of detalhesPokemon) {

            const card = modelo.content.cloneNode(true);

            // Nome do Pokémon
            card.querySelector('.nome').textContent =
                pokemon.name.toUpperCase();

            // Número do Pokémon
            card.querySelector('.numero').textContent =
                '#' + pokemon.id;

            // Tipos do Pokémon
            const tipos = pokemon.types.map(item =>
                traduzirTipo(item.type.name)
            );

            card.querySelector('.tipo').textContent =
                tipos.join(' / ');

            // Converter altura para metros
            card.querySelector('.altura').textContent =
                (pokemon.height / 10).toFixed(1) + ' m';

            // Converter peso para quilogramas
            card.querySelector('.peso').textContent =
                (pokemon.weight / 10).toFixed(1) + ' kg';

            // Buscar HP do Pokémon
            const hp = pokemon.stats.find(
                item => item.stat.name === 'hp'
            );

            card.querySelector('.hp').textContent =
                hp ? hp.base_stat + ' HP' : 'Não informado';

            // Buscar imagem oficial
            const imagem = card.querySelector('img');

            const imagemPokemon =
                pokemon.sprites.other['official-artwork'].front_default;

            if (imagemPokemon) {

                imagem.src = imagemPokemon;
                imagem.alt = pokemon.name;

            } else {

                imagem.remove();

            }

            // Adicionar o card na lista
            lista.appendChild(card);

        }

        // Limpar mensagem de carregamento
        resposta.textContent = '';

    } catch (error) {

        resposta.textContent =
            'Não foi possível carregar os Pokémon. Tente novamente!';

        console.error(error);

    }

}

// Executar a função
if (tipo !== '') {

    buscarPokemon();

} else {

    resposta.textContent = 'Tipo de Pokémon não identificado.';

}
