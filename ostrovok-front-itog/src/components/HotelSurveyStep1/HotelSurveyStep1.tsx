// src/components/HotelSurvey/HotelSurveyStep1.tsx
import React from "react";
import s from "./HotelSurveyStep1.module.css";

type Values = {
  photoMatch: "full" | "minor" | "no";
  photoProof: File[];
  amenities: "all" | "partial" | "extra";
  amenitiesComment: string;
  cleanRoom: number;
  cleanBathroom: number;
  cleanLinen: number;
  cleanPublic: number;
  cleanPhotos: File[];
};

type Props = {
  email?: string;
  hotelTitle?: string;
  dates?: string;
  onNext?: (values: Values) => void;
  heroImageUrl?: string;
};

function useUploader() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [previews, setPreviews] = React.useState<string[]>([]);
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = e.target.files ? Array.from(e.target.files) : [];
    if (!list.length) return;
    setFiles((p) => [...p, ...list]);
    setPreviews((p) => [...p, ...list.map((f) => URL.createObjectURL(f))]);
    e.target.value = "";
  };
  React.useEffect(() => () => previews.forEach(URL.revokeObjectURL), [previews]);
  return { files, previews, onChange };
}

export default function HotelSurveyStep1({
  email = "example@mail.ru",
  hotelTitle = "Отель Вега Измайлово",
  dates = "12–13 сентября",
  onNext,
  heroImageUrl = "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop",
}: Props) {
  const [photoMatch, setPhotoMatch] = React.useState<Values["photoMatch"]>("full");
  const [amenities, setAmenities] = React.useState<Values["amenities"]>("all");
  const [amenitiesComment, setAmenitiesComment] = React.useState("");

  const [cleanRoom, setCleanRoom] = React.useState(5);
  const [cleanBathroom, setCleanBathroom] = React.useState(5);
  const [cleanLinen, setCleanLinen] = React.useState(5);
  const [cleanPublic, setCleanPublic] = React.useState(5);

  const proof = useUploader();
  const clean = useUploader();

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    onNext?.({
      photoMatch,
      photoProof: proof.files,
      amenities,
      amenitiesComment,
      cleanRoom,
      cleanBathroom,
      cleanLinen,
      cleanPublic,
      cleanPhotos: clean.files,
    });
  };

  return (
    <section className={s.wrap} aria-labelledby="survey-title">
      <div className={s.top}>
        <span className={s.email}>{email}</span>
        <span className={s.progress}>1/3</span>
      </div>

      {/* ВЕСЬ контент формы внутри прокрутки */}
      <div className={s.scroll}>
        <div className={s.scrollStack}>
          {/* hero теперь тоже скроллится */}
          <div className={s.hero}>
            <img className={s.heroImg} src={heroImageUrl} alt={hotelTitle} />
            <div className={s.heroOverlay}>
              <div className={s.heroText}>
                <div className={s.heroTitle}>{hotelTitle}</div>
                <div className={s.heroDates}>{dates}</div>
              </div>
            </div>
          </div>

          <h2 id="survey-title" className={s.title}>
            Ваша оценка 10 (отлично) на основе ваших оценок
          </h2>

          <form id="hotel-survey-step1" className={s.form} onSubmit={send}>
            {/* 1. Соответствие фотографий */}
            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Соответствие фотографий*</legend>

              <label className={s.option}>
                <input
                  type="radio"
                  name="photoMatch"
                  checked={photoMatch === "full"}
                  onChange={() => setPhotoMatch("full")}
                />
                <span>Фото на сайте полностью соответствуют реальности</span>
              </label>
              <label className={s.option}>
                <input
                  type="radio"
                  name="photoMatch"
                  checked={photoMatch === "minor"}
                  onChange={() => setPhotoMatch("minor")}
                />
                <span>Фото устарели, есть небольшие расхождения</span>
              </label>
              <label className={s.option}>
                <input
                  type="radio"
                  name="photoMatch"
                  checked={photoMatch === "no"}
                  onChange={() => setPhotoMatch("no")}
                />
                <span>Фото не соответствуют реальности</span>
              </label>

              <div className={s.uploadSection}>
                <div className={s.uploadTitle}>
                  Загрузите фото <span className={s.note}>(~5)</span>
                </div>
                <div className={s.uploadGrid}>
                  <label htmlFor="proofPhotos" className={s.uploadTile} title="Добавить фото">
                    <svg className={s.plusIcon} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 4v16M4 12h16" />
                    </svg>
                  </label>
                  <input
                    id="proofPhotos"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={proof.onChange}
                    className={s.uploadInput}
                  />
                  {proof.previews.map((src, i) => (
                    <div key={src + i} className={s.uploadTile}>
                      <img src={src} alt={`Фото соответствия ${i + 1}`} className={s.thumb} />
                    </div>
                  ))}
                </div>
              </div>
            </fieldset>

            {/* 2. Полнота описания удобств */}
            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Полнота описания удобств*</legend>

              <label className={s.option}>
                <input
                  type="radio"
                  name="amenities"
                  checked={amenities === "all"}
                  onChange={() => setAmenities("all")}
                />
                <span>Все заявленные удобства работают</span>
              </label>
              <label className={s.option}>
                <input
                  type="radio"
                  name="amenities"
                  checked={amenities === "partial"}
                  onChange={() => setAmenities("partial")}
                />
                <span>Часть удобств не работает</span>
              </label>
              <label className={s.option}>
                <input
                  type="radio"
                  name="amenities"
                  checked={amenities === "extra"}
                  onChange={() => setAmenities("extra")}
                />
                <span>Есть удобства, не указанные на сайте</span>
              </label>

              <textarea
                className={s.textarea}
                placeholder="Комментарий (необязательно)…"
                value={amenitiesComment}
                onChange={(e) => setAmenitiesComment(e.target.value)}
              />
            </fieldset>

            {/* 3. Чистота и гигиена */}
            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Чистота и гигиена*</legend>

              <ScoreRow label="Чистота в номере" value={cleanRoom} onChange={setCleanRoom} />
              <ScoreRow label="Санитарное состояние санузла" value={cleanBathroom} onChange={setCleanBathroom} />
              <ScoreRow label="Свежесть постельного белья" value={cleanLinen} onChange={setCleanLinen} />
              <ScoreRow label="Чистота общественных зон" value={cleanPublic} onChange={setCleanPublic} />

              <div className={s.uploadSection}>
                <div className={s.uploadTitle}>Загрузите фото</div>
                <div className={s.uploadGrid}>
                  <label htmlFor="cleanPhotos" className={s.uploadTile} title="Добавить фото">
                    <svg className={s.plusIcon} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 4v16M4 12h16" />
                    </svg>
                  </label>
                  <input
                    id="cleanPhotos"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={clean.onChange}
                    className={s.uploadInput}
                  />
                  {clean.previews.map((src, i) => (
                    <div key={src + i} className={s.uploadTile}>
                      <img src={src} alt={`Фото чистоты ${i + 1}`} className={s.thumb} />
                    </div>
                  ))}
                </div>
              </div>
            </fieldset>
          </form>

          <div className={s.footer}>
            <button type="submit" form="hotel-survey-step1" className={s.submit}>
              Продолжить
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScoreRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  const chips = Array.from({ length: 10 }, (_, i) => i + 1);
  return (
    <div className={s.scoreGroup}>
      <div className={s.scoreLabel}>{label}</div>
      <div className={s.scoreChips}>
        {chips.map((n) => (
          <button
            key={n}
            type="button"
            className={`${s.chip} ${value === n ? s.chipActive : ""}`}
            onClick={() => onChange(n)}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
