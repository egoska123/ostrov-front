import React from "react";
import s from "./BookingsSection.module.css";
import BookingCard from "../BookingCard/BookingCard";

export type Booking = {
  id: string;
  hotelName: string;
  address: string;
  imageUrl?: string;
  bookingNo: string;
  code: string;
  price: number;                 // за ночь
  features?: string[];           // например: ["Двухместный номер Стандарт", "Питание не вкл.", "Беспл. отмена", "Оплата на месте"]
  paid?: boolean;                // "Полностью оплачено"
  category: "all" | "past" | "secret"; // для фильтра вкладок
};

type Props = {
  items: Booking[];
  onDetails?: (b: Booking) => void;
  defaultTab?: "all" | "past" | "secret";
};

const TABS: { key: Props["defaultTab"]; label: string }[] = [
  { key: "all", label: "Все" },
  { key: "past", label: "Прошлые" },
  { key: "secret", label: "Секретный гость" },
];

export default function BookingsSection({
  items,
  onDetails,
  defaultTab = "all",
}: Props) {
  const [tab, setTab] = React.useState<Props["defaultTab"]>(defaultTab);

  const list =
    tab === "all" ? items : items.filter((i) => i.category === tab);

  return (
    <section className={s.wrap}>
      <h3 className={s.title}>Мои бронирования</h3>

      <nav className={s.segments} role="tablist" aria-label="Фильтр бронирований">
        {TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            className={`${s.seg} ${tab === t.key ? s.segActive : ""}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <div className={s.list}>
        {list.map((b) => (
          <BookingCard key={b.id} data={b} onDetails={() => onDetails?.(b)} />
        ))}
      </div>
    </section>
  );
}
