import { useState } from 'react';
import { Cabecalho, Titulo, Linha, Selo, Marca } from './comum.jsx';

const posts = [
  { id: 'ana', initials: 'AM', name: 'Ana Martins', level: 'Desbravadora · Nv. 18', place: 'Cambará do Sul', route: 'Travessia dos Cânions', text: 'Vento forte no trecho final, mas a sinalização estava perfeita. Água no km 11.', stats: '18,7 km · +510 m · 5h48', likes: 128, comentarios: 18 },
  { id: 'leo', initials: 'LR', name: 'Leonardo Reis', level: 'Explorador · Nv. 9', place: 'Nova Petrópolis', route: 'Rota das Araucárias', text: 'Primeiro pedal longo concluído! O ponto de apoio da Linha Imperial salvou o dia.', stats: '39,6 km · +780 m · 3h36', likes: 74, comentarios: 9 }];

export function Social({ recentRoute, points }) {
  const [aba, setAba] = useState('feed');
  const [curtidas, setCurtidas] = useState([]);
  const [seguindo, setSeguindo] = useState(false);
  return <div className="tabPage socialPage">
    <Cabecalho eyebrow="Comunidade Achei" title={<>A aventura<br />continua aqui.</>} copy="Rotas reais, relatos úteis e conquistas verificadas por GPS." />
    <div className="socialTabs">{[['feed', 'COMUNIDADE'], ['ranking', 'RANKINGS']].map(([k, t]) => <button key={k} className={aba === k ? 'active' : ''} onClick={() => setAba(k)}>{t}</button>)}</div>
    <div className="pageContent socialContent">{aba === 'feed' ? <>
      <div className="stories">{[['FS', 'Você'], ['AM', 'Ana'], ['LR', 'Leo'], ['CM', 'Clara'], ['RB', 'Rafael']].map(([i, n], k) => <div key={n}><i className={k === 0 ? 'you' : ''}>{i}</i><small>{n}</small></div>)}</div>
      {recentRoute && <article className="newAchievement"><span>+100 PONTOS</span><h3>Nova conquista desbloqueada!</h3><p>Você concluiu {recentRoute}. A atividade foi adicionada ao seu Passaporte.</p></article>}
      <button className="shareBox">＋ Compartilhe uma rota, foto ou dica</button>
      {posts.map(p => <article key={p.id} className="socialPost">
        <header><i>{p.initials}</i><div><strong>{p.name}</strong><small>{p.level} · {p.place}</small></div>{p.id === 'ana' && <button onClick={() => setSeguindo(!seguindo)}>{seguindo ? 'Seguindo' : 'Seguir'}</button>}</header>
        <div className={`postPhoto photo-${p.id}`}><span>✓ ATIVIDADE VERIFICADA</span><b>{p.route}</b></div>
        <div className="postBody"><div className="postStats">⌖ {p.stats}</div><p><strong>{p.name.split(' ')[0]}</strong> {p.text}</p>
          <div className="postActions">
            <button className={curtidas.includes(p.id) ? 'liked' : ''} onClick={() => setCurtidas(curtidas.includes(p.id) ? curtidas.filter(x => x !== p.id) : [...curtidas, p.id])}>♥ {p.likes + (curtidas.includes(p.id) ? 1 : 0)}</button>
            <button>◯ {p.comentarios}</button><button>↗ Compartilhar</button>
          </div></div>
      </article>)}
    </> : <Ranking points={points} />}</div>
  </div>;
}

const rankings = {
  sport: [['1', 'AM', 'Ana Martins', '1.842 km'], ['2', 'RB', 'Rafael Bittencourt', '1.506 km'], ['12', 'FS', 'Fabiano', '486 km']],
  community: [['1', 'CM', 'Clara Melo', '238 contribuições'], ['2', 'AM', 'Ana Martins', '194 contribuições'], ['8', 'FS', 'Fabiano', '72 contribuições']],
  experience: [['1', 'LR', 'Leonardo Reis', '28 destinos'], ['2', 'CM', 'Clara Melo', '24 destinos'], ['15', 'FS', 'Fabiano', '6 destinos']]
};
function Ranking({ points }) {
  const [tipo, setTipo] = useState('sport');
  return <>
    <div className="rankKinds">{[['sport', 'ESPORTIVO'], ['community', 'COMUNIDADE'], ['experience', 'EXPERIÊNCIAS']].map(([k, t]) => <button key={k} className={tipo === k ? 'active' : ''} onClick={() => setTipo(k)}>{t}</button>)}</div>
    <div className="rankHero"><small>SUA TEMPORADA</small><strong>{points} pontos</strong><p>Você está entre os 18% mais ativos da Serra Gaúcha.</p></div>
    <div className="rankList">{rankings[tipo].map(([pos, i, n, v], k) => <div key={i} className={i === 'FS' ? 'me' : ''}><b>{pos}</b><i>{i}</i><span><strong>{n}</strong><small>{k === 0 ? 'Lenda Achei' : 'Explorador em campo'}</small></span><em>{v}</em></div>)}</div>
    <p className="rankRule">Rankings contabilizam somente rotas por GPS, avaliações verificadas, reservas e check-ins confirmados.</p>
  </>;
}

export function Perfil({ onExplore, points, completed, recentRoute }) {
  return <div className="tabPage">
    <Cabecalho eyebrow="Passaporte Achei" title={<>Sua história,<br />em movimento.</>} copy="Tudo que você explorou, avaliou e viveu fica registrado aqui." />
    <div className="pageContent">
      <div className="passport"><div className="profileAvatar">FS<i>✓</i></div><div><h2>Fabiano</h2><p>@fabianoemcampo · desde 2026</p><Selo>Explorador em campo</Selo></div></div>
      <div className="level"><strong>{points} pontos</strong><span>Próximo nível: Aventureiro</span><div><i style={{ width: `${Math.min(100, Math.round(points % 1000 / 10))}%` }} /></div><small>{1000 - points % 1000} pontos para o próximo nível</small></div>
      <div className="profileNumbers">{[[completed, 'rotas'], ['486', 'km'], ['6', 'destinos'], ['7', 'selos']].map(([v, l]) => <div key={l}><strong>{v}</strong><small>{l}</small></div>)}</div>
      <Titulo title="Seus selos" detail="Ver todos" />
      <div className="badges">{[['⌖', 'Primeira Rota'], ['△', 'Serra Gaúcha'], ['♧', 'Natureza'], ['★', 'Avaliador']].map(([i, t]) => <div key={t}><i>{i}</i><small>{t}</small></div>)}</div>
      <Titulo title="Histórico verificado" detail="Passaporte" />
      <div className="history">{[['✓', recentRoute || 'Rota das Araucárias', `${recentRoute ? 'Concluída' : '12 jul 2026'} · GPS verificado`, '+100'], ['⌂', 'Hotel Petrópolis', 'Check-in confirmado · Nova Petrópolis', '+30'], ['★', 'Casa do Colono', 'Avaliação útil · 4,8 estrelas', '+20']]
        .map(([i, t, s, p]) => <article key={i}><i>{i}</i><div><strong>{t}</strong><small>{s}</small></div><b>{p}</b></article>)}</div>
      <button className="solidButton" onClick={onExplore}>ENCONTRAR NOVAS AVENTURAS</button>
    </div>
  </div>;
}

export function Hub({ onClose }) {
  const [aba, setAba] = useState('premium');
  const [guardiao, setGuardiao] = useState(false);
  const [desafio, setDesafio] = useState(false);
  return <div className="hubShade"><section className="hub">
    <header><button onClick={onClose}>‹</button><Marca /><span>ECOSSISTEMA</span></header>
    <nav>{[['premium', 'Premium'], ['guardian', 'Guardião'], ['challenge', 'Desafios'], ['business', 'Negócios']].map(([k, t]) => <button key={k} className={aba === k ? 'active' : ''} onClick={() => setAba(k)}>{t}</button>)}</nav>
    <div className="hubBody">
      {aba === 'premium' && <>
        <span className="hubKicker">ACHEI PREMIUM</span><h1>Aventura completa,<br />dentro e fora do sinal.</h1><p className="hubLead">Rotas offline, GPS veicular, Copiloto, Guardião e vantagens em parceiros.</p>
        <div className="price"><strong>R$ 19,90</strong><small>/mês</small><span>ou R$ 179/ano</span></div>
        <div className="benefits">{['Mapas e rotas offline ilimitados', 'Copiloto com briefing e checklist', 'Modo Guardião para familiares', 'Descontos em parceiros verificados', 'Histórico e Passaporte completos'].map(b => <p key={b}><b>✓</b>{b}</p>)}</div>
        <button className="hubPrimary" onClick={() => alert('Fluxo de assinatura demonstrativo.')}>TESTAR 7 DIAS GRÁTIS</button>
        <button className="dayPass">PASSE DE VIAGEM · 7 DIAS · R$ 29,90</button>
      </>}
      {aba === 'guardian' && <>
        <span className="hubKicker">MODO GUARDIÃO</span><h1>Alguém acompanha.<br />Você explora.</h1><p className="hubLead">Compartilhe o plano, horário de retorno e último ponto sincronizado.</p>
        <div className={'guardianMap ' + (guardiao ? 'active' : '')}><i>▲</i><span>Rota das Araucárias</span><b>{guardiao ? 'COMPARTILHAMENTO ATIVO' : 'PRONTO PARA ATIVAR'}</b></div>
        <section className="guardianInfo"><Linha label="Guardião" value="Cristiane · WhatsApp" /><Linha label="Saída prevista" value="08:00" /><Linha label="Retorno previsto" value="12:30" /><Linha label="Alerta de atraso" value="30 minutos" /></section>
        <button className="hubPrimary" onClick={() => setGuardiao(!guardiao)}>{guardiao ? '✓ GUARDIÃO ATIVADO' : 'ATIVAR E COMPARTILHAR'}</button>
        <small className="safetyCopy">Demonstração: nada é enviado. Não substitui serviços profissionais de emergência.</small>
      </>}
      {aba === 'challenge' && <>
        <span className="hubKicker">TEMPORADA DE INVERNO</span><h1>Explore. Complete.<br />Desbloqueie.</h1><p className="hubLead">Desafios transformam destinos em jornadas e geram benefícios reais.</p>
        <article className="challengeCard"><span>DESAFIO PATROCINADO</span><h2>Circuito das Araucárias</h2><p>Complete 3 rotas em Nova Petrópolis até 30 de setembro.</p><div className="challengeProgress"><i style={{ width: desafio ? '34%' : '0%' }} /></div><small>{desafio ? '1 de 3 rotas concluídas' : 'Prêmio: selo + café colonial para 2'}</small></article>
        <div className="rewardGrid">{[['500', 'pontos extras'], ['12', 'parceiros'], ['286', 'participantes']].map(([v, l]) => <div key={l}><b>{v}</b><small>{l}</small></div>)}</div>
        <button className="hubPrimary" onClick={() => setDesafio(true)}>{desafio ? '✓ DESAFIO INICIADO' : 'PARTICIPAR DO DESAFIO'}</button>
      </>}
      {aba === 'business' && <>
        <span className="hubKicker">DESTINO INTELIGENTE</span><h1>O turismo visto<br />em movimento.</h1><p className="hubLead">Demonstração do painel para parceiros, associações e gestores públicos.</p>
        <div className="dashNumbers"><div><small>AVENTUREIROS</small><strong>1.284</strong><span>+18% no mês</span></div><div><small>CHECK-INS</small><strong>836</strong><span>65% conversão</span></div></div>
        <div className="flowChart"><span>Fluxo semanal</span>{[42, 58, 47, 76, 91, 84, 64].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
        <section className="guardianInfo"><Linha label="Rota mais acessada" value="Araucárias" /><Linha label="Permanência média" value="2,4 dias" /><Linha label="Avaliação do destino" value="4,8 ★" /><Linha label="Receita atribuída" value="R$ 86 mil" /></section>
        <button className="hubPrimary" onClick={() => alert('Solicitação de demonstração registrada.')}>SOLICITAR APRESENTAÇÃO B2B</button>
      </>}
    </div>
  </section></div>;
}
