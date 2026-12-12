PokéCards TCG — Portal de Cartas
Pokémon

1. Apresentação do Projeto
O PokéCards TCG é um portal web desenvolvido como Projeto Integrador Final,
com o objetivo de apresentar Pokémon em formato de cartas colecionáveis,
inspirado no estilo TCG.
O site utiliza a PokéAPI, uma API REST pública que fornece informações sobre os
Pokémon, como nome, imagem oficial, tipos, altura, peso e atributos.
O portal será dividido em seis páginas, permitindo que os usuários naveguem
entre a apresentação do projeto, os tipos elementais e a página da equipe.
2. Objetivo
Desenvolver um portal web interativo e responsivo que consuma dados da
PokéAPI e apresente Pokémon em cartas colecionáveis, aplicando os
conhecimentos de HTML, CSS, JavaScript, consumo de API, organização de
projetos e trabalho em equipe com GitHub.
3. Tecnologias Utilizadas
● HTML5: estruturação das páginas.
● CSS3: estilização, organização dos cards e responsividade.
● JavaScript ES6: consumo da API e manipulação dos dados.
● PokéAPI: fornecimento das informações dos Pokémon.
● Git e GitHub: versionamento e colaboração.
● GitHub Projects: organização das tarefas da equipe.
4. Requisitos Funcionais (RF)
RF01 — O sistema deve apresentar uma página inicial com informações sobre o
projeto, tecnologias utilizadas e navegação para as demais páginas.
RF02 — O sistema deve possuir uma página dedicada ao elemento Fogo, exibindo
Pokémon desse tipo em cartas colecionáveis.
RF03 — O sistema deve possuir uma página dedicada ao elemento Água,
exibindo Pokémon desse tipo em cartas colecionáveis.

RF04 — O sistema deve possuir uma página dedicada ao elemento Terra/Pedra,
exibindo Pokémon desse tipo em cartas colecionáveis.
RF05 — O sistema deve possuir uma página dedicada ao elemento Planta/Grama,
exibindo Pokémon desse tipo em cartas colecionáveis.
RF06 — O sistema deve consultar a PokéAPI e obter dinamicamente as
informações dos Pokémon para preencher as cartas.
RF07 — O sistema deve apresentar pelo menos seis cartas de Pokémon em cada
página elemental.
RF08 — Cada carta deve apresentar nome, número de identificação, imagem
oficial, tipos, altura, peso e atributos principais.
RF09 — O sistema deve possuir uma página de equipe com foto, nome, função,
atribuições e link do GitHub de cada integrante.
RF10 — O sistema deve permitir a navegação entre todas as páginas por meio de
um menu comum.
RF11 — O sistema deve apresentar uma indicação visual de carregamento
enquanto busca os dados da API.
RF12 — O sistema deve informar ao usuário quando ocorrer uma falha na conexão
ou no carregamento dos dados.
5. Requisitos Não Funcionais (RNF)
RNF01 — O portal deve ser responsivo, apresentando três colunas de cartas em
computadores, duas em tablets e uma em smartphones.
RNF02 — O sistema deve utilizar HTML5 semântico, organizando corretamente os
elementos das páginas.
RNF03 — O código deve ser organizado em pastas e arquivos separados para
facilitar a manutenção e o desenvolvimento em equipe.
RNF04 — O portal deve apresentar uma identidade visual consistente, com cores
e estilos relacionados aos elementos dos Pokémon.
RNF05 — O sistema deve utilizar JavaScript assíncrono com async/await e
Promise.all para realizar o carregamento das informações da API.
6. Regras de Negócio (RN)

RN01 — Os valores de altura e peso recebidos da PokéAPI devem ser convertidos
dividindo-os por 10, apresentando altura em metros e peso em quilogramas.
RN02 — Cada página elemental deve exibir somente Pokémon pertencentes ao
tipo correspondente à categoria.
RN03 — Os nomes dos Pokémon devem ser apresentados em letras maiúsculas
para manter o padrão visual das cartas.
RN04 — Cada carta deve utilizar a imagem oficial do Pokémon disponibilizada
pela PokéAPI, quando estiver disponível.
7. Estrutura do Portal
O portal será composto por seis páginas principais:
● index.html: apresentação do projeto, objetivo, tecnologias e menu de
navegação.
● pages/fogo.html: cartas dos Pokémon do tipo Fogo.
● pages/agua.html: cartas dos Pokémon do tipo Água.
● pages/terra.html: cartas dos Pokémon do tipo Terra/Pedra.
● pages/planta.html: cartas dos Pokémon do tipo Planta/Grama.
● equipe.html: apresentação dos integrantes e suas contribuições.
8. Estrutura das Cartas Colecionáveis
As cartas serão organizadas em um padrão visual inspirado no estilo TCG,
contendo:
● Moldura com cores relacionadas ao elemento.
● Nome do Pokémon em letras maiúsculas.
● Número de identificação.
● Ilustração oficial em destaque.
● Identificação dos tipos.
● Altura e peso convertidos.
● Atributos principais, como pontos de vida (HP).
9. Descrição da Página Inicial
A página inicial do PokéCards TCG apresentará o nome e a identidade visual do
projeto, acompanhados de uma breve explicação sobre a proposta do portal e a
utilização da PokéAPI.
A página contará com um menu de navegação para acessar as categorias Fogo,
Água, Terra/Pedra, Planta/Grama e a página da equipe.

O layout será organizado de maneira clara e responsiva, facilitando a navegação e
apresentando o projeto de forma visualmente atrativa.
10. Organização e Gestão da Equipe
O desenvolvimento será organizado utilizando práticas ágeis e ferramentas de
versionamento.
As tarefas serão distribuídas entre os integrantes, registradas no GitHub Projects e
acompanhadas por meio de um quadro Kanban.
Cada integrante deverá desenvolver suas atividades em uma branch específica,
realizar commits organizados e enviar Pull Requests para revisão antes da
integração com a branch principal (main).
11. Critérios de Aceitação
O projeto será considerado concluído quando:
● As seis páginas estiverem desenvolvidas e funcionando.
● As quatro páginas elementais apresentarem pelo menos seis cartas cada.
● As informações forem obtidas dinamicamente pela PokéAPI.
● As cartas apresentarem os dados e conversões exigidos.
● O portal funcionar em computadores, tablets e smartphones.
● A navegação entre as páginas estiver funcionando.
● A página da equipe apresentar todos os integrantes e suas informações.
● O README estiver atualizado e documentado.
● Os Pull Requests tiverem sido revisados e integrados à branch main.

Integrante Função Contribuição
Isabela Rossi

Scrum Master / Líder
Técnico

Organização do repositório e
acompanhamento da equipe

Katherine e
Yago

Product Owner /
Documentador

Requisitos, documentação e
planejamento

Isabela Rossi

Desenvolvedor
Frontend

Estrutura HTML e navegação

Yago

Desenvolvedor
Frontend

Estilização CSS e cartas

Beatriz

Desenvolvedor
JavaScript

Consumo da API e renderização dos
cards

Julya

QA Tester / Code
Reviewer

Testes, revisão e validação do projeto

Projeto Integrador Final — PokéCards TCG
Desenvolvido pelos alunos do curso de Desenvolvimento de Sistemas.