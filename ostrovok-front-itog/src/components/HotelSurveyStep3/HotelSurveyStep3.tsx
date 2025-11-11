import React from "react";
import s from "./HotelSurveyStep3.module.css";

type Values = {
  liked: string;
  improve: string;
  advantages: string;
  photos: File[];
  confirm: boolean;
};

type Props = {
  email?: string;
  hotelTitle?: string;
  dates?: string;
  heroImageUrl?: string;
  onSubmit?: (v: Values) => void;
};

function useUploader() {
  const [files, setFiles] = React.useState<File[]>([]);
  const [previews, setPreviews] = React.useState<string[]>([]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = e.target.files ? Array.from(e.target.files) : [];
    if (!list.length) return;

    const urls: string[] = [];
    for (const f of list) {
      try { urls.push(URL.createObjectURL(f)); } catch {}
    }
    setFiles((p) => [...p, ...list]);
    setPreviews((p) => [...p, ...urls]);
    e.target.value = "";
  };

  React.useEffect(() => {
    return () => {
      previews.forEach((u) => { try { URL.revokeObjectURL(u); } catch {} });
    };
  }, [previews]);

  return { files, previews, onChange };
}

export default function HotelSurveyStep3({
  email = "example@mail.ru",
  hotelTitle = "Отель Вега Измайлово",
  dates = "12–13 сентября",
  heroImageUrl = "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop",
  onSubmit,
}: Props) {
  const photos = useUploader();
  const [confirm, setConfirm] = React.useState(true);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const values: Values = {
      liked: String(fd.get("liked") || ""),
      improve: String(fd.get("improve") || ""),
      advantages: String(fd.get("advantages") || ""),
      photos: photos.files,
      confirm,
    };
    onSubmit?.(values);
  };

  return (
    <section className={s.wrap}>
      <div className={s.top}>
        <span className={s.email}>{email}</span>
        <span className={s.progress}>3/3</span>
      </div>

      {/* ВЕСЬ контент — в скролле */}
      <div className={s.scroll}>
        <div className={s.scrollStack}>
          {/* hero 100px с бейджем «10» слева и текстом по центру */}
          <div className={s.hero}>
            <img className={s.heroImg} src={heroImageUrl} alt={hotelTitle} />
            <div className={s.heroOverlay}>
              <span className={s.badge10}>10</span>
              <div className={s.heroText}>
                <div className={s.heroTitle}>{hotelTitle}</div>
                <div className={s.heroDates}>{dates}</div>
              </div>
            </div>
          </div>

          <h2 className={s.title}>Ваша оценка 10 (отлично) на основе ваших оценок</h2>

          <form id="hotel-survey-step3" className={s.form} onSubmit={handleSubmit}>
            {/* Что понравилось */}
            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Что понравилось?</legend>
              <textarea
                name="liked"
                className={s.textarea}
                minLength={50}
                maxLength={2000}
                placeholder="От 50 до 2000 символов"
                required
              />
              <div className={s.note}>*От 50 до 2000 символов</div>
            </fieldset>

            {/* Что можно улучшить */}
            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Что можно улучшить?</legend>
              <textarea
                name="improve"
                className={s.textarea}
                minLength={50}
                maxLength={2000}
                placeholder="От 50 до 2000 символов"
                required
              />
              <div className={s.note}>*От 50 до 2000 символов</div>
            </fieldset>

            {/* Главные преимущества */}
            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Главные преимущества отеля:</legend>
              <textarea
                name="advantages"
                className={s.textarea}
                minLength={50}
                maxLength={2000}
                placeholder="От 50 до 2000 символов"
                required
              />
              <div className={s.note}>*От 50 до 2000 символов</div>
            </fieldset>

            {/* Загрузка фото — как в шагах 1–2 */}
            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Загрузите фото</legend>

              <div className={s.uploadGrid}>
                <label className={s.uploadTile} title="Добавить фото">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className={s.uploadInput}
                    onChange={photos.onChange}
                  />
                  <svg className={s.plusIcon} viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 4v16M4 12h16" />
                  </svg>
                </label>

                {photos.previews.map((src, i) => (
                  <div key={`${src}-${i}`} className={s.uploadTile}>
                    <img className={s.thumb} src={src} alt={`Фото ${i + 1}`} />
                  </div>
                ))}
              </div>
            </fieldset>

            {/* Согласие */}
            <label className={s.agreeRow}>
              <input
                type="checkbox"
                checked={confirm}
                onChange={(e) => setConfirm(e.target.checked)}
                required
              />
              <span className={s.agreeText}>
                Я подтверждаю, что данный отзыв отражает мой собственный опыт и мое мнение
                об этом отеле, что меня не связывают ни личные, ни деловые отношения с этим заведением
              </span>
            </label>
          </form>

          {/* <div className={s.footer}>
            <button type="submit" form="hotel-survey-step3" className={s.submit}>
              Отправить
            </button>
          </div> */}
        </div>
      </div>
    </section>
  );
}
