import { useState } from "react";
import "./blog.css";

const paragraphs = [
  "SIPAT é a Semana Interna de Prevenção de Acidentes de Trabalho. Uma semana dedicada a um assunto que não pode esperar: cuidar de quem faz a Tekoá acontecer todos os dias, as pessoas.",
  "Durante a SIPAT, o tema é segurança, saúde e bem-estar no trabalho. Porque prevenir é sempre melhor do que remediar.",
  'Não é só sobre usar EPI ou seguir regras. É sobre olhar para o colega e pensar: "como eu posso ajudar ele a voltar para casa bem todos os dias?"',
  "Segurança não é só responsabilidade da CIPA, é de todo mundo. É sobre prestar atenção, avisar quando vê algo errado, cuidar do ambiente e cuidar de si também.",
];
const environment = [
  "A SIPATMA é a SIPAT + o Meio Ambiente.",
  "SIPATMA = Semana Interna de Prevenção de Acidentes de Trabalho e Meio Ambiente.",
  "É a mesma ideia de cuidar das pessoas, mas cuidando também do lugar onde a gente vive.",
  "Aqui na Tekoá, isso significa: economizar água e energia, reduzir o desperdício, fazer o descarte correto do lixo e preservar a natureza.",
  "Porque não adianta cuidar só de quem trabalha, se a gente não cuidar do mundo onde esse trabalho acontece.",
];
const closing = [
  "Às vezes a gente passa o dia no automático, correndo, resolvendo tudo, e esquece que o mais importante não é a pressa, é a vida.",
  "Nenhum prazo vale mais do que a nossa saúde. Nenhuma entrega vale mais do que a gente voltar para casa inteiro, para quem a gente ama.",
  "A SIPAT vem para lembrar a gente disso: que cada cuidado conta, cada pausa conta, cada atitude segura conta. Que quando a gente se cuida, a gente cuida também de quem está do nosso lado.",
  "Que essa semana não seja só uma semana. Que ela vire um jeito de viver e trabalhar todos os dias: com mais atenção, mais respeito e mais amor pela vida e pelo meio ambiente.",
  "Porque aqui, gente cuidando de gente é o que nos torna Tekoá.",
];

const accountsKey = "tekoa.blog.accounts";
const commentsKey = "tekoa.blog.sipat.comments";

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

async function passwordHash(password, salt) {
  const encoder = new TextEncoder();
  const material = await crypto.subtle.importKey(
    "raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits({
    name: "PBKDF2", salt: encoder.encode(salt), iterations: 600000, hash: "SHA-256",
  }, material, 256);
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function Comments({ register, setRegister }) {
  const [comments, setComments] = useState(() => readList(commentsKey));
  const [session, setSession] = useState(null);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    setBusy(true);
    setNotice("");
    try {
      if (session) {
        const body = String(fields.get("comment")).trim();
        if (body.length < 2) return setNotice("Escreva pelo menos dois caracteres.");
        const comment = { id: crypto.randomUUID(), body, author: session, created_at: new Date().toISOString() };
        const next = [comment, ...readList(commentsKey)];
        localStorage.setItem(commentsKey, JSON.stringify(next));
        setComments(next);
        setNotice("Comentário publicado.");
      } else {
        const username = String(fields.get("username")).trim();
        const password = String(fields.get("password"));
        const accounts = readList(accountsKey);
        const id = username.normalize("NFKC").toLowerCase();
        const account = accounts.find((item) => item.id === id);
        if (register) {
          if (username.length < 3) return setNotice("Escolha um nome com pelo menos três caracteres.");
          if (account) return setNotice("Esse nome já está em uso neste navegador.");
          const salt = crypto.randomUUID();
          const hash = await passwordHash(password, salt);
          const latest = readList(accountsKey);
          if (latest.some((item) => item.id === id)) return setNotice("Esse nome já está em uso neste navegador.");
          localStorage.setItem(accountsKey, JSON.stringify([...latest, { id, username, salt, hash }]));
          setSession(username);
          setNotice("Conta criada. Você já pode comentar.");
        } else {
          if (!account || await passwordHash(password, account.salt) !== account.hash) {
            return setNotice("Usuário ou senha inválidos.");
          }
          setSession(account.username);
        }
      }
      form.reset();
    } catch {
      setNotice("Não foi possível concluir a ação. Confira se o armazenamento do navegador está disponível.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="blog-comments" aria-labelledby="blog-comments-title">
      <h2 id="blog-comments-title" tabIndex={-1}>Comentários</h2>
      <p>Que atitude de segurança você quer levar para o dia a dia?</p>
        <form key={session ? "comment" : register ? "signup" : "login"} onSubmit={submit}>
          {session ? (
            <>
              <label>Seu comentário<textarea name="comment" required minLength={2} maxLength={1000} rows={4} /></label>
              <button disabled={busy}>Publicar comentário</button>
              <button type="button" disabled={busy} onClick={() => { setSession(null); setNotice(""); }}>Sair</button>
            </>
          ) : (
            <>
              <label>Nome de usuário<input name="username" required minLength={3} maxLength={32} autoComplete="username" /></label>
              <label>Senha<input name="password" type="password" required minLength={register ? 8 : undefined} maxLength={72} autoComplete={register ? "new-password" : "current-password"} /></label>
              {register && <small>Use pelo menos 8 caracteres e escolha uma senha exclusiva para este blog.</small>}
              <button disabled={busy}>{register ? "Criar conta" : "Entrar"}</button>
              <button type="button" disabled={busy} onClick={() => { setRegister(!register); setNotice(""); }}>
                {register ? "Já tenho conta" : "Criar uma conta"}
              </button>
            </>
          )}
        </form>
      <p role="status">{notice}</p>
      {comments?.length === 0 && <p>Seja a primeira pessoa a comentar.</p>}
      {comments?.map((comment) => (
        <article key={comment.id}>
          <strong>{comment.author}</strong>
          <time dateTime={comment.created_at}>{new Date(comment.created_at).toLocaleDateString("pt-BR")}</time>
          <p>{comment.body}</p>
        </article>
      ))}
    </section>
  );
}

const ideas = [
  ["eye", "Encontre um risco", "Observe se há obstáculos, cabos soltos ou piso molhado. Ao identificar um risco, sinalize e avise a pessoa responsável."],
  ["people", "Converse com a equipe", "Reserve cinco minutos para combinar como comunicar riscos e pedir ajuda durante uma tarefa."],
  ["recycle", "Reduza o desperdício", "Confira onde descartar cada resíduo e desligue luzes e equipamentos quando a orientação do local permitir."],
];

function BlogIdeas() {
  return (
    <section className="blog-ideas" id="blog-ideas" tabIndex={-1}>
      <h2>O que dá para fazer hoje?</h2>
      <p>Abra uma ideia e escolha uma atitude para colocar em prática com a equipe.</p>
      <div className="blog-ideas-grid">
        {ideas.map(([icon, title, text]) => (
          <details key={title}>
            <summary><i className={`bi bi-${icon}`} aria-hidden="true" />{title}</summary>
            <p>{text}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function Blog({ onBack }) {
  const [invite, setInvite] = useState(true);
  const [register, setRegister] = useState(false);

  function openComments() {
    setInvite(false);
    setRegister(true);
    requestAnimationFrame(() => {
      document.getElementById("blog-comments-title")?.scrollIntoView();
      document.querySelector(".blog-comments input")?.focus({ preventScroll: true });
    });
  }

  return (
    <main className="tekoa-blog">
      <div className="blog-top"><span>TEKOÁ / Blog</span><button onClick={onBack}>← Voltar ao projeto</button></div>
      {invite && <aside className="blog-invite" aria-labelledby="blog-invite-title">
        <h2 id="blog-invite-title">Participe da conversa</h2>
        <p>Crie um usuário e uma senha para comentar. Sua conta e seus comentários ficam neste navegador.</p>
        <button onClick={openComments}>Criar usuário e senha</button>{" "}
        <button onClick={() => setInvite(false)}>Agora não</button>
      </aside>}
      <article className="blog-post">
        <div className="blog-feature">
        <div className="blog-cover">
          <span>Segurança, saúde e meio ambiente</span>
          <h1>Você já ouviu falar em SIPAT?</h1>
          <p>Segurança no trabalho e cuidado com o planeta começam nas atitudes do dia a dia.</p>
          <small><i className="bi bi-clock" aria-hidden="true" /> 3 min de leitura</small>
          <button className="blog-read" onClick={() => jumpTo("blog-sipat-content")}>Ler publicação ↓</button>
        </div>
        <figure className="blog-team">
          <img src="/images/equipetekoa.png" alt="Equipe do projeto TEKOÁ" />
          <figcaption>Equipe TEKOÁ</figcaption>
        </figure>
        </div>
        <nav className="blog-index" aria-label="Nesta publicação">
          {[
            ["blog-sipat-content", "SIPAT"],
            ["blog-sipatma", "SIPATMA"],
            ["blog-ideas", "Ideias para a equipe"],
            ["blog-comments-title", "Comentários"],
          ].map(([id, label]) => (
            <button key={id} onClick={() => jumpTo(id)}>{label} ↓</button>
          ))}
        </nav>
        <div id="blog-sipat-content" className="blog-reading" tabIndex={-1}>
        {paragraphs.map((line) => <p key={line}>{line}</p>)}
        <h2 id="blog-sipatma" tabIndex={-1}>E o que é a SIPATMA?</h2>
        {environment.map((line) => <p key={line}>{line}</p>)}
        <blockquote>Cuidar das pessoas e cuidar do planeta andam juntos.</blockquote>
        {closing.map((line) => <p key={line}>{line}</p>)}
        </div>
        <BlogIdeas />
      </article>
      <Comments register={register} setRegister={setRegister} />
    </main>
  );
}

function jumpTo(id) {
  const target = document.getElementById(id);
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });
}
