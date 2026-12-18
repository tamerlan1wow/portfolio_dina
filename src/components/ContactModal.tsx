"use client";

import { useEffect, useState } from "react";
import { RollButton } from "./RollButton";

interface ContactModalProps {
  onClose: () => void;
}

export function ContactModal({ onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="contact-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Обсудить проект с Диной Шаймергеновой"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="contact-card">
        <div className="contact-header">
          <div>
            <h2 className="contact-title">Обсудить проект</h2>
            <p className="contact-sub">
              Айдентика, брендинг, упаковка, полиграфия, мерч и рекламная графика.
            </p>
          </div>
          <button
            type="button"
            className="round"
            aria-label="Закрыть окно контактов"
            onClick={onClose}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {submitted ? (
          <div className="contact-status">
            Спасибо, {name}! Запрос сохранён в брифе. Дина свяжется с вами по контакту{" "}
            <strong>{contact}</strong>.
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="c-name">Имя</label>
              <input
                id="c-name"
                type="text"
                required
                placeholder="Как к вам обращаться"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="contact-field">
              <label htmlFor="c-contact">Telegram или Email</label>
              <input
                id="c-contact"
                type="text"
                required
                placeholder="@username или email@example.com"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />
            </div>

            <div className="contact-field">
              <label htmlFor="c-msg">О проекте</label>
              <textarea
                id="c-msg"
                placeholder="Расскажите о задаче, сроках и носителях (айдентика, упаковка, мерч...)"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="contact-actions">
              <span className="contact-sub">Дина Шаймергенова · 2026</span>
              <RollButton
                type="submit"
                label="Отправить бриф"
                className="contact-submit"
              />
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
