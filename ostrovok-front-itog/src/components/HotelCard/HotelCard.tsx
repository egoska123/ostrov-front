import React from "react";
import s from "./HotelCard.module.css";
import type { Hotel } from "../HotelsSection/HotelsSection";

const fallbackImg =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop"; // заглушка

export default function HotelCard({
  hotel,
  onSelect,
}: {
  hotel: Hotel;
  onSelect?: () => void;
}) {
  return (
    <article className={s.card}>
      <div className={s.media}>
        <img
          src={hotel.imageUrl || fallbackImg}
          alt={hotel.name}
          className={s.img}
          loading="lazy"
        />
        <button className={s.fav} aria-label="Добавить в избранное">❤</button>
      </div>

      <div className={s.content}>
        <header className={s.head}>
          <div className={s.titleLine}>
            <h4 className={s.name}>{hotel.name}</h4>
            <div className={s.badges}>
              {(hotel.badges || []).map((b) => (
                <span key={b} className={s.badge}>{b}</span>
              ))}
            </div>
          </div>
          <div className={s.meta}>
            <div className={s.addr}>{hotel.address}</div>
            <div className={s.rating}>
              <span className={s.score}>{hotel.rating.toFixed(1)}</span>
              <span className={s.reviews}>{hotel.reviews} отзывов</span>
            </div>
          </div>
        </header>

        <div className={s.offer}>
          <ul className={s.features} aria-label="Условия">
            <li>Питание не вкл.</li>
            <li>Беспл. отмена</li>
            <li>Оплата на месте</li>
          </ul>

          <div className={s.priceBox}>
            <div className={s.price}>
              {hotel.price.toLocaleString("ru-RU")} ₽
              <span className={s.per}>за ночь для 2 гостей</span>
            </div>
            <button type="button" className={s.cta} onClick={onSelect}>
              Показать все номера
            </button>
          </div>
        </div>

        {hotel.note && <div className={s.note}>{hotel.note}</div>}
      </div>
    </article>
  );
}
