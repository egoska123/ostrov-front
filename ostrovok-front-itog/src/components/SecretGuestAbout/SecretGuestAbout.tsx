import React from "react";
import s from "./SecretGuestAbout.module.css";
import gloss from "../../assets/images/gloss.svg"
import gloss1 from "../../assets/images/gloss (1).svg"
import gloss2 from "../../assets/images/gloss (2).svg"

export default function SecretGuestAbout() {
  return (
    <section className={s.wrap}>
      <div className={s.headerRow}>
        <p className={s.headerText}>
          “Секретный гость” — программа независимой оценки мест Островка, с которой
          каждая поездка будет выгодной
        </p>
        <a href="#" className={s.rulesLink}>Полные правила программы</a>
      </div>

      <div className={s.cards}>
        <article className={s.card}>
          <div className={s.imagePlaceholder} aria-hidden="true" >
            <img src={gloss} />
          </div>
          <h3 className={s.cardTitle}>Бесплатные привилегии</h3>
          <p className={s.cardDesc}>
            Получайте особые условия во время проверки: бесплатные завтраки, доступ в спа,
            поздний выезд и другие бонусы от отелей.
          </p>
        </article>

        <article className={s.card}>
          <div className={s.imagePlaceholder} aria-hidden="true" >
            <img src={gloss1} />
          </div>
          <h3 className={s.cardTitle}>Уникальные поездки</h3>
          <p className={s.cardDesc}>
            Выбирайте из списка отелей, которые ждут вашей оценки, и путешествуйте в новые
            города с выгодой и интересом.
          </p>
        </article>

        <article className={s.card}>
          <div className={s.imagePlaceholder} aria-hidden="true" >
            <img src={gloss2} />
          </div>
          <h3 className={s.cardTitle}>Личный рейтинг и награды</h3>
          <p className={s.cardDesc}>
            За каждый отчёт вы получаете баллы и повышаете свой уровень — вместе с этим
            открываются новые возможности и привилегии.
          </p>
        </article>
      </div>
    </section>
  );
}
