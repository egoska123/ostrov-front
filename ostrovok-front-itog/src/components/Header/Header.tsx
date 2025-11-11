import s from "./Header.module.css";

import like from "../../assets/icons/SVG.svg"
import bell from "../../assets/icons/SVG (1).svg"
import language from "../../assets/icons/SVG (2).svg"
import money from "../../assets/icons/Vector (4).svg"
import support from "../../assets/icons/SVG (3).svg"
import profile from "../../assets/icons/SVG (4).svg"


type HeaderProps = {
  email?: string;
  onFavoriteClick?: () => void;
  onBellClick?: () => void;
  onMenuClick?: () => void;
};

export default function Header({
  email,
  onFavoriteClick,
  onBellClick,
  onMenuClick,
}: HeaderProps) {
  return (
    <header className={s.header}>
      <div className={s.left}>
        <svg xmlns="http://www.w3.org/2000/svg" width="130" height="40" viewBox="0 0 130 40" fill="none">
            <path d="M71.8398 24.51C69.6798 24.51 68.0498 22.71 68.0498 20.54C68.0498 18.38 69.6798 16.58 71.8398 16.58C74.0098 16.58 75.8198 18.38 75.8198 20.54C75.8198 22.71 74.0098 24.51 71.8398 24.51ZM71.9398 13.51C68.1398 13.51 65.0698 16.58 65.0698 20.54C65.0698 24.51 68.1398 27.39 71.9398 27.39C75.7298 27.39 78.7998 24.33 78.7998 20.54C78.7998 16.76 75.7298 13.51 71.9398 13.51Z" fill="#0E41D2"/>
            <path d="M56.8997 24.67C54.6497 24.67 52.9596 22.79 52.9596 20.54C52.9596 18.29 54.6497 16.41 56.8997 16.41C58.9597 16.41 60.6396 18.29 60.6396 20.54C60.6396 22.79 58.9597 24.67 56.8997 24.67ZM57.2996 13.51C55.5896 13.51 54.0296 14.31 52.9396 15.66L52.8097 13.87H49.8896V31.72H53.1396V26.67L52.9897 25.33C54.0797 26.62 55.6196 27.39 57.2996 27.39C60.7296 27.39 63.6196 24.33 63.6196 20.54C63.6196 16.76 60.7296 13.51 57.2996 13.51Z" fill="#0E41D2"/>
            <path d="M29.2997 16.58C30.7397 16.58 31.9997 17.48 32.7297 18.74L35.4397 17.3C34.3497 14.95 31.9997 13.51 29.2897 13.51C25.4997 13.51 22.4297 16.58 22.4297 20.54C22.4297 24.51 25.4997 27.39 29.2897 27.39C31.9997 27.39 34.3497 25.95 35.4397 23.61L32.7297 22.16C31.9997 23.43 30.7397 24.33 29.2997 24.33C27.3097 24.33 25.4997 22.53 25.4997 20.54C25.4997 18.38 27.3097 16.58 29.2997 16.58Z" fill="#0E41D2"/>
            <path d="M36.3398 16.76H40.6798V27.03H43.7498V16.76H48.0898V13.87H36.3398V16.76Z" fill="#0E41D2"/>
            <path d="M11.4098 24.15C8.15977 24.15 5.25977 21.26 5.25977 17.84C5.25977 14.59 8.15977 11.71 11.4098 11.71C14.8398 11.71 17.5498 14.59 17.5498 17.84C17.5498 21.26 14.8398 24.15 11.4098 24.15ZM11.4098 8.28003C6.16977 8.28003 2.00977 12.61 2.00977 17.84C2.00977 23.06 6.16977 27.39 11.4098 27.39C16.6498 27.39 20.9798 23.24 20.9798 17.84C20.9798 12.43 16.8298 8.28003 11.4098 8.28003Z" fill="#0E41D2"/>
            <path d="M125.73 27.3901C126.93 27.3901 127.9 26.4201 127.9 25.2301C127.9 24.0301 126.93 23.0601 125.73 23.0601C124.53 23.0601 123.56 24.0301 123.56 25.2301C123.56 26.4201 124.53 27.3901 125.73 27.3901Z" fill="#0E41D2"/>
            <path d="M127.09 21.08L127.99 8.28003H123.47L124.38 21.08H127.09Z" fill="#0E41D2"/>
            <path d="M116.57 20.36C117.65 20.18 118.37 19.64 119.1 17.84L120.54 13.87H117.38L116.11 17.66C115.75 18.74 115.12 19.1 114.22 19.1H112.68V13.87H109.52V27.03H112.68V21.8H114.04C115.12 21.8 115.57 22.16 116.11 23.24L117.74 27.03H121.26L119.27 22.7C118.55 21.26 117.65 20.54 116.56 20.36H116.57Z" fill="#0E41D2"/>
            <path d="M87.2996 24.51H83.8596V21.44H87.4796C88.3796 21.44 89.1096 21.98 89.1096 22.89C89.1096 23.97 88.3796 24.51 87.2996 24.51ZM83.8596 16.41H87.1196C88.1996 16.41 88.7395 16.79 88.7395 17.75C88.7395 18.33 88.5596 19.28 87.2996 19.28H83.8596V16.41ZM90.0295 20.39V20.33C90.0295 20.33 91.8095 19.59 91.8095 17.3C91.8095 15.24 90.1896 13.87 87.2996 13.87H80.7896V27.03H87.6096C90.4996 27.03 92.3495 25.76 92.3495 23.31C92.3495 20.85 90.0295 20.39 90.0295 20.39Z" fill="#0E41D2"/>
            <path d="M100.57 24.51C98.4098 24.51 96.7798 22.71 96.7798 20.54C96.7798 18.38 98.4098 16.58 100.57 16.58C102.74 16.58 104.55 18.38 104.55 20.54C104.55 22.71 102.74 24.51 100.57 24.51ZM100.67 13.51C96.8698 13.51 93.7998 16.58 93.7998 20.54C93.7998 24.51 96.8698 27.39 100.67 27.39C104.46 27.39 107.53 24.33 107.53 20.54C107.53 16.76 104.46 13.51 100.67 13.51Z" fill="#0E41D2"/>
        </svg>

      </div>

      <div className={s.right}>
        <div className={s.icons}>
          <button
            type="button"
            aria-label="Избранное"
            className={s.iconBtn}
            onClick={onFavoriteClick}
          >
            <img src={like} />
          </button>

          <button
            type="button"
            aria-label="Уведомления"
            className={s.iconBtn}
            onClick={onBellClick}
          >
            <img src={bell} />
          </button>

          <button
            type="button"
            aria-label="Язык"
            className={s.iconBtn}
            onClick={onBellClick}
          >
            <img src={language} />
          </button>

          <button
            type="button"
            aria-label="Валюта"
            className={s.iconBtn}
            onClick={onBellClick}
          >
            <img src={money} />
          </button>

          <button
            type="button"
            aria-label="Поддержка"
            className={s.iconBtn}
            onClick={onBellClick}
          >
            <img src={support} />
          </button>

          <button
            type="button"
            aria-label="Профиль"
            className={s.iconBtn}
            onClick={onBellClick}
          >
            <img src={profile} />
          </button>
        </div>

        {email && (
          <span className={s.email} title={email}>
            {email}
          </span>
        )}

        <button
          type="button"
          aria-label="Меню"
          className={s.iconBtn}
          onClick={onMenuClick}
        >
          <svg viewBox="0 0 24 24" className={s.iconSvg} aria-hidden="true">
            <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
          </svg>
        </button>
      </div>
    </header>
  );
}
