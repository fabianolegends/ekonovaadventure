import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { cidades } from './dados.js';
import { Marca, useSalvo } from './comum.jsx';
import { Inicio, Mapa, Rota, Viagens, Perfil } from './telas.jsx';

const menu = [['home', '⌂', 'Início'], ['map', '⌖', 'Mapa'], ['trips', '✦', 'Viagens'], ['profile', '◉', 'Minha área']];

function App() {
  const [dentro, setDentro] = useSalvo('entrou', false);
  const [abaSalva, setAba] = useSalvo('aba', 'home');
  const [cidadeId, setCidadeId] = useSalvo('cidade', 'nova');
  const [naRota, setNaRota] = useSalvo('naRota', false);
  const [feitas, setFeitas] = useSalvo('feitas', []);
  const aba = menu.some(([k]) => k === abaSalva) ? abaSalva : 'home';
  const city = cidades.find(c => c.id === cidadeId) ?? cidades[0];
  const ir = a => { setNaRota(false); setAba(a); window.scrollTo({ top: 0 }); };

  // A navegação avisa quando uma rota é concluída por GPS.
  const [, setVolta] = useState(0);
  useEffect(() => {
    const conferir = () => {
      let id;
      try { id = localStorage.getItem('achei.concluida'); localStorage.removeItem('achei.concluida'); } catch { return; }
      if (cidades.some(c => c.id === id)) setFeitas(l => l.includes(id) ? l : [...l, id]);
      setVolta(n => n + 1);
    };
    conferir();
    addEventListener('pageshow', conferir);
    return () => removeEventListener('pageshow', conferir);
  }, []);

  if (!dentro) return <main className="appShell cover">
    <div className="topography" /><Marca /><div className="coverSpacer" />
    <span className="coverKicker">Serra Gaúcha · informação em campo</span><h1>Aventura<br />sem achismo.</h1>
    <p>Rotas gravadas em campo, com navegação GPS que funciona sem sinal.</p>
    <div className="cityPills">{cidades.map(c => <span key={c.id}>{c.short}</span>)}</div>
    <button className="mainButton" onClick={() => setDentro(true)}>ENCONTRAR SUA AVENTURA <b>→</b></button>
    <small className="coverFoot">rotas offline · Nova Petrópolis</small>
  </main>;

  return <main className="appShell">
    {naRota ? <Rota city={city} onBack={() => setNaRota(false)} /> : <>
      {aba === 'home' && <Inicio city={city} onEscolher={id => { setCidadeId(id); ir('map'); }} onViagens={() => ir('trips')} />}
      {aba === 'map' && <Mapa city={city} onEscolher={setCidadeId} onRoute={() => setNaRota(true)} />}
      {aba === 'trips' && <Viagens />}
      {aba === 'profile' && <Perfil feitas={feitas} />}
      <nav className="bottomNav" aria-label="Navegação principal">{menu.map(([k, i, t]) => <button key={k} className={aba === k ? 'active' : ''} onClick={() => ir(k)}><span>{i}</span><small>{t}</small></button>)}</nav>
    </>}
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
if ('serviceWorker' in navigator && !window.Native) navigator.serviceWorker.register('sw.js').catch(() => {});
