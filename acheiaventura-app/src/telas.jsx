import { cidades, fichas } from './dados.js';
import { Cabecalho, Titulo, Linha, Selo, abrirNavegacao, abrirSite } from './comum.jsx';

export function Inicio({ city, onEscolher, onViagens }) {
  return <div className="tabPage">
    <Cabecalho eyebrow="Seu próximo destino" title={<>Planeje certo.<br />Vá mais longe.</>} copy="Informação de campo para escolher a aventura antes de sair de casa." />
    <div className="pageContent">
      <Titulo title="Rotas com navegação" detail="Funcionam sem sinal" />
      <div className="cityScroller">{cidades.map(c => <button key={c.id} className={`cityCard city-${c.id} ${c.id === city.id ? 'selected' : ''}`} onClick={() => onEscolher(c.id)}>
        <div className="landscape" style={{ background: `url(${fichas[c.id].fotos[0][0]}) center/cover` }} />
        <div className="cityInfo"><Selo>GPX em campo</Selo><h3>{c.route}</h3><p>{c.focus}</p><span>{c.distance} · {c.climb}</span></div>
      </button>)}</div>
      <Titulo title="Expedições guiadas" />
      <section className="readyCard"><div><h3>Vá com a Ekonova</h3><p>Caminhada, trekking e cicloturismo em grupos pequenos.</p></div><button onClick={onViagens}>VER VIAGENS</button></section>
    </div>
  </div>;
}

export function Mapa({ city, onEscolher, onRoute }) {
  const f = fichas[city.id];
  return <div className="tabPage">
    <Cabecalho eyebrow="Navegação disponível" title={<>{city.route},<br />mesmo sem sinal.</>} copy="Rotas do piloto Achei Aventura em Nova Petrópolis." />
    <div className="pageContent">
      <div className="answerList">{cidades.filter(c => c.id !== city.id).map(c => <button key={c.id} onClick={() => onEscolher(c.id)}>Ver {c.route}<b>→</b></button>)}</div>
      <div className="routePhotoStrip">{f.fotos.map(([src, alt]) => <img key={src} src={src} alt={alt} />)}</div>
      <section className="realRouteBadge"><span>{f.selo}</span><strong>{f.pontos}</strong><small>{f.partida}</small></section>
      <button className="solidButton" onClick={() => abrirNavegacao(city.id)}>⌖ ABRIR NAVEGAÇÃO GPS</button>
      <Titulo title="Ficha operacional" detail={f.tipo} />
      <section className="dataCard">{f.linhas.map(([l, v]) => <Linha key={l} label={l} value={v} />)}</section>
      <div className="fogAlert"><b>{f.alerta[0]}</b><p>{f.alerta[1]}</p></div>
      <button className="routeButton" onClick={onRoute}>VER ROTEIRO DA ROTA <b>→</b></button>
    </div>
  </div>;
}

export function Rota({ city, onBack }) {
  const f = fichas[city.id];
  return <div className={`routePage route-${city.id}`}>
    <header className="routeHeader">
      <button className="backButton" onClick={onBack}>‹</button>
      <span className="eyebrow">Informação de campo</span><h1>{city.route}</h1><p>{city.name} · {city.mode}</p>
      <div className="routeStats">{[[city.distance, 'Distância'], [city.climb, 'Elevação'], [city.time, 'Estimativa']].map(([v, l]) => <div key={l}><strong>{v}</strong><small>{l}</small></div>)}</div>
    </header>
    <div className="pageContent">
      <div className="warning">Confira o clima, as condições locais e o seu equipamento antes de sair. O GPS é um apoio e não substitui atenção ao terreno.</div>
      <button className="mainButton routeStart" onClick={() => abrirNavegacao(city.id)}>ABRIR NAVEGAÇÃO GPS <b>⌖</b></button>
      <Titulo title="Pontos do caminho" />
      <div className="timeline">{f.roteiro.map((p, i) => <div key={p}><i>{i + 1}</i><span><strong>{p}</strong></span></div>)}</div>
    </div>
  </div>;
}

export function Viagens() {
  return <div className="tabPage">
    <Cabecalho eyebrow="Expedições Ekonova" title={<>Vá com quem<br />conhece o caminho.</>} copy="Grupos pequenos, logística acertada e apoio especializado." />
    <div className="pageContent">
      <Titulo title="Escolha como explorar" />
      <button className="routeButton" onClick={() => abrirSite('/bike')}>CICLOTURISMO <b>→</b></button>
      <button className="routeButton" onClick={() => abrirSite('/hiking')}>CAMINHADA E TREKKING <b>→</b></button>
      <button className="routeButton" onClick={() => abrirSite('/contato')}>FALAR COM A EQUIPE <b>→</b></button>
    </div>
  </div>;
}

export function Perfil({ feitas }) {
  return <div className="tabPage">
    <Cabecalho eyebrow="Minha conta" title={<>Sua viagem,<br />em um lugar.</>} copy="Clientes Ekonova consultam reservas, pagamentos e documentos." />
    <div className="pageContent">
      <button className="mainButton" onClick={() => abrirSite('/minha-area')}>ENTRAR NA MINHA ÁREA <b>→</b></button>
      <Titulo title="Rotas concluídas" detail="Neste aparelho" />
      <section className="dataCard">{feitas.length ? feitas.map(id => { const c = cidades.find(c => c.id === id); return c && <Linha key={id} label={c.route} value={c.distance} />; })
        : <Linha label="Nenhuma ainda" value="Complete uma rota com o GPS" />}</section>
      <Titulo title="Conta e privacidade" />
      <button className="outlineButton" onClick={() => abrirSite('/privacidade')}>Política de privacidade</button>
      <button className="outlineButton" onClick={() => abrirSite('/minha-area/excluir-conta')}>Excluir minha conta</button>
    </div>
  </div>;
}
