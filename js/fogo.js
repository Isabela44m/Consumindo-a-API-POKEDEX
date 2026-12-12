
//Manipulação - DOM
const resposta = document.querySelector('#resposta');
const lista = document.querySelector('#lista-pokemons');
const modelo = document.querySelector('#modelo-pokemon');

const apiUrl = 'https://pokeapi.co/api/v2/type/fire';

//Funcao que busca todos os pokemons do tipo Fogo

async function buscarPokemons() {
    resposta.textContent = 'Carregando Pokémon...';

    try {
        //Fazer uma requisicao GET para buscar os pokemons
        const retorno = await fetch(apiUrl, {
            method: 'GET'
        });

        if (!retorno.ok) {
            throw new Error('Nao foi possivel buscar os pokemons');
        }

        //converter para JSON
        const resultado = await retorno.json();

        //Percorrer os 9 primeiros pokemons e montar as cartas.

        for (const item of resultado.pokemon.slice(0, 9)) {

            //Buscar os dados completos de cada pokemon
            const retornoPokemon = await fetch(item.pokemon.url);
            const pokemon = await retornoPokemon.json();

            const card = modelo.content.cloneNode(true);

            card.querySelector('.nome').textContent = pokemon.name.toUpperCase();
            card.querySelector('.numero').textContent = '#' + pokemon.id;

            const imagem = card.querySelector('.imagem-pokemon');

            imagem.src = pokemon.sprites.other['official-artwork'].front_default;
            imagem.alt = pokemon.name;

            //Mostrar os tipos do pokemon
            const tipos = card.querySelector('.tipos');

            for (const tipo of pokemon.types) {
                const badge = document.createElement('span');

                badge.textContent = tipo.type.name.toUpperCase();

                tipos.appendChild(badge);
            }

            //Mostrar altura e peso
            card.querySelector('.altura').textContent = (pokemon.height / 10).toFixed(1);
            card.querySelector('.peso').textContent = (pokemon.weight / 10).toFixed(1);

            //Mostrar HP
            const hp = pokemon.stats.find(stat => stat.stat.name === 'hp').base_stat;

            card.querySelector('.hp').textContent = hp;

            //Mostrar a barra de HP
            card.querySelector('.barra-hp').style.width = Math.min(hp, 100) + '%';

            lista.appendChild(card);
        }

        resposta.textContent = '';

    } catch (error) {
        resposta.textContent = 'Nao foi possivel carregar os pokemons. Tente novamente!';
        console.error(error);
    }
}

//executo a funcao
buscarPokemons();
