import React from "react";
import s from "./HotelsSection.module.css";
import HotelCard from "../HotelCard/HotelCard";
import right from "../../assets/icons/right (1).svg"

export type Hotel = {
  id: string;
  name: string;
  address: string;
  rating: number;          // 0–10
  reviews: number;         // кол-во отзывов
  price: number;           // за ночь, ₽
  imageUrl?: string;
  badges?: string[];       // например: ["TOP7", "VERIFIED"]
  note?: string;           // напр.: "На данное предложение осталось 4 места"
};

type HotelsSectionProps = {
  title?: string;
  hotels: Hotel[];
  pageSize?: number;       // по умолчанию 10
  onSelect?: (hotel: Hotel) => void;
};

export default function HotelsSection({
  title = "Предлагаемые места",
  hotels,
  pageSize = 10,
  onSelect,
}: HotelsSectionProps) {
  const [page, setPage] = React.useState(1);
  const pages = Math.max(1, Math.ceil(hotels.length / pageSize));
  const start = (page - 1) * pageSize;
  const visible = hotels.slice(start, start + pageSize);

  const go = (p: number) => setPage(Math.min(pages, Math.max(1, p)));

  return (
    <section className={s.wrap}>
      <h3 className={s.title}>{title}</h3>

      <div className={s.list}>
        {visible.map((h) => (
          <HotelCard
            key={h.id}
            hotel={h}
            onSelect={() => onSelect?.(h)}
          />
        ))}
      </div>

      {pages > 1 && (
        <nav className={s.pager} aria-label="Пагинация">
          <button
            className={s.pagerBtn}
            onClick={() => go(page - 1)}
            disabled={page === 1}
          >
            <img src={right} style={{ transform: 'rotate(180deg)' }}  />
          </button>

          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              className={`${s.pagerBtn} ${p === page ? s.active : ""}`}
              onClick={() => go(p)}
              aria-current={p === page ? "page" : undefined}
            >
              {p}
            </button>
          ))}

          <button
            className={s.pagerBtn}
            onClick={() => go(page + 1)}
            disabled={page === pages}
          >
            <img src={right} />
          </button>
        </nav>
      )}
    </section>
  );
}
