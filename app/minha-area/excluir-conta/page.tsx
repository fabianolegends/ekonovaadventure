"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { getClientSession, requestAccountDeletion, signInClientWithPassword, signOutClient, supabaseConfigured } from "@/lib/supabase-browser";
import "../minha-area.css";

export default function ExcluirContaPage() {
  const [logged, setLogged] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => { queueMicrotask(() => setLogged(Boolean(getClientSession()))); }, []);

  const run = async (event: FormEvent, action: () => Promise<void>) => {
    event.preventDefault();
    setBusy(true); setMessage("");
    try { await action(); }
    catch (error) { setMessage(error instanceof Error ? error.message : "Não foi possível concluir."); }
    finally { setBusy(false); }
  };

  return <main className="portal-shell"><section className="portal-access">
    <Link className="portal-brand" href="/">EKONOVA <span>ADVENTURE<sup>®</sup></span></Link>
    <p className="portal-eyebrow">MINHA CONTA</p><h1>Excluir minha conta.</h1>
    <p className="portal-intro">Apagamos seu acesso e os dados pessoais que não somos obrigados por lei a guardar. Contratos e registros de pagamento podem ser mantidos pelo prazo legal.</p>
    {!supabaseConfigured ? <p className="portal-message">O acesso ainda está sendo preparado.</p>
      : done ? <p className="portal-message">Pedido registrado. A equipe Ekonova concluirá a exclusão em até 15 dias e confirmará por e-mail.</p>
      : logged ? <form className="portal-access-form" onSubmit={(e) => run(e, async () => { await requestAccountDeletion(); signOutClient(); setDone(true); })}>
          <label><input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} /> Quero excluir minha conta.</label>
          <button type="submit" disabled={busy || !confirmed}>{busy ? "Enviando…" : "Pedir exclusão"}</button>
        </form>
      : <form className="portal-access-form" onSubmit={(e) => run(e, async () => { await signInClientWithPassword(email.trim(), password); setLogged(true); })}>
          <label>E-mail<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <label>Senha<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
          <button type="submit" disabled={busy}>{busy ? "Aguarde…" : "Entrar para continuar"}</button>
        </form>}
    {message && <p className="portal-message">{message}</p>}
    <p className="portal-help"><Link href="/privacidade">Política de privacidade</Link> · <Link href="/minha-area">Voltar à minha área</Link></p>
  </section></main>;
}
