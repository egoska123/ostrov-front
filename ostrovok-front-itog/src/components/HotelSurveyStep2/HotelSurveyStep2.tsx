import React from "react";
import s from "./HotelSurveyStep2.module.css";

export type Score = 1|2|3|4|5|6|7|8|9|10;

export type Step2Values = {
  checkin: "instantly" | "10" | "30" | "30+";
  politeness: Score;
  informing: "full" | "partial" | "none";
  speedRequests: Score;
  solving: "eff" | "partial" | "no";

  speedTech: Score;
  wifi: "stable" | "issues" | "slow" | "none";
  ac: "ok" | "noise" | "broken";
  plumbing: "ok" | "leak" | "broken";
  furniture: "new" | "worn" | "replace";

  foodQuality: Score;
  foodMatch: "full" | "partial" | "no";
  foodAssort: "rich" | "normal" | "poor";
  foodPhotos: File[];

  safetyQuality: Score;
  fireAlarm: "yes" | "no" | "notseen";
  exits: "free" | "blocked";
  safe: "ok" | "broken" | "none";
};

type Props = {
  email?: string;
  hotelTitle?: string;
  dates?: string;
  heroImageUrl?: string;
  onNext?: (v: Step2Values) => void;
};

/** Безопасный загрузчик с превью */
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

export default function HotelSurveyStep2({
  email = "example@mail.ru",
  hotelTitle = "Отель Вега Измайлово",
  dates = "12–13 сентября",
  heroImageUrl = "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop",
  onNext,
}: Props) {
  const [politeness, setPoliteness] = React.useState<Score>(5);
  const [speedRequests, setSpeedRequests] = React.useState<Score>(5);
  const [speedTech, setSpeedTech] = React.useState<Score>(5);
  const [foodQuality, setFoodQuality] = React.useState<Score>(5);
  const [safetyQuality, setSafetyQuality] = React.useState<Score>(5);

  const [checkin, setCheckin] = React.useState<Step2Values["checkin"]>("instantly");
  const [informing, setInforming] = React.useState<Step2Values["informing"]>("full");
  const [solving, setSolving] = React.useState<Step2Values["solving"]>("eff");

  const [wifi, setWifi] = React.useState<Step2Values["wifi"]>("stable");
  const [ac, setAc] = React.useState<Step2Values["ac"]>("ok");
  const [plumbing, setPlumbing] = React.useState<Step2Values["plumbing"]>("ok");
  const [furniture, setFurniture] = React.useState<Step2Values["furniture"]>("new");

  const [foodMatch, setFoodMatch] = React.useState<Step2Values["foodMatch"]>("full");
  const [foodAssort, setFoodAssort] = React.useState<Step2Values["foodAssort"]>("rich");

  const [fireAlarm, setFireAlarm] = React.useState<Step2Values["fireAlarm"]>("yes");
  const [exits, setExits] = React.useState<Step2Values["exits"]>("free");
  const [safe, setSafe] = React.useState<Step2Values["safe"]>("ok");

  const food = useUploader();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext?.({
      checkin, politeness, informing, speedRequests, solving,
      speedTech, wifi, ac, plumbing, furniture,
      foodQuality, foodMatch, foodAssort, foodPhotos: food.files,
      safetyQuality, fireAlarm, exits, safe,
    });
  };

  return (
    <section className={s.wrap}>
      <div className={s.top}>
        <span className={s.email}>{email}</span>
        <span className={s.progress}>2/3</span>
      </div>

      <div className={s.scroll}>
        <div className={s.scrollStack}>
          {/* hero (в скролле) */}
          <div className={s.hero}>
            <img className={s.heroImg} src={heroImageUrl} alt={hotelTitle} />
            <div className={s.heroOverlay}>
              <div className={s.heroText}>
                <div className={s.heroTitle}>{hotelTitle}</div>
                <div className={s.heroDates}>{dates}</div>
              </div>
            </div>
          </div>

          <h2 className={s.title}>Сервис и персонал</h2>

          <form id="hotel-step2" className={s.form} onSubmit={submit}>
            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Процедура заселения</legend>
              <Radio
                name="checkin"
                checked={checkin}
                onChange={setCheckin}
                options={[
                  ["instantly","Мгновенно"],
                  ["10","До 10 мин"],
                  ["30","10–30 мин"],
                  ["30+","Более 30 мин"],
                ]}
              />
            </fieldset>

            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Вежливость персонала*</legend>
              <ScoreRow value={politeness} onChange={setPoliteness}/>
            </fieldset>

            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Информированность:</legend>
              <Radio
                name="informing"
                checked={informing}
                onChange={setInforming}
                options={[
                  ["full","Полная"],
                  ["partial","Частичная"],
                  ["none","Не информированы"],
                ]}
              />
            </fieldset>

            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Работа персонала в течение проживания</legend>
              <div className={s.subHead}>Скорость реакции на запросы*</div>
              <ScoreRow value={speedRequests} onChange={setSpeedRequests}/>
              <div className={s.subHead}>Решение проблем:</div>
              <Radio
                name="solving"
                checked={solving}
                onChange={setSolving}
                options={[
                  ["eff","Эффективно"],
                  ["partial","Частично"],
                  ["no","Не решают"],
                ]}
              />
            </fieldset>

            <h2 className={s.title}>Техническое состояние и удобства</h2>

            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Скорость реакции на запросы*</legend>
              <ScoreRow value={speedTech} onChange={setSpeedTech}/>
            </fieldset>

            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Wi-Fi качество:</legend>
              <Radio
                name="wifi"
                checked={wifi}
                onChange={setWifi}
                options={[
                  ["stable","Стабильный, высокая скорость"],
                  ["issues","Работает с перебоями"],
                  ["slow","Очень медленный (менее 5 Мбит/с)"],
                  ["none","Отсутствует"],
                ]}
              />
            </fieldset>

            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Кондиционер:</legend>
              <Radio
                name="ac"
                checked={ac}
                onChange={setAc}
                options={[
                  ["ok","Работает"],
                  ["noise","Шумит"],
                  ["broken","Не работает"],
                ]}
              />
            </fieldset>

            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Сантехника:</legend>
              <Radio
                name="plumbing"
                checked={plumbing}
                onChange={setPlumbing}
                options={[
                  ["ok","Исправна"],
                  ["leak","Подтекает"],
                  ["broken","Не работает"],
                ]}
              />
            </fieldset>

            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Мебель:</legend>
              <Radio
                name="furniture"
                checked={furniture}
                onChange={setFurniture}
                options={[
                  ["new","Новая"],
                  ["worn","Немного изношена"],
                  ["replace","Требует замены"],
                ]}
              />
            </fieldset>

            <h2 className={s.title}>Питание</h2>

            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Качество продуктов*</legend>
              <ScoreRow value={foodQuality} onChange={setFoodQuality}/>
            </fieldset>

            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Соответствие описанию</legend>
              <Radio
                name="foodMatch"
                checked={foodMatch}
                onChange={setFoodMatch}
                options={[
                  ["full","Полное"],
                  ["partial","Частичное"],
                  ["no","Не соответствует"],
                ]}
              />
            </fieldset>

            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Ассортимент:</legend>
              <Radio
                name="foodAssort"
                checked={foodAssort}
                onChange={setFoodAssort}
                options={[
                  ["rich","Насыщенный"],
                  ["normal","Стандартный"],
                  ["poor","Скромный"],
                ]}
              />
            </fieldset>

            {/* Загрузка фото — input вложен в label! */}
            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Загрузите фото</legend>
              <div className={s.uploadGrid}>
                <label className={s.uploadTile} title="Добавить фото">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className={s.uploadInput}
                    onChange={food.onChange}
                  />
                  <svg className={s.plusIcon} viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 4v16M4 12h16" />
                  </svg>
                </label>

                {food.previews.map((src, i) => (
                  <div key={`${src}-${i}`} className={s.uploadTile}>
                    <img className={s.thumb} src={src} alt={`Фото питания ${i + 1}`} />
                  </div>
                ))}
              </div>
            </fieldset>

            <h2 className={s.title}>Безопасность</h2>

            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Оценка безопасности*</legend>
              <ScoreRow value={safetyQuality} onChange={setSafetyQuality}/>
            </fieldset>

            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Наличие пожарной сигнализации</legend>
              <Radio
                name="fireAlarm"
                checked={fireAlarm}
                onChange={setFireAlarm}
                options={[
                  ["yes","Да"],
                  ["no","Нет"],
                  ["notseen","Не заметил(а)"],
                ]}
              />
            </fieldset>

            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Состояние экстренных выходов:</legend>
              <Radio
                name="exits"
                checked={exits}
                onChange={setExits}
                options={[
                  ["free","Свободны"],
                  ["blocked","Загромождены"],
                ]}
              />
            </fieldset>

            <fieldset className={s.fieldset}>
              <legend className={s.legend}>Наличие сейфа:</legend>
              <Radio
                name="safe"
                checked={safe}
                onChange={setSafe}
                options={[
                  ["ok","Исправен"],
                  ["broken","Не работает"],
                  ["none","Отсутствует"],
                ]}
              />
            </fieldset>
          </form>

          
        </div>
      </div>
    </section>
  );
}

/* helpers */
function ScoreRow({
  value, onChange,
}: { value: Score; onChange: (v: Score) => void }) {
  const items = Array.from({ length: 10 }, (_, i) => (i + 1) as Score);
  return (
    <div className={s.scoreChips}>
      {items.map((n) => (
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
  );
}

function Radio<T extends string>({
  name, checked, onChange, options,
}: {
  name: string; checked: T; onChange: (v: T) => void; options: [T, string][];
}) {
  return (
    <div className={s.radioCol}>
      {options.map(([val, label]) => (
        <label key={val} className={s.option}>
          <input
            type="radio"
            name={name}
            checked={checked === val}
            onChange={() => onChange(val)}
          />
          <span>{label}</span>
        </label>
      ))}
    </div>
  );
}
