"use client";

import { useEffect, useState } from "react";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER, WHATSAPP_URL } from "@/data/portfolio";
import { RollButton } from "./RollButton";

interface ContactModalProps {
  onClose: () => void;
}

export function ContactModal({ onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = ["Здравствуйте, Дина!"];
    if (name.trim()) parts.push(`Меня зовут ${name.trim()}.`);
    if (message.trim()) parts.push(message.trim());
    else parts.push("Хочу обсудить проект.");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      parts.join(" ")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="contact-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Связаться с Диной Шаймергеновой"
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

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="wa-direct-bar"
        >
          <span>Написать напрямую в WhatsApp</span>
          <strong>{WHATSAPP_DISPLAY} ↗</strong>
        </a>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-field">
            <label htmlFor="c-name">Ваше имя</label>
            <input
              id="c-name"
              type="text"
              placeholder="Как к вам обращаться"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="contact-field">
            <label htmlFor="c-msg">О проекте</label>
            <textarea
              id="c-msg"
              placeholder="Расскажите о задаче, сроках и носителях (айдентика, упаковка, плакаты, мерч...)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <div className="contact-actions">
            <span className="contact-sub">Откроется чат WhatsApp</span>
            <RollButton
              type="submit"
              label="Отправить в WhatsApp ↗"
              className="lime"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
