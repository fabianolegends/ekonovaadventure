// Conteúdo do app. Só entram rotas com GPX gravado em campo.
export const cidades = [
  { id: 'nova', name: 'Nova Petrópolis', short: 'Malakoff', focus: 'Cicloturismo & natureza', route: 'Rota Malakoff', mode: 'Cicloturismo · dificuldade baixa', distance: '21,71 km', climb: '+414 m', time: '2h00' },
  { id: 'nove', name: 'Nova Petrópolis', short: '9 Colônias', focus: 'Carro & cicloturismo', route: 'Rota 9 Colônias', mode: 'Carro · Bike difícil', distance: '38,98 km', climb: '+1.010 m', time: '3h bike' }
];

const A = '/acheiaventura-assets/';
export const logo = A + 'achei-aventura-logo.png';
// Só as rotas listadas aqui têm GPX e navegação.
export const fichas = {
  nova: {
    gpx: A + 'routes/malakoff.gpx', selo: 'GPX REAL VALIDADO', pontos: '503 pontos registrados', partida: 'Partida: Mukli Alfajores', tipo: 'Piloto',
    fotos: [[A + 'malakoff/araucarias.jpeg', 'Araucárias na Rota Malakoff'], [A + 'malakoff/paredao.jpg', 'Paredão Malakoff'], [A + 'malakoff/vista.jpg', 'Vista da Malakoff']],
    linhas: [['Piso', 'Estrada de terra'], ['Dificuldade', 'Baixa'], ['Tempo em movimento', '2 horas'], ['Acesso', '100% público'], ['Apoio oficial', 'Pedras do Silêncio · km 4'], ['Cobertura celular', 'Menos de 50%'], ['Melhor época', 'Ano todo']],
    alerta: ['☁ ALERTA DE NEBLINA', 'A região pode fechar rapidamente. Consulte o clima e evite iniciar sem visibilidade adequada.'],
    roteiro: ['Saída · Mukli Alfajores', 'Pedras do Silêncio · km 4', 'Estradas rurais da Malakoff', 'Trecho de baixa cobertura', 'Chegada · Mukli Alfajores']
  },
  nove: {
    gpx: A + 'routes/rota-9-colonias.gpx', selo: 'MULTIMODAL', pontos: '876 pontos registrados', partida: 'Partida: Sociedade Concórdia', tipo: 'Carro + bike',
    fotos: [[A + 'nove-colonias/linha-imperial.jpg', 'Linha Imperial'], [A + 'nove-colonias/casa.jpg', 'Arquitetura rural'], [A + 'nove-colonias/vinhedo.jpg', 'Vinhedos da rota']],
    linhas: [['Piso', '75% terra · 25% asfalto'], ['Bike', 'Difícil · cerca de 3 horas'], ['Carro', 'Cerca de 1h30'], ['Acesso', '100% público'], ['Apoio 1', 'Casa Sander · 9 Colônias'], ['Apoio 2', 'Mercado Cisne · Pinhal Alto'], ['Cobertura celular', 'Cerca de 60%'], ['Melhor época', 'Ano todo']],
    alerta: ['☁ ATENÇÃO AO CLIMA', 'Consulte as condições antes de sair. Chuva e neblina podem alterar visibilidade e piso nas estradas rurais.'],
    roteiro: ['Saída · Sociedade Concórdia', 'Casa Sander · 9 Colônias', 'Estradas rurais', 'Mercado Cisne · Pinhal Alto', 'Chegada · Sociedade Concórdia']
  }
};
