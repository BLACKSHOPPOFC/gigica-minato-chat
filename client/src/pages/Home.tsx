import { useEffect, useMemo, useRef, useState } from "react";
import { Bookmark, ChevronDown, ChevronUp, Heart, Search, X } from "lucide-react";

type Message = {
  id: number;
  date: string;
  time: string;
  sender: "MINATO" | "Gigica" | "Sistema";
  text: string;
};

const MESSAGE_RE = /^(\d{2}\/\d{2}\/\d{4}) (\d{2}:\d{2}) - (?:(MINATO|[^:]+): )?(.*)$/;
const FAVORITES_KEY = "gigica-minato-favorites";
const ASSET_BASE = import.meta.env.BASE_URL;
const CHAT_NAME = "Gigica";

function parseConversation(raw: string): Message[] {
  const messages: Message[] = [];
  let current: Message | null = null;
  raw.replace(/\r/g, "").split("\n").forEach((line) => {
    const match = line.match(MESSAGE_RE);
    if (match) {
      if (current) messages.push(current);
      const [, date, time, sender, text] = match;
      current = {
        id: messages.length,
        date,
        time,
        sender: sender === "MINATO" ? "MINATO" : sender ? CHAT_NAME : "Sistema",
        text,
      };
    } else if (current && line.trim()) {
      current.text += `\n${line}`;
    }
  });
  if (current) messages.push(current);
  return messages;
}

function formatDate(date: string) {
  const [day, month, year] = date.split("/");
  const d = new Date(Number(year), Number(month) - 1, Number(day));
  return d.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
}

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${safeQuery})`, "gi"));
  return <>{parts.map((part, i) => part.toLowerCase() === query.toLowerCase() ? <mark key={i}>{part}</mark> : part)}</>;
}

function MessageBubble({ message, favorite, onFavorite, query }: { message: Message; favorite: boolean; onFavorite: () => void; query: string }) {
  if (message.sender === "Sistema") return <div className="system-note">{message.text}</div>;
  const mine = message.sender === CHAT_NAME;
  return (
    <div className={`message-row ${mine ? "mine" : "hers"}`}>
      <article className={`bubble ${mine ? "bubble-mine" : "bubble-hers"} ${favorite ? "is-favorite" : ""}`}>
        <div className="bubble-author">{mine ? CHAT_NAME : "MINATO"}</div>
        <div className="bubble-text"><Highlight text={message.text} query={query} /></div>
        <div className="bubble-meta"><span>{message.time}</span><button aria-label={favorite ? "Desfavoritar mensagem" : "Favoritar mensagem"} onClick={onFavorite} className={favorite ? "active" : ""}><Heart size={14} fill={favorite ? "currentColor" : "none"} /></button></div>
      </article>
    </div>
  );
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState<number[]>(() => JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]"));
  const [showSearch, setShowSearch] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [visibleCount, setVisibleCount] = useState(280);
  const [resultIndex, setResultIndex] = useState(0);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => { fetch(`${ASSET_BASE}conversation.txt`).then((r) => r.text()).then((raw) => setMessages(parseConversation(raw))); }, []);
  useEffect(() => { localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)); }, [favorites]);
  useEffect(() => {
    if (!messages.length) return;
    requestAnimationFrame(() => {
      const container = messagesRef.current;
      if (container) container.scrollTop = container.scrollHeight;
    });
  }, [messages.length]);

  const results = useMemo(() => query.trim() ? messages.filter((m) => m.text.toLowerCase().includes(query.toLowerCase())) : [], [messages, query]);
  const filtered = useMemo(() => showFavorites ? messages.filter((m) => favorites.includes(m.id)) : messages, [messages, favorites, showFavorites]);
  const searchTarget = results[resultIndex] ?? results[0];
  const visible = useMemo(() => {
    if (query.trim() && searchTarget) {
      const start = Math.max(0, searchTarget.id - 120);
      return messages.slice(start, Math.min(messages.length, searchTarget.id + 161));
    }
    return filtered.slice(Math.max(0, filtered.length - visibleCount));
  }, [filtered, messages, query, searchTarget, visibleCount]);
  const toggleFavorite = (id: number) => setFavorites((current) => current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  const scrollToResult = (index: number) => {
    const target = results[(index + results.length) % results.length];
    if (!target) return;
    setResultIndex((index + results.length) % results.length);
    setTimeout(() => document.getElementById(`message-${target.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
  };

  let lastDate = "";
  return (
    <main className="app-shell">
      <section className="chat-card">
        <header className="chat-header">
          <div className="avatar"><img src={`${ASSET_BASE}gigica.jpg`} alt={CHAT_NAME} /></div>
          <div className="header-copy"><h1 aria-label={CHAT_NAME}>{CHAT_NAME}</h1><p>04/04/2026</p></div>
          <div className="header-actions">
            <button className={showSearch ? "header-btn selected" : "header-btn"} onClick={() => { setShowSearch(!showSearch); if (showSearch) setQuery(""); }} aria-label="Pesquisar"><Search size={20} /></button>
            <button className={showFavorites ? "header-btn selected" : "header-btn"} onClick={() => setShowFavorites(!showFavorites)} aria-label="Mostrar favoritos"><Bookmark size={20} fill={showFavorites ? "currentColor" : "none"} /></button>
          </div>
        </header>
        {showSearch && <div className="search-bar"><Search size={18} /><input autoFocus placeholder="Pesquisar na conversa..." value={query} onChange={(e) => { setQuery(e.target.value); setResultIndex(0); }} /><span>{query ? `${results.length} resultado${results.length === 1 ? "" : "s"}` : ""}</span>{results.length > 0 && <><button onClick={() => scrollToResult(resultIndex - 1)}><ChevronUp size={17} /></button><button onClick={() => scrollToResult(resultIndex + 1)}><ChevronDown size={17} /></button></>}<button onClick={() => { setQuery(""); setShowSearch(false); }}><X size={17} /></button></div>}
        {showFavorites && <div className="favorite-banner"><Heart size={15} fill="currentColor" /> {favorites.length ? `${favorites.length} mensagem${favorites.length === 1 ? " favorita" : "s favoritas"}` : "Ainda não há mensagens favoritas"}</div>}
        <div className="chat-wallpaper" style={{ backgroundImage: `url("${ASSET_BASE}gigica.jpg")` }}>
          <div className="wallpaper-tint" />
          <div className="messages-scroll" ref={messagesRef}>
            {!messages.length ? <div className="loading"><div className="loader" /> preparando nossa conversa...</div> : !visible.length ? <div className="empty-state"><Heart size={28} /><h2>{showFavorites ? "Nenhuma favorita ainda" : "Nada encontrado"}</h2><p>{showFavorites ? "Toque no coração de uma mensagem para guardá-la aqui." : "Tente outra palavra ou frase."}</p></div> : <>
              {filtered.length > visible.length && <button className="load-more" onClick={() => setVisibleCount((n) => n + 280)}>carregar mensagens anteriores</button>}
              {visible.map((message) => { const dateChanged = message.date !== lastDate; lastDate = message.date; return <div key={message.id} id={`message-${message.id}`}>{dateChanged && <div className="date-chip">{formatDate(message.date)}</div>}<MessageBubble message={message} favorite={favorites.includes(message.id)} onFavorite={() => toggleFavorite(message.id)} query={query} /></div>; })}
            </>}
          </div>
        </div>
        <footer className="chat-footer"><span>arquivo pessoal de {CHAT_NAME} &amp; MINATO</span><span>{messages.length ? `${messages.length.toLocaleString("pt-BR")} mensagens` : ""}</span></footer>
      </section>
    </main>
  );
}
