import { useState } from 'react';
import { cidades, fichas, roteiroPadrao } from './dados.js';
import { Cabecalho, Titulo, Linha, Selo, abrirNavegacao } from './comum.jsx';

export function Inicio({ city, setCityId, onMap, onTrips, onExplore, onRoute, onFinder, onHub }) {
  return <div className="tabPage">
    <Cabecalho eyebrow="Seu próximo destino" title={<>Planeje certo.<br />Vá mais longe.</>} copy="Informação de campo para escolher a aventura antes de sair de casa." />
    <div className="pageContent">
      <section className="finderCard"><span>RECOMENDAÇÃO PERSONALIZADA</span><h2>Qual aventura combina com você?</h2><p>Responda 4 perguntas rápidas e receba rotas adequadas ao seu perfil.</p><button onClick={onFinder}>DESCOBRIR MINHA ROTA <b>→</b></button></section>
      <section className="ecosystemBanner"><div><span>NOVO · ECOSSISTEMA ACHEI</span><h2>Mais segurança. Mais benefícios.</h2><p>Guardião, Copiloto, desafios e vantagens exclusivas.</p></div><button onClick={onHub}>CONHECER</button></section>
      <Titulo title="Aventuras na Serra" detail="Arraste e escolha" />
      <div className="cityScroller">{cidades.map(c => <button key={c.id} className={`cityCard city-${c.id} ${c.id === city.id ? 'selected' : ''}`} onClick={() => setCityId(c.id)}>
        <div className="landscape"><i /><b /></div>
        <div className="cityInfo"><Selo /><h3>{c.name}</h3><p>{c.focus}</p><span>★ {c.rating} · {c.reviews} avaliações</span></div>
      </button>)}</div>
      <Titulo title="Pronto para partir" />
      <section className="readyCard"><div><h3>{city.name} offline</h3><p>{city.routes} rotas com terreno, logística e pontos de apoio.</p></div><button onClick={onMap}>ABRIR MAPA</button></section>
      <Titulo title="Encontre seu caminho" />
      <div className="quickGrid">
        {[['blue', 'GPX e rotas reais', 'Pedale', onRoute], ['purple', 'Informação de campo', 'Explore', onExplore], ['terracotta', 'Paradas certas', 'Saboreie', onExplore], ['gold', 'Expedições guiadas', 'Vá junto', onTrips]]
          .map(([cor, s, t, f]) => <button key={t} className={'quick ' + cor} onClick={f}><small>{s}</small><strong>{t}</strong></button>)}
      </div>
    </div>
  </div>;
}

function Capa({ city }) {
  const f = fichas[city.id];
  return <>
    <div className={'mapGraphic ' + (city.id === 'nova' ? 'malakoffMap' : city.id === 'nove' ? 'noveMap' : '')}>
      <div className="contours" /><span className="routeLine" /><i className="pin start" /><i className="pin end" />
      <div className="mapName"><strong>{city.route}</strong><small>{city.mode} · {city.distance}</small></div>
    </div>
    {f && <div className="routePhotoStrip">{f.fotos.map(([src, alt]) => <img key={src} src={src} alt={alt} />)}</div>}
  </>;
}

export function Mapa({ city, onRoute }) {
  const f = fichas[city.id];
  return <div className="tabPage">
    <Cabecalho eyebrow={f ? 'Navegação disponível' : 'GPX em breve'} title={<>{city.route},<br />mesmo sem sinal.</>} copy="Rotas reais do piloto Achei Aventura em Nova Petrópolis." />
    <div className="pageContent">
      <Capa city={city} />
      {f && <>
        <section className="realRouteBadge"><span>{f.selo}</span><strong>{f.pontos}</strong><small>{f.partida}</small></section>
        <Titulo title="Ficha operacional" detail={f.tipo} />
        <section className="dataCard">{f.linhas.map(([l, v]) => <Linha key={l} label={l} value={v} />)}</section>
        <div className="fogAlert"><b>{f.alerta[0]}</b><p>{f.alerta[1]}</p></div>
        <a className="gpxDownload" href={f.gpx} download>↓ BAIXAR GPX ORIGINAL</a>
        <button className="solidButton" onClick={() => abrirNavegacao(city.id)}>⌖ NAVEGAR E BAIXAR PARA OFFLINE</button>
      </>}
      <button className="routeButton" onClick={onRoute}>VER DETALHES DA ROTA <b>→</b></button>
    </div>
  </div>;
}

export function Rota({ city, onBack, onRate }) {
  const f = fichas[city.id];
  const roteiro = f?.roteiro ?? roteiroPadrao;
  return <div className={`routePage route-${city.id}`}>
    <header className="routeHeader">
      <button className="backButton" onClick={onBack}>‹</button>
      <span className="eyebrow">Informação verificada · em campo</span><h1>{city.route}</h1><p>{city.name} · {city.mode}</p>
      <div className="routeStats">{[[city.distance, 'Distância'], [city.climb, 'Elevação'], [city.time, 'Estimativa']].map(([v, l]) => <div key={l}><strong>{v}</strong><small>{l}</small></div>)}</div>
    </header>
    <div className="pageContent">
      <section className="trustCard"><div className="trustScore"><strong>92</strong><small>/100</small></div><div><span>ÍNDICE ACHEI DE CONFIABILIDADE</span><h3>Excelente para explorar</h3><p>Verificada há 8 dias · 94% de conclusão</p></div></section>
      <div className="trustMetrics"><span><b>✓</b>Sinalização</span><span><b>✓</b>Segurança</span><span><b>!</b>Sinal baixo</span></div>
      <div className="warning">Rota revisada pela Achei Aventura. Confira riscos, condições locais e equipamentos recomendados antes de sair.</div>
      <section className="copilotCard"><span>✦ COPILOTO ACHEI</span><h3>Seu briefing está pronto</h3>
        <div><p><b>Clima</b> 16–22 °C · sem chuva</p><p><b>Saída ideal</b> entre 7h e 9h</p><p><b>Levar</b> 1,5 L de água, corta-vento e kit reparo</p></div>
        <button onClick={() => alert('Checklist salvo no Passaporte. O Copiloto acompanhará horário, clima e saída da rota.')}>SALVAR CHECKLIST</button></section>
      {f ? <button className="mainButton routeStart" onClick={() => abrirNavegacao(city.id)}>ABRIR NAVEGAÇÃO GPS <b>⌖</b></button>
        : <div className="warning">Esta rota ainda não tem GPX para navegar.</div>}
      <Titulo title="Informações essenciais" />
      <section className="dataCard"><Linha label="Terreno" value={city.terrain} /><Linha label="Melhor período" value="Abril a novembro" /><Linha label="Pontos de apoio" value="3 parceiros" /><Linha label="Sinal de celular" value="Baixo em 42%" /></section>
      <Titulo title="Roteiro demonstrativo" />
      <div className="timeline">{roteiro.map((p, i) => <div key={p}><i>{i + 1}</i><span><strong>{p}</strong><small>{i === 0 ? 'Briefing e checagem' : i === 2 ? 'Vista panorâmica e água' : i === 3 ? 'Apoio, banheiro e produtos locais' : 'Trecho sinalizado no mapa'}</small></span></div>)}</div>
      <button className="solidButton" onClick={onRate}>AVALIAR ESTA ROTA</button>
    </div>
  </div>;
}

export function Explorar({ city, onRate }) {
  return <div className="tabPage">
    <Cabecalho eyebrow={`${city.name} em campo`} title={<>Mais certeza.<br />Melhor aventura.</>} copy="Parceiros com Selo Achei e avaliações de quem realmente viveu a experiência." />
    <div className="pageContent">
      <Titulo title="Onde parar bem" detail="Filtros" />
      <div className="partnerList">{[['⌂', 'Bike Friendly', 'Hotel Petrópolis', 'Bicicletário seguro e café cedo', '4,9'], ['☕', 'Gastronomia Local', 'Casa do Colono', 'Produtos regionais e apoio de rota', '4,8'], ['♧', 'Experiência Real', 'Sítio da Montanha', 'Visita guiada e produção local', '4,7']]
        .map(([i, s, n, d, r]) => <article key={n} className="partner"><span className="partnerIcon">{i}</span><div><Selo>{s}</Selo><h3>{n}</h3><p>{d}</p></div><strong>★ {r}</strong></article>)}</div>
      <div className="warning">O Selo Achei segue critérios técnicos. Avaliações são liberadas após check-in, compra, reserva ou conclusão de uma rota.</div>
      <button className="solidButton" onClick={onRate}>AVALIAR {city.name.toUpperCase()}</button>
    </div>
  </div>;
}

export function Trips() {
  return <div className="tabPage">
    <Cabecalho eyebrow="Expedições Achei Aventura" title={<>Vá com quem<br />conhece o caminho.</>} copy="Grupos pequenos, logística acertada e informação real para viver a jornada com segurança." />
    <div className="pageContent">
      <article className="tripCard"><div className="tripVisual"><span>EXPEDIÇÃO · SERRA GAÚCHA</span><i /><b /></div>
        <div className="tripCopy"><small>12 a 14 de setembro · 12 pessoas</small><h2>Serra em Movimento</h2><p>Dois dias entre Nova Petrópolis, Canela e Gramado: estradas, sabores e hospedagens que valem a viagem.</p>
          <div><strong>A partir de R$ 1.490</strong><button onClick={() => alert('Fluxo de reserva demonstrativo. O pagamento será integrado na versão beta.')}>VER EXPEDIÇÃO</button></div></div></article>
      <Titulo title="O que está incluído" />
      <section className="dataCard"><Linha label="Grupo" value="Até 12 pessoas" /><Linha label="Hospedagem" value="Parceiros verificados" /><Linha label="Navegação" value="Mapas offline" /><Linha label="Suporte" value="Equipe Achei" /></section>
    </div>
  </div>;
}

export function Finder({ onClose, onChoose }) {
  const [passo, setPasso] = useState(0);
  const [r, setR] = useState({});
  const rec = cidades.find(c => c.id === (r.vibe === 'wild' || r.level === 'hard' ? 'cambara' : r.vibe === 'food' ? 'bento' : r.activity === 'walk' ? 'gramado' : 'nova'));
  const perguntas = [
    ['activity', 'Como você quer explorar?', [['bike', 'Pedalando'], ['walk', 'Caminhando'], ['either', 'Tanto faz']]],
    ['level', 'Como está seu preparo?', [['easy', 'Quero algo tranquilo'], ['medium', 'Tenho bom preparo'], ['hard', 'Quero desafio']]],
    ['time', 'Quanto tempo você tem?', [['short', 'Até 3 horas'], ['day', 'Meio dia'], ['long', 'Dia inteiro']]],
    ['vibe', 'O que mais importa?', [['nature', 'Natureza e paisagem'], ['food', 'Cultura e gastronomia'], ['wild', 'Aventura e isolamento']]]];
  const [chave, titulo, opcoes] = perguntas[Math.min(passo, 3)];
  return <div className="finderShade"><section className="finderFlow">
    <button className="modalClose" onClick={onClose}>×</button>
    {passo < 4 ? <>
      <span className="eyebrow dark">Seu perfil · {passo + 1} de 4</span>
      <div className="quizProgress"><i style={{ width: 25 * (passo + 1) + '%' }} /></div>
      <h2>{titulo}</h2>
      <div className="answerList">{opcoes.map(([v, t]) => <button key={v} onClick={() => { setR({ ...r, [chave]: v }); setPasso(passo + 1); }}>{t}<b>→</b></button>)}</div>
      {passo > 0 && <button className="quizBack" onClick={() => setPasso(passo - 1)}>‹ Voltar</button>}
    </> : <>
      <span className="match">92% COMPATÍVEL</span><h2>Encontramos sua próxima aventura.</h2>
      <div className="resultRoute"><Selo>Recomendado para você</Selo><h3>{rec.route}</h3><p>{rec.name} · {rec.mode}</p><div><strong>{rec.distance}</strong><strong>{rec.climb}</strong><strong>{rec.time}</strong></div></div>
      <p className="why"><b>Por que combina:</b> seu perfil indica preferência por {r.vibe === 'food' ? 'cultura e sabores' : r.vibe === 'wild' ? 'desafio e natureza preservada' : 'paisagens, ritmo equilibrado e boa estrutura'}.</p>
      <button className="solidButton" onClick={() => onChoose(rec.id)}>VER ROTA RECOMENDADA</button>
      <button className="quizBack" onClick={() => setPasso(0)}>Refazer respostas</button>
    </>}
  </section></div>;
}
