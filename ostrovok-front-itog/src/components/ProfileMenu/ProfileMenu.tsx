import React from "react";
import s from "./ProfileMenu.module.css";
import { Link } from "react-router-dom";


type Tab = "bookings" | "secret";

type Props = {
  email: string;    
  active?: Tab;
  onChange?: (tab: Tab) => void;
};

export default function ProfileMenu({ email, active = "bookings", onChange }: Props) {
  const [inner, setInner] = React.useState<Tab>(active);
  React.useEffect(() => setInner(active), [active]);

  const setTab = (t: Tab) => {
    if (onChange) onChange(t);
    else setInner(t);
  };

  const isActive = (t: Tab) => (onChange ? active === t : inner === t);

  return (
    <div className={s.wrap}>
      <div className={s.email}>{email}</div>
      <a className={s.link} href="/">Настройки профиля</a>

      <div className={s.hr} />

      <div className={s.buttons}>
        <button
          type="button"
          className={`${s.btn} ${isActive("bookings") ? s.btnActive : s.btnInactive}`}
          onClick={() => setTab("bookings")}
        >
          Мои бронирования
        </button>

        <button
          type="button"
          className={`${s.btn} ${isActive("secret") ? s.btnActive : s.btnInactive}`}
          onClick={() => setTab("secret")}
        >
          Программа "Секретный гость"
        </button>
      </div>
    </div>
  );
}
