import React from "react";
import Header from "../../components/Header/Header";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import ProfileMenu from "../../components/ProfileMenu/ProfileMenu";
import s from "./Layout.module.css";
import Footer from "../../components/Footer/Footer";

type Crumb = { label: string; href?: string };

type LayoutProps = {
  children?: React.ReactNode;
  breadcrumbs?: Crumb[];                 // если передадите — используем их
  headerEmail?: string;
  menuActive?: "bookings" | "secret";
  onMenuChange?: (v: "bookings" | "secret") => void;
};

export default function Layout({
  children,
  breadcrumbs,                           // убрали дефолт здесь
  headerEmail = "example@mail.ru",
  menuActive = "bookings",
  onMenuChange,
}: LayoutProps) {
  // Если breadcrumbs не переданы — формируем автоматически по активному разделу
  const computedCrumbs: Crumb[] =
    breadcrumbs ??
    [
      { label: "Главная", href: "/" },
      {
        label:
          menuActive === "secret"
            ? "Программа Секретный гость"
            : "Мои бронирования",
      },
    ];

  return (
    <>
      <Header email={headerEmail} />
      <Breadcrumbs items={computedCrumbs} />
      <div className={s.menuContent}>
        <aside className={s.contMenu}>
          <ProfileMenu
            email="example@mail.ru"
            active={menuActive}
            onChange={onMenuChange}
          />
        </aside>

        <main className={s.content}>
          <div className={s.ex}>{children}</div>
        </main>
      </div>
      <Footer />
    </>
  );
}
