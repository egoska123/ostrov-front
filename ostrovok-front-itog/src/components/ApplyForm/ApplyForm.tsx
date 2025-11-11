import React from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createApplicationDraft, submitApplication, uploadApplicationPhotos } from "../../api/applications";
import s from "./ApplyForm.module.css";

type ApplyFormValues = {
  cityFrom: string;
  cityTo: string;
  travelWith: "alone" | "pair" | "family";
  q4: "a" | "b" | "c";
  q5: "a" | "b" | "c";
  q6: "a" | "b" | "c";
  q7: "a" | "b" | "c";
  q8: "a" | "b" | "c";
  q9text: string;
  photos: File[];
};

export default function ApplyForm({ email = "example@mail.ru" }: { email?: string }) {
  const [previews, setPreviews] = React.useState<string[]>([]);
  const [files, setFiles] = React.useState<File[]>([]);
  const queryClient = useQueryClient();

  const onFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = e.target.files ? Array.from(e.target.files) : [];
    if (!list.length) return;

    const nextFiles = [...files, ...list];
    const urls = list.map((f) => URL.createObjectURL(f));
    setFiles(nextFiles);
    setPreviews((p) => [...p, ...urls]);

    // очистим input, чтобы можно было снова выбрать те же файлы
    e.target.value = "";
  };

  React.useEffect(() => {
    return () => {
      previews.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [previews]);

  const submitFlow = useMutation({
    mutationFn: async (values: ApplyFormValues) => {
      const payload = {
        city_home: values.cityFrom,
        city_desired: values.cityTo,
        travel_party: values.travelWith === "alone" ? "a" : values.travelWith === "pair" ? "b" : "c",
        answers: { 
          q4: values.q4, 
          q5: values.q5, 
          q6: values.q6, 
          q7: values.q7, 
          q8: values.q8 
        },
        review_text: values.q9text,
      };
      
      console.log('Sending payload:', payload);
      
      try {
        const draft = await createApplicationDraft(payload);

        const appWithPhotos = values.photos.length
          ? await uploadApplicationPhotos(draft.id, values.photos)
          : draft;

        const submitted = await submitApplication(appWithPhotos.id);
        return submitted;
      } catch (error: any) {
        // If application already exists, try to get it
        if (error.message?.includes('уже существует заявка')) {
          console.log('Application already exists, fetching existing one...');
          const { getMyApplication } = await import('../../api/applications');
          const existingApp = await getMyApplication();
          return existingApp;
        }
        throw error;
      }
    },
    onSuccess: (data) => {
      // Cache the submitted application data
      queryClient.setQueryData(['myApplication'], data);
      // Also save to localStorage for persistence
      localStorage.setItem('application_data', JSON.stringify(data));
    },
  });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values: ApplyFormValues = {
      cityFrom: String(data.get("cityFrom") || ""),
      cityTo: String(data.get("cityTo") || ""),
      travelWith: (data.get("travelWith") as ApplyFormValues["travelWith"]) || "alone",
      q4: (data.get("q4") as ApplyFormValues["q4"]) || "a",
      q5: (data.get("q5") as ApplyFormValues["q5"]) || "a",
      q6: (data.get("q6") as ApplyFormValues["q6"]) || "a",
      q7: (data.get("q7") as ApplyFormValues["q7"]) || "a",
      q8: (data.get("q8") as ApplyFormValues["q8"]) || "a",
      q9text: String(data.get("q9text") || ""),
      photos: files,
    };
    await submitFlow.mutateAsync(values);
  };

  return (
    <section className={s.wrap} aria-labelledby="apply-title">
      <div className={s.top}>
        <span className={s.email}>{email}</span>
        <a href="#" className={s.link}>Заявка на программу "Секретный гость"</a>
      </div>

      <h2 id="apply-title" className={s.title}>
        Ваша оценка 10 (отлично) на основе ваших оценок
      </h2>

      <div className={s.scroll}>
        <form id="apply-form" className={s.form} onSubmit={onSubmit}>
          <fieldset className={s.fieldset}>
            <legend className={s.legend}>1. Введите город проживания</legend>
            <input name="cityFrom" className={s.input} placeholder="Москва" required />
          </fieldset>

          <fieldset className={s.fieldset}>
            <legend className={s.legend}>2. Введите желаемый город пребывания</legend>
            <input name="cityTo" className={s.input} placeholder="Москва" required />
          </fieldset>

          <fieldset className={s.fieldset}>
            <legend className={s.legend}>3. Выберите, что подходит вам. Путешествуете:</legend>
            <label className={s.option}>
              <input type="radio" name="travelWith" value="alone" defaultChecked />
              <span>Один</span>
            </label>
            <label className={s.option}>
              <input type="radio" name="travelWith" value="pair" />
              <span>С парой</span>
            </label>
            <label className={s.option}>
              <input type="radio" name="travelWith" value="family" />
              <span>С семьёй</span>
            </label>
          </fieldset>

          <fieldset className={s.fieldset}>
            <legend className={s.legend}>
              4. В соседнем номере всю ночь шёл ремонт… Ваша оценка шумоизоляции и действий администрации?
            </legend>
            <label className={s.option}>
              <input type="radio" name="q4" value="a" defaultChecked />
              <span>Резко негативная. Администрация не предупредила.</span>
            </label>
            <label className={s.option}>
              <input type="radio" name="q4" value="b" />
              <span>Объективно: ремонт вынужденный, нужна компенсация.</span>
            </label>
            <label className={s.option}>
              <input type="radio" name="q4" value="c" />
              <span>Поставлю высший балл, ремонт был необходим.</span>
            </label>
          </fieldset>

          <fieldset className={s.fieldset}>
            <legend className={s.legend}>
              5. Еда пришла холодной и с задержкой. На что указывает проблема?
            </legend>
            <label className={s.option}>
              <input type="radio" name="q5" value="a" defaultChecked />
              <span>Низкая скорость работы повара.</span>
            </label>
            <label className={s.option}>
              <input type="radio" name="q5" value="b" />
              <span>Нет тепловых подносов / длинная логистика.</span>
            </label>
            <label className={s.option}>
              <input type="radio" name="q5" value="c" />
              <span>Гость придирчив.</span>
            </label>
          </fieldset>

          <fieldset className={s.fieldset}>
            <legend className={s.legend}>
              6. Вам предлагают заполнить анкету… Почему этот вопрос некорректен?
            </legend>
            <label className={s.option}>
              <input type="radio" name="q6" value="a" defaultChecked />
              <span>Он слишком длинный.</span>
            </label>
            <label className={s.option}>
              <input type="radio" name="q6" value="b" />
              <span>Он навязывает положительный ответ.</span>
            </label>
            <label className={s.option}>
              <input type="radio" name="q6" value="c" />
              <span>Он не касается сервиса.</span>
            </label>
          </fieldset>

          <fieldset className={s.fieldset}>
            <legend className={s.legend}>
              7. Всё в отеле выглядит идеально… Что признак системных проблем?
            </legend>
            <label className={s.option}>
              <input type="radio" name="q7" value="a" defaultChecked />
              <span>Растения в лобби требуют обновления (их никто не поливает).</span>
            </label>
            <label className={s.option}>
              <input type="radio" name="q7" value="b" />
              <span>Постоянная текучка кадров (каждый день новые лица на ресепшене).</span>
            </label>
            <label className={s.option}>
              <input type="radio" name="q7" value="c" />
              <span>Старая, но чистая мебель.</span>
            </label>
          </fieldset>

          <fieldset className={s.fieldset}>
            <legend className={s.legend}>
              8. Можно ли поставить отелю «2» из 5 на основании одного серьёзного инцидента?
            </legend>
            <label className={s.option}>
              <input type="radio" name="q8" value="a" defaultChecked />
              <span>Да, один критический инцидент перечёркивает всё положительное.</span>
            </label>
            <label className={s.option}>
              <input type="radio" name="q8" value="b" />
              <span>Нет, оценка должна быть средней по всем критериям.</span>
            </label>
            <label className={s.option}>
              <input type="radio" name="q8" value="c" />
              <span>Да, если администрация отказалась признавать вину и решать проблему.</span>
            </label>
          </fieldset>

          {/* 9. Текст отзыва + загрузка фото */}
          <fieldset className={s.fieldset}>
            <legend className={s.legend}>
              9. Выполните задание: Напишите отзыв о вашей комнате, как будто вы уже являетесь
              “Секретным гостем”. Сделайте подробный отзыв и прикрепите пару фото
            </legend>

            <textarea
              name="q9text"
              className={s.textarea}
              placeholder="От 50 до 2000 символов…"
              minLength={50}
              maxLength={2000}
              required
            />
            <div className={s.note}>*От 50 до 2000 символов</div>

            <div className={s.uploadSection}>
              <div className={s.uploadTitle}>Загрузите фото</div>

              <div className={s.uploadGrid}>
                {/* кнопка добавления */}
                <label htmlFor="photos" className={s.uploadTile} title="Добавить фото">
                  <svg className={s.plusIcon} viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 4v16M4 12h16" />
                  </svg>
                </label>
                <input
                  id="photos"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={onFilesChange}
                  className={s.uploadInput}
                />

                {/* превью */}
                {previews.map((src, i) => (
                  <div key={src + i} className={s.uploadTile}>
                    <img src={src} alt={`Фото ${i + 1}`} className={s.thumb} />
                  </div>
                ))}
              </div>
            </div>
          </fieldset>
        </form>

        <div className={s.footer}>
          <button type="submit" form="apply-form" className={s.submit} disabled={submitFlow.isPending}>
            {submitFlow.isPending ? "Отправка…" : "Отправить заявку"}
          </button>
          {submitFlow.isError && (
            <div role="alert" className={s.error}>Ошибка: {(submitFlow.error as Error)?.message}</div>
          )}
          {submitFlow.isSuccess && (
            <div className={s.success}>Заявка отправлена на модерацию</div>
          )}
        </div>
      </div>
    </section>
  );
}
