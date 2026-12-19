"use client";

import { useEffect, useState } from "react";
import { SITE_META } from "@/data/portfolio";
import { AlterStarSigil } from "./NeoVectors";
import { RollButton } from "./RollButton";

interface GuestComment {
  id: string;
  author: string;
  text: string;
  date: string;
  pinned?: boolean;
  likes: number;
  liked?: boolean;
}

const STORAGE_KEY = "dina_portfolio_guestbook_v1";

const INITIAL_COMMENTS: GuestComment[] = [
  {
    id: "dina-pinned",
    author: "Дина Шаймергенова",
    text: "Спасибо, что заглянули в моё портфолио! Буду рада обратной связи, вопросам о проектах и предложениям о стажировке или сотрудничестве.",
    date: "2026",
    pinned: true,
    likes: 12,
  },
];

interface ContactSectionProps {
  onOpenContactModal: () => void;
}

export function ContactSection({ onOpenContactModal }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const [comments, setComments] = useState<GuestComment[]>(INITIAL_COMMENTS);
  const [guestName, setGuestName] = useState("");
  const [guestText, setGuestText] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as GuestComment[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setComments(parsed);
          }
        }
      } catch {
        // Ignore storage errors
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const persistComments = (next: GuestComment[]) => {
    setComments(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSent(true);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestText.trim()) return;

    const newItem: GuestComment = {
      id: `note-${Date.now()}`,
      author: guestName.trim(),
      text: guestText.trim(),
      date: "Только что",
      likes: 0,
    };

    const pinned = comments.filter((c) => c.pinned);
    const others = comments.filter((c) => !c.pinned);
    persistComments([...pinned, newItem, ...others]);
    setGuestName("");
    setGuestText("");
  };

  const toggleLike = (id: string) => {
    const next = comments.map((c) => {
      if (c.id !== id) return c;
      const liked = !c.liked;
      return { ...c, liked, likes: c.likes + (liked ? 1 : -1) };
    });
    persistComments(next);
  };

  const handleSocialClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href === "#contact") {
      e.preventDefault();
      onOpenContactModal();
    }
  };

  return (
    <section id="contact" className="contact-hub-section">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <div>
            <div className="sec-kicker" style={{ color: "var(--lime)" }}>
              <AlterStarSigil width={16} height={18} />
              <span>05 · Контакты и связь</span>
            </div>
            <div className="sec-title-row">
              <h2 className="sec-title">Связаться со мной</h2>
              <span className="sec-serif-sub">Contact & Feedback</span>
            </div>
          </div>
          <p className="sec-note">
            Открыта к стажировкам, проектной работе и участию в дизайн-команде.
            Напишите напрямую или оставьте пару слов о портфолио.
          </p>
        </div>

        <div className="contact-hub-grid">
          <div className="contact-panel" data-reveal>
            <div className="contact-panel-head">
              <h3 className="contact-panel-title">Написать мне</h3>
              <p className="contact-panel-sub">
                Расскажите о задаче, вакансии или идее — отвечу в ближайшее время.
              </p>
            </div>

            {sent ? (
              <div className="contact-sent-box">
                <div className="contact-sent-badge">ОТПРАВЛЕНО ✓</div>
                <p>
                  Спасибо, <strong>{name}</strong>! Сообщение сохранено. Дина
                  свяжется с вами по контакту <strong>{contact}</strong>.
                </p>
                <button
                  type="button"
                  className="contact-reset-btn"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setContact("");
                    setMessage("");
                  }}
                >
                  Отправить ещё одно сообщение
                </button>
              </div>
            ) : (
              <form className="hub-form" onSubmit={handleMessageSubmit}>
                <label className="hub-field">
                  <span>Ваше имя</span>
                  <input
                    type="text"
                    required
                    placeholder="Как к вам обращаться"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>

                <label className="hub-field">
                  <span>Telegram или Email</span>
                  <input
                    type="text"
                    required
                    placeholder="@username или email@example.com"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                  />
                </label>

                <label className="hub-field">
                  <span>Сообщение</span>
                  <textarea
                    rows={3}
                    placeholder="Айдентика, упаковка, плакаты, стажировка или проект..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>

                <div className="hub-form-actions">
                  <RollButton
                    type="submit"
                    label="Отправить сообщение"
                    className="lime"
                  />
                </div>
              </form>
            )}

            <div className="connect-block">
              <span className="connect-label">СОЦСЕТИ И ПЛОЩАДКИ</span>
              <div className="connect-grid">
                {SITE_META.socials.map((s) => {
                  const isExternal = s.href.startsWith("http");
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="connect-card"
                      onClick={(e) => handleSocialClick(e, s.href)}
                    >
                      <span className="connect-card-name">{s.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="contact-panel" data-reveal>
            <div className="contact-panel-head">
              <div className="contact-panel-title-row">
                <h3 className="contact-panel-title">Отзывы и впечатления</h3>
                <span className="guest-count-pill">
                  {String(comments.length).padStart(2, "0")}
                </span>
              </div>
              <p className="contact-panel-sub">
                Оставьте короткий отзыв о работах или пожелание — запись сразу
                появится в ленте.
              </p>
            </div>

            <form className="hub-form" onSubmit={handleCommentSubmit}>
              <label className="hub-field">
                <span>Имя</span>
                <input
                  type="text"
                  required
                  placeholder="Ваше имя"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                />
              </label>

              <label className="hub-field">
                <span>Комментарий</span>
                <textarea
                  rows={2}
                  required
                  placeholder="Поделитесь впечатлением о проектах..."
                  value={guestText}
                  onChange={(e) => setGuestText(e.target.value)}
                />
              </label>

              <div className="hub-form-actions">
                <RollButton
                  type="submit"
                  label="Опубликовать отзыв"
                  className="outline-light"
                />
              </div>
            </form>

            <div className="guestbook-list" aria-label="Лента отзывов">
              {comments.map((item) => (
                <article key={item.id} className="guestbook-item">
                  <div className="guestbook-avatar" aria-hidden="true">
                    {item.author.slice(0, 1).toUpperCase()}
                  </div>
                  <div className="guestbook-body">
                    <div className="guestbook-meta">
                      <span className="guestbook-author">{item.author}</span>
                      {item.pinned && (
                        <span className="guestbook-pin">ЗАКРЕПЛЕНО</span>
                      )}
                      <span className="guestbook-date">{item.date}</span>
                    </div>
                    <p className="guestbook-text">{item.text}</p>
                  </div>
                  <button
                    type="button"
                    className={`guestbook-like ${item.liked ? "is-liked" : ""}`}
                    onClick={() => toggleLike(item.id)}
                    aria-label={`Нравится (${item.likes})`}
                  >
                    <span aria-hidden="true">{item.liked ? "♥" : "♡"}</span>
                    <span>{item.likes}</span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
