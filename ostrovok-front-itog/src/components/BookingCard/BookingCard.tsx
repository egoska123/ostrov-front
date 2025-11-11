import React from "react";
import s from "./BookingCard.module.css";
import type { Booking } from "../BookingsSection/BookingsSection";

const imgFallback =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop";

export default function BookingCard({
  data,
  onDetails,
}: {
  data: Booking;
  onDetails?: () => void;
}) {
  const {
    hotelName,
    address,
    imageUrl,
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
  } = data;

  return (
    <article className={s.card}>
      <div className={s.media}>
        <img src={imageUrl || imgFallback} alt={hotelName} className={s.img} />
      </div>

      <div className={s.content}>
        <div className={s.top}>
          <h4 className={s.name}>{hotelName}</h4>
          <div className={s.docs}>
            <div>Бронь: <strong>{bookingNo}</strong></div>
            <div>Код: <strong>{code}</strong></div>
          </div>
        </div>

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

        <div className={s.bottom}>
          <div className={s.note}>Вы оценили проживание</div>
          <button className={s.cta} onClick={onDetails}>Подробнее</button>
        </div>
      </div>
    </article>
  );
}
