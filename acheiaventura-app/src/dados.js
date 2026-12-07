// Conteúdo do app. Edite aqui para mudar cidades, rotas e fichas.
const campos = ['id', 'name', 'short', 'focus', 'rating', 'reviews', 'routes', 'points', 'size', 'route', 'mode', 'distance', 'climb', 'time', 'terrain'];
export const cidades = [
  ['nova', 'Nova Petrópolis', 'Nova Petrópolis', 'Cicloturismo & natureza', '4,8', 126, 5, 18, '42 MB', 'Rota Malakoff', 'Cicloturismo · dificuldade baixa', '21,71 km', '+414 m', '2h00', 'Estrada de terra · acesso público'],
  ['nove', 'Nova Petrópolis', '9 Colônias', 'Carro & cicloturismo', '4,9', 48, 1, 12, '64 MB', 'Rota 9 Colônias', 'Carro · Bike difícil', '38,98 km', '+1.010 m', '3h bike', '75% terra · 25% asfalto'],
  ['canela', 'Canela', 'Canela', 'Natureza & aventura', '4,9', 204, 19, 54, '72 MB', 'Volta dos Vales', 'Bike · moderada', '32,4 km', '+640 m', '3h05', 'Terra compactada e asfalto'],
  ['gramado', 'Gramado', 'Gramado', 'Sabores & experiências', '4,8', 312, 16, 72, '61 MB', 'Rota dos Pinheiros', 'Caminhada · leve', '12,2 km', '+230 m', '2h40', 'Parques e estradas locais'],
  ['sao-chico', 'São Francisco de Paula', 'São Chico', 'Campos & estradas livres', '4,9', 96, 27, 49, '83 MB', 'Campos de Cima', 'Gravel · desafiadora', '58,8 km', '+1.020 m', '5h20', 'Campos, pedra e estradas rurais'],
  ['bento', 'Bento Gonçalves', 'Bento', 'Vinhos & paisagens', '4,8', 281, 18, 67, '69 MB', 'Caminhos do Vinho', 'Bike · moderada', '41,8 km', '+690 m', '4h10', 'Paralelepípedo e interior'],
  ['cambara', 'Cambará do Sul', 'Cambará', 'Cânions & travessias', '4,9', 154, 21, 43, '92 MB', 'Travessia dos Cânions', 'Trekking · desafiadora', '18,7 km', '+510 m', '6h00', 'Campos de altitude e trilha']
].map(v => Object.fromEntries(campos.map((c, i) => [c, v[i]])));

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
export const roteiroPadrao = ['Saída · Praça das Flores', 'Estrada da Linha Imperial', 'Mirante das Araucárias', 'Casa do Colono', 'Chegada · Centro'];
