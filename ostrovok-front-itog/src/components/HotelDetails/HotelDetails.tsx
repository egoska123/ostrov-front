import React from "react";
import s from "./HotelDetails.module.css";
import arrowSrc from "../../assets/icons/Line 4.svg"
import allow from "../../assets/icons/check-all.svg"
import clock from "../../assets/icons/clock (2).svg"

/* ---------- Типы ---------- */
export type HotelCardData = {
  imageUrl?: string;
  name: string;
  address: string;
  bookingNo: string;
  code: string;
  price: number;
  features?: string[];
  paid?: boolean;
};

export type InfoBlockData = {
  overallText: string;
  detailsText: string;
  score: number; // 1.00..5.00 (дробные поддерживаются)
};

// внутренняя модель статуса
type StepState = "done" | "current" | "waiting";
type StatusStep = { num: number; title: string; state: StepState };

export type HotelDetailsProps = {
  hotel: HotelCardData;
  info: InfoBlockData;

  /** Сколько этапов уже завершено. 0 — часы на первом шаге. */
  completedSteps?: number;

  /** Кастомные названия шагов (по умолчанию 8 из макета). */
  stepsTitles?: string[];


  onBack?: () => void;
  onConfirm?: () => void;
  backLabel?: string;
  confirmLabel?: string;
};

/* ---------- Компонент ---------- */
export default function HotelDetails({
  hotel,
  info,
  completedSteps = 0,
  stepsTitles,
  onBack,
  onConfirm,
  backLabel = "Назад",
  confirmLabel = "Подтвердить",
}: HotelDetailsProps) {
  const {
    imageUrl,
    name,
    address,
    bookingNo,
    code,
    price,
    features = [
      "Двухместный номер Стандарт",
      "Питание не вкл.",
      "Беспл. отмена",
      "Оплата на месте",
    ],
    paid = true,
  } = hotel;

  const defaultTitles = [
    "Подал заявку на участие",
    "Модерация заявки",
    "Участие в программе “Секретный гость”",
    "Выбран отель",
    "Сделана бронь",
    "Заселение в отеле",
    "Отчет после проживания",
    "Выселение",
  ];
  const titles = stepsTitles?.length ? stepsTitles : defaultTitles;
  const total = titles.length;
  const done = Math.max(0, Math.min(total, completedSteps));

  // вычисляем состояния шагов
  const steps: StatusStep[] = titles.map((t, idx) => {
    const n = idx + 1;
    const state: StepState =
      n <= done ? "done" : n === done + 1 ? "current" : "waiting";
    return { num: n, title: t, state };
  });

  return (
    <section className={s.wrap}>
      {/* Верхняя карточка */}
      <article className={s.card}>
        <div className={s.media}>
          <img
            className={s.img}
            src={
              imageUrl ||
              "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop"
            }
            alt={name}
          />
        </div>

        <div className={s.content}>
          <header className={s.head}>
            <h3 className={s.name}>{name}</h3>
            <div className={s.docs}>
              <div>
                Бронь: <strong>{bookingNo}</strong>
              </div>
              <div>
                Код: <strong>{code}</strong>
              </div>
            </div>
          </header>

          <div className={s.addr}>{address}</div>

          <div className={s.grayBox}>
            <ul className={s.features}>
              {features.slice(0, 4).map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>

            <div className={s.priceCol}>
              <div className={s.price}>{price.toLocaleString("ru-RU")} ₽</div>
              <div className={s.per}>за ночь для 2 гостей</div>
            </div>

            {paid && <div className={s.paid}>Полностью оплачено ✔</div>}
          </div>

          <div className={s.actions}>
            <button type="button" className={s.btnGhost} onClick={onBack}>
              {backLabel}
            </button>
            <button type="button" className={s.btnPrimary} onClick={onConfirm}>
              {confirmLabel}
            </button>
          </div>
        </div>
      </article>

      {/* Нижняя зона */}
      <div className={s.bottomGrid}>
        <InfoBlock data={info} />
        <StatusBlock steps={steps} arrowSrc={arrowSrc} />
      </div>
    </section>
  );
}

/* ---------- Подкомпоненты ---------- */

/** Блок «Информация о месте» с круговым индикатором */
function InfoBlock({ data }: { data: InfoBlockData }) {
  const { overallText, detailsText, score } = data;

  // 1..5 -> доля окружности; 2.50 = 50%
  const clamped = Math.min(5, Math.max(1, Number(score.toFixed(2))));
  const pct = clamped / 5;

  const size = 96;
  const stroke = 8;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - c * pct;

  return (
    <section className={s.infoWrap}>
      <h4 className={s.blockTitle}>Информация о месте</h4>

      <div className={s.infoRow}>
        <div
          className={s.ringBox}
          aria-label={`Оценка ${clamped.toFixed(2)} из 5`}
        >
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              stroke="#E5E7EB"
              strokeWidth={stroke}
              fill="none"
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              stroke="#1EC67A"
              strokeWidth={stroke}
              fill="none"
              strokeDasharray={c}
              strokeDashoffset={offset}
              strokeLinecap="round"
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
            <text
              x="50%"
              y="50%"
              dominantBaseline="middle"
              textAnchor="middle"
              className={s.ringText}
            >
              {clamped.toFixed(0)}
            </text>
          </svg>
        </div>

        <div className={s.infoTexts}>
          <div className={s.overall}>
            {overallText} <span className={s.iBadge}>i</span>
          </div>
          <p className={s.details}>{detailsText}</p>
        </div>
      </div>
    </section>
  );
}

/** Блок «Статус участия» — стрелки-разделители и скрытый скроллбар */
function StatusBlock({
  steps,
  arrowSrc,
}: {
  steps: StatusStep[];
  arrowSrc: string;
}) {
  return (
    <section className={s.statusWrap}>
      <h4 className={s.blockTitle}>Статус участия</h4>

      <div className={s.stepsScroll}>
        <ol className={s.steps}>
          {steps.map((st, i) => (
            <li key={st.num} className={s.stepItem}>
              <div className={s.stepRow}>
                <span
                  className={`${s.bullet} ${
                    st.state === "done"
                      ? s.bulletDone
                      : st.state === "current"
                      ? s.bulletCurrent
                      : s.bulletWaiting
                  }`}
                >
                  {st.num}
                </span>

                <div className={s.stepText}>
                  <div className={s.stepTitle}>
                    {st.title}
                    {st.state === "done" && <span className={s.tick}><img src={allow}/></span>}
                    {st.state === "current" && (
                      <span className={s.clock} aria-hidden>
                        <img src={clock}/>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {i < steps.length - 1 && (
                <div className={s.separator}>
                  <img src={arrowSrc} alt="" aria-hidden="true" />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
