// src/components/Layout/Breadcrumbs.tsx
import React from "react";
import s from "./Breadcrumbs.module.css";
import right from "../../assets/icons/right (1).svg"

type Item = { label: string; href?: string };

type Props = {
  items: Item[];
};


export default function Breadcrumbs({ items}: Props) {
  return (
    <nav className={s.breadcrumbs} aria-label="Breadcrumb">
        <div className={s.container}>
            {items.map((it, i) => (
        <React.Fragment key={i}>
          {it.href ? (
            <a className={s.link} href={it.href}>
              {it.label}
            </a>
          ) : (
            <span className={s.current}>{it.label}</span>
          )}

          {i < items.length - 1 && (
            <img
              className={s.sep}
              src={right}
              alt=""
              aria-hidden="true"
            />
          )}
        </React.Fragment>
      ))}
        </div>
    </nav>
  );
}
