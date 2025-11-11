// src/components/SecretGuestLevel/SecretGuestLevel.tsx
import React from "react";
import { useNavigate } from "react-router-dom"; // ⬅ добавили
import s from "./SecretGuestLevel.module.css";

type Props = {
  authorized?: boolean;          // состояние 1/2
  currentLevel?: 1 | 2 | 3 | 4;  // активный уровень (для подсветки)
  promoCode?: string;
  onSendReport?: () => void;
};

const LEVELS = [
  { title: "Секретный гость 1", discount: "10%", reviews: 2 },
  { title: "Секретный гость 2", discount: "15%", reviews: 8 },
  { title: "Секретный гость 3", discount: "30%", reviews: 12 },
  { title: "Секретный гость 4", discount: "45%", reviews: 24 },
];

export default function SecretGuestLevel({
  authorized = false,
  currentLevel = 1,
  promoCode = "FA1Sh4as2",
  onSendReport,
}: Props) {
  const [index, setIndex] = React.useState(0);
  const visible = 2;
  const maxIndex = Math.max(0, LEVELS.length - visible);
  const navigate = useNavigate(); // ⬅ навигатор

  const go = (dir: -1 | 1) =>
    setIndex((i) => Math.min(maxIndex, Math.max(0, i + dir)));

  // ⬅ хэндлер кнопки
  const handleSendReport = () => {
    onSendReport?.();
    navigate("/hotel-survey");
  };

  return (
    <section className={s.wrap}>
      <div className={s.headerRow}>
        <h3 className={s.title}>Программа “Секретный гость”</h3>
        <button className={s.info} aria-label="Информация" title="Информация">i</button>
      </div>

      <div className={`${s.body} ${!authorized ? s.bodySingle : ""}`}>
        <div className={`${s.cardsArea} ${!authorized ? s.stretch : ""}`}>
          <button
            className={s.arrow}
            disabled={!authorized || index <= 0}
            onClick={() => go(-1)}
            aria-label="Назад"
          >
            ‹
          </button>

          <div className={`${s.viewport} ${!authorized ? s.viewportFull : ""}`}>
            <div
              className={`${s.track} ${!authorized ? s.gridTrack : ""}`}
              style={authorized ? { transform: `translateX(calc(${index} * -251px))` } : undefined}
            >
              {LEVELS.map((lvl, i) => {
                const levelNo = (i + 1) as 1 | 2 | 3 | 4;
                const active = authorized && levelNo === currentLevel;
                const locked = !authorized || levelNo > currentLevel;

                return (
                  <div
                    key={lvl.title}
                    className={[
                      s.card,
                      active ? s.cardActive : "",
                      !active ? s.cardMuted : "",
                    ].join(" ")}
                  >
                    <div className={s.cardTop}>
                      <div className={s.cardCaption}>{active ? "ваш уровень –" : ""}</div>
                      <div className={s.cardTitle}>{lvl.title}</div>
                      <div className={s.cardSub}>Скидка до</div>
                      <div className={s.cardDiscount}>{lvl.discount}</div>
                    </div>

                    <div className={s.cardBottom}>
                      {locked ? <span className={s.lock} aria-hidden="true">🔒</span> : <span className={s.man} aria-hidden="true">🕵️‍♂️</span>}
                      <div className={s.cardReviews}>от {lvl.reviews} отзывов</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            className={s.arrow}
            disabled={!authorized || index >= maxIndex}
            onClick={() => go(1)}
            aria-label="Вперёд"
          >
            ›
          </button>
        </div>

        {authorized && (
          <div className={s.right}>
            <div className={s.rightTitle}>Твой промокод:</div>
            <button
              className={s.promo}
              type="button"
              onClick={() => navigator.clipboard?.writeText(promoCode)}
              title="Скопировать промокод"
            >
              <span className={s.promoCode}>{promoCode}</span>
              <span className={s.copyIcon} aria-hidden="true">📋</span>
            </button>

            {/* ⬇ меняем onClick */}
            <button className={s.primary} type="button" onClick={handleSendReport}>
              Отправить новый отчёт
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
