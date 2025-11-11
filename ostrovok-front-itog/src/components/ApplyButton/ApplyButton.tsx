import React from "react";
import { useNavigate } from "react-router-dom";

type ApplyButtonProps = {
  to?: string;                         // маршрут по клику
  children?: React.ReactNode;          // текст кнопки (по умолчанию — из макета)
};

export default function ApplyButton({
  to = "/application",
  children = "Подать заявку на участие в программе",
}: ApplyButtonProps) {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate(to)}
      style={{
        display: "flex",
        minWidth: "var(--width-40, 40px)",
        padding: "24px 32px",
        justifyContent: "center",
        alignItems: "center",
        gap: "8px",
        borderRadius: "12px",
        background: "var(--color-azure-44, #0E41D2)",
        color: "#FFF",
        border: "none",
        cursor: "pointer",
        alignSelf: "center",
      }}
    >
      {children}
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        aria-hidden="true"
        style={{ marginLeft: 8 }}
      >
        <path
          d="M8 1l1.2 3.5L13 6l-3.8.5L8 10l-1.2-3.5L3 6l3.8-.5L8 1zM2 11l1.2.6L4 13l.6-1.4L6 11l-1.4-.6L4 9l-.6 1.4L2 11zM11 12l.8.4.4.8.4-.8.8-.4-.8-.4-.4-.8-.4.8L11 12z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}
