import { useEffect, useState } from 'react';
import { logo } from './dados.js';

export const Marca = () => <div className="brand brandOfficial" aria-label="Achei Aventura"><img src={logo} alt="Achei Aventura" /><span>Aventura sem achismo.</span></div>;
export const Selo = ({ children = 'Em campo' }) => <span className="seal"><i />{children}</span>;
export const Cabecalho = ({ eyebrow, title, copy }) => <header className="sectionHeader"><Marca /><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{copy}</p></header>;
export const Titulo = ({ title, detail }) => <div className="titleRow"><h2>{title}</h2>{detail && <span>{detail}</span>}</div>;
export const Linha = ({ label, value }) => <div className="dataRow"><span>{label}</span><strong>{value}</strong></div>;

// Estado que continua salvo depois de fechar o app.
export function useSalvo(chave, inicial) {
  const [v, setV] = useState(() => {
    try { return JSON.parse(localStorage.getItem('achei.' + chave)) ?? inicial; } catch { return inicial; }
  });
  useEffect(() => {
    try { localStorage.setItem('achei.' + chave, JSON.stringify(v)); } catch {}
  }, [chave, v]);
  return [v, setV];
}
export const abrirNavegacao = id => { location.href = 'navegar/index.html?rota=' + id; };

// No app instalado (iOS/Android) as páginas do site abrem num navegador por cima do app.
export const abrirSite = caminho => {
  if (window.Native) window.Native.open('https://www.ekonovaadv.com.br' + caminho);
  else location.href = caminho;
};
