let cardContainer = document.querySelector('.card-container');
let campoBusca = document.querySelector("header input");
let dados = [
  {
    "nome": "Quem é Lorena?",
    "descricao": "Lorena Barbosa, 27 anos, brasileira, solteira, natural de Itabuna, Bahia. Filha de Paty, Erenaldo e irmã de Leo, mora atualmente em Camaçari, com Silas, seu comapanheiro, Lorena é dedicada a família, apaixonada por gatos e gastronomia, seus hobbies são assistir animes, jogos online e fazer lives em uma plataforma de stream. Lorena sempre amo conhecer o mundo e aprender, hoje ela esta cursando gestão de projetos e é aspirante a desenvolvedora web, este site foi criado por ela, através da Alura, uma oportuinidade que ela agarrou e descobriu uma nova nova paixão, venha conhecê-la um pouco mais, através do seu portifólio digital.",
    "data_criacao": "1998-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["projeto", "portifólio", "desenvolvimento web"]
  },
  {
    "nome": "Habilidades em tecnologia",
    "descricao": "Com habilidades em HTML, CSS, JavaScript, React, Node.js, google workspace, analise de dados, Lorena está sempre pronta para enfrentar novos desafios no desenvolvimento web.",
    "data_criacao": "2025-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["tecnologia", "desenvolvimento web", "frontend"]
  },
  {
    "nome": "Habilidades pessoais",
    "descricao": "Liderança, comunicação, trabalho em equipe, organização, gestão de projetos, gestão de pessoas, gestão de tempo e gestão de equipes.",
    "data_criacao": "2025-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["soft skills"]
  },
  {
    "nome": "Formação Acadêmica",
    "descricao": "Do ensino médio à cursos profissionalizantes.",
    "data_criacao": "2016-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["educação"]
  },
  {
    "nome": "Colegio Estadual Evaristo da Veiga",
    "descricao": "Onde Lorena concluiu o ensino médio, desenvolvendo habilidades essenciais para sua jornada acadêmica e profissional.",
    "data_criacao": "2016-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["educação", "ensino médio"]
  },
  {
    "nome": "Universidade Cruzeiro do Sul",
    "descricao": "Lorena iniciou a sua jornada em Comunicação Social Publicidade e Propaganda e se aprofundou na àrea de tecnologia e comunicação e se apaixonou.",
    "data_criacao": "2024-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["educação", "ensino superior", "publicidade"]
  },
  {
    "nome": "Cursos Complementares",
    "descricao": "Cursos que especificaram seu cinhecimento em diversas áreas, aprimorando suas habilidades técnicas e pessoais.",
    "data_criacao": "2025-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["educação", "cursos"]
  },
  {
    "nome": "Texto que Vende",
    "descricao": "O curso de copywritimg a ensinou a encontrar a melhor forma de se comunicar com o público de forma assertiva e conhecê-los através a analise de dados, gerados através da leitura de parâmentros e ferramentas de prospecção e vendas.",
    "data_criacao": "2021-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["curso", "copywriting", "marketing"]
  },
  {
    "nome": "Desing Thinking",
    "descricao": "Na Universidade Cruzeiro do Sul, Lorena teve acesso a cursos livres e complememtares, onde o Design thinking a arrematou, por ser uma pessoa pratica de pensamento lógico, se indentificou com o curso que ensina resolução de problemas e prevenção.",
    "data_criacao": "2021-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["curso", "design thinking", "ux"]
  },
  {
    "nome": "Liderança e Gestão de Equipes",
    "descricao": "O curso de Liderança a tornou mais confiante e ciente do impacto que tem na vida das pessoas ao seu redor.",
    "data_criacao": "2021-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["curso", "liderança", "gestão"]
  },
  {
    "nome": "Idiomas",
    "descricao": "Inglês avançado e Espanhol intermediário.",
    "data_criacao": "2016-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["idiomas"]
  },
  {
    "nome": "Experiências Profissionais",
    "descricao": "Onde Lorena adquiriu experiência prática em diversas áreas.",
    "data_criacao": "2025-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["experiência"]
  },
  {
    "nome": "Manutec",
    "descricao": "Auxiliar administrativo, emitia notas fiscais, orçamentos, atendimento ao cliente ,relatório e organização de documentos e arquivos",
    "data_criacao": "2021-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["experiência", "administrativo"]
  },
  {
    "nome": "Vale do Dendê",
    "descricao": "Estágio em marketing digital, criação de conteúdo para redes sociais, planejamento de campanhas, análise de métricas e suporte em estratégias de marketing.",
    "data_criacao": "2022-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["experiência", "marketing digital", "estágio"]
  },
  {
    "nome": "Vale do Dendê",
    "descricao": "Assistente de eventos, organização de eventos corporativos, coordenação de fornecedores, atendimento aos participantes e suporte logístico, atendimento ao público e visita guiada para visitantes naciuonais e internacionais.",
    "data_criacao": "2024-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["experiência", "eventos"]
  },
  {
    "nome": "Vale do Dendê",
    "descricao": "Assistente Administrativo, gestão do projeto de Aceleração de Negócios da Economia Criativa, apoio na elaboração de relatórios, controle de cronogramas e comunicação com parceiros.",
    "data_criacao": "2025-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["experiência", "administrativo", "projetos"]
  },
  {
    "nome": "Projetos profissionais",
    "descricao": "Onde Lorena aplicou seus conhecimentos em projetos reais.",
    "data_criacao": "2025-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["projetos"]
  },
  {
    "nome": "Coordenadora do credenciamento do Festival Afrofuturismo - Vale do Dendê",
    "descricao": "Responsável pelo credenciamento de participantes, organização de listas e suporte logístico durante o evento.",
    "data_criacao": "2024-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["projeto", "evento", "coordenação"]
  },
  {
    "nome": "Curso de inglês da Voxy - Vale do Dendê",
    "descricao": "Criou um encontro mensal para praticar conversação em inglês com os colaboradores da Vale do Dendê e  alunos do curso para melhorara as habilidades de comunicação e conversação em inglês, trazendo conforto, dinâmica e diversão",
    "data_criacao": "2024-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["projeto", "idiomas", "inglês"]
  },
  {
    "nome": "Sobre Lorena",
    "descricao": "Hoje, Lorena está em busca de novos desafios, se aprofundando em tecnologia e desenvolvimento web, pronta para contribuir com suas habilidades e paixão em projetos inovadores.",
    "data_criacao": "2025-01-01",
    "link": "https://docs.google.com/document/d/1-1aRBkNw4GirdfuQbFuzEwK9fu7P_4EFoxUKoGctWdA/edit?usp=sharing",
    "tags": ["sobre", "desenvolvimento web"]
  }
];


// Função de busca
function iniciarBusca() {
    const termoBusca = document.querySelector('input[type="text"]').value.toLowerCase();
    const resultados = dados.filter(item => 
        item.nome.toLowerCase().includes(termoBusca) || 
        item.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(resultados);
}

function renderizarCards(items) {
    cardContainer.innerHTML = ''; // Limpa o container antes de renderizar
    for (let item of items) {
        let article = document.createElement('article');
        article.classList.add('card');
        let ano = new Date(item.data_criacao).getFullYear();
        article.innerHTML = `
            <h2>${item.nome}</h2>
            <p>${ano}</p>
            <p>${item.descricao}</p>
            <a href="${item.link}" target="_blank">Leia mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

// Carrega os dados quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    carregarDados();
    
    const input = document.querySelector('input[type="text"]');
    const botaoBusca = document.querySelector('#botao-busca');

    botaoBusca.addEventListener('click', () => {
        iniciarBusca();
    });

    input.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            iniciarBusca();
        }
    });
});