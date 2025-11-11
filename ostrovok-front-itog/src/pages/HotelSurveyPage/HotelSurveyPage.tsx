import React from "react";
import { useNavigate } from "react-router-dom";
import s from "./HotelSurveyPage.module.css";
import HotelSurveyStep1 from "../../components/HotelSurveyStep1/HotelSurveyStep1";
import HotelSurveyStep2 from "../../components/HotelSurveyStep2/HotelSurveyStep2";
import HotelSurveyStep3 from "../../components/HotelSurveyStep3/HotelSurveyStep3";

export default function HotelSurveyPage() {
  const navigate = useNavigate();
  const [step, setStep] = React.useState<1 | 2 | 3>(1);

  return (
    <div className={s.cont}>
      <button
        type="button"
        className={s.backBtn}
        onClick={() => navigate("/")}
      >
        <svg className={s.backIcon} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M15 18l-6-6 6-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Вернуться назад
      </button>

      {step === 1 && (
        <HotelSurveyStep1
          email="example@mail.ru"
          hotelTitle="Отель Вега Измайлово"
          dates="12–13 сентября"
          onNext={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <div className={s.stub}>
           <HotelSurveyStep2
                email="example@mail.ru"
                hotelTitle="Отель Вега Измайлово"
                dates="12–13 сентября"
                onNext={(values) => console.log("step2 ->", values)}
            />
          <div className={s.stubActions}>
            <button className={s.btnGhost} onClick={() => setStep(1)}>
              Назад к шагу 1
            </button>
            <button className={s.btnPrimary} onClick={() => setStep(3)}>
              Далее
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className={s.stub}>
           <HotelSurveyStep3
            email="example@mail.ru"
            hotelTitle="Отель Вега Измайлово"
            dates="12–13 сентября"
            onSubmit={(v) => {
            console.log("step3 ->", v);
            // здесь можно отправлять на сервер и делать редирект
            }}
            />
          <div className={s.stubActions}>
            <button className={s.btnGhost} onClick={() => setStep(2)}>
              Назад к шагу 2
            </button>
            <button className={s.btnPrimary} onClick={() => setStep(3)}>
              Отправить
            </button>
          </div>
        </div>
        
      )}
    </div>
  );
}
