import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { cidades } from './dados.js';
import { Marca, useSalvo } from './comum.jsx';
import { Inicio, Mapa, Rota, Explorar, Trips, Finder } from './telas.jsx';
import { Social, Perfil, Hub } from './social.jsx';

const menu = [['home', '⌂', 'Início'], ['map', '⌖', 'Mapa'], ['explore', '◇', 'Explorar'], ['social', '♧', 'Social'], ['trips', '✦', 'Trips'], ['profile', '◉', 'Perfil']];

function App() {
  const [dentro, setDentro] = useSalvo('entrou', false);
  const [aba, setAba] = useSalvo('aba', 'home');
  const [cidadeId, setCidadeId] = useSalvo('cidade', 'nova');
  const [naRota, setNaRota] = useSalvo('naRota', false);
  const [passaporte, setPassaporte] = useSalvo('passaporte', { pontos: 680, rotas: 4, ultima: null, feitas: [] });
  const [avaliando, setAvaliando] = useState(false);
  const [estrelas, setEstrelas] = useState(0);
  const [finder, setFinder] = useState(false);
  const [hub, setHub] = useState(false);
  const city = cidades.find(c => c.id === cidadeId) ?? cidades[0];
  const ir = a => { setNaRota(false); setAba(a); window.scrollTo({ top: 0 }); };

  // A navegação avisa quando uma rota é concluída por GPS; os pontos entram uma vez por rota.
  useEffect(() => {
    const conferir = () => {
      let id;
      try { id = localStorage.getItem('achei.concluida'); localStorage.removeItem('achei.concluida'); } catch { return; }
      const c = cidades.find(c => c.id === id);
      if (c) setPassaporte(p => p.feitas.includes(id) ? p : { pontos: p.pontos + 100, rotas: p.rotas + 1, ultima: c.route, feitas: [...p.feitas, id] });
    };
    conferir();
    addEventListener('pageshow', conferir);
    return () => removeEventListener('pageshow', conferir);
  }, []);

  if (!dentro) return <main className="appShell cover">
    <div className="topography" /><Marca /><div className="coverSpacer" />
    <span className="coverKicker">Serra Gaúcha · informação em campo</span><h1>Aventura<br />sem achismo.</h1>
    <p>Expedições reais e informação confiável: rotas, GPX, custos, riscos e melhores épocas.</p>
    <div className="cityPills">{cidades.map(c => <span key={c.id}>{c.short}</span>)}</div>
    <button className="mainButton" onClick={() => setDentro(true)}>ENCONTRAR SUA AVENTURA <b>→</b></button>
    <small className="coverFoot">rotas offline · informação verificada · experiências reais</small>
  </main>;

  const avaliar = () => { setEstrelas(0); setAvaliando(true); };
  return <main className="appShell">
    {naRota ? <Rota city={city} onBack={() => setNaRota(false)} onRate={avaliar} /> : <>
      {aba === 'home' && <Inicio city={city} setCityId={setCidadeId} onMap={() => ir('map')} onTrips={() => ir('trips')} onExplore={() => ir('explore')} onRoute={() => setNaRota(true)} onFinder={() => setFinder(true)} onHub={() => setHub(true)} />}
      {aba === 'map' && <Mapa city={city} onRoute={() => setNaRota(true)} />}
      {aba === 'explore' && <Explorar city={city} onRate={avaliar} />}
      {aba === 'social' && <Social recentRoute={passaporte.ultima} points={passaporte.pontos} />}
      {aba === 'trips' && <Trips />}
      {aba === 'profile' && <Perfil onExplore={() => ir('home')} points={passaporte.pontos} completed={passaporte.rotas} recentRoute={passaporte.ultima} />}
      <nav className="bottomNav" aria-label="Navegação principal">{menu.map(([k, i, t]) => <button key={k} className={aba === k ? 'active' : ''} onClick={() => ir(k)}><span>{i}</span><small>{t}</small></button>)}</nav>
    </>}
    {avaliando && <div className="modalShade" onClick={() => setAvaliando(false)}><section className="ratingModal" onClick={e => e.stopPropagation()}>
      <button className="modalClose" onClick={() => setAvaliando(false)}>×</button>
      <span className="eyebrow dark">Avaliação em campo</span><h2>Como foi sua experiência?</h2><p>Sua opinião ajuda outros aventureiros a decidirem melhor antes de ir.</p>
      <div className="stars">{[1, 2, 3, 4, 5].map(n => <button key={n} className={n <= estrelas ? 'chosen' : ''} onClick={() => setEstrelas(n)}>★</button>)}</div>
      <button className="solidButton" disabled={!estrelas} onClick={() => setAvaliando(false)}>ENVIAR AVALIAÇÃO</button>
    </section></div>}
    {finder && <Finder onClose={() => setFinder(false)} onChoose={id => { setCidadeId(id); setFinder(false); setAba('map'); }} />}
    {hub && <Hub onClose={() => setHub(false)} />}
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
