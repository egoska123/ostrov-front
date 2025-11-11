// src/pages/ApplyPage.tsx
import React from "react";
import s from "./HotellCard.module.css";
import CardHotel from "../../assets/images/1440w light (1).png"

export default function HotellCard() {

  return (
    <div style={{width: "100vw"}} className={s.cont}>
      <img style={{width: "100vw", height: '9018px'}} src={CardHotel} />
    </div>
  );
}
