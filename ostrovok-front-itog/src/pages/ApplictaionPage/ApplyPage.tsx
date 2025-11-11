// src/pages/ApplyPage.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import ApplyForm from "../../components/ApplyForm/ApplyForm";
import SecretGuestLevel from "../../components/SecretGuestLevel/SecretGuestLevel";
import s from "./ApplyPage.module.css";

export default function ApplyPage() {
  const navigate = useNavigate();

  // Check for existing application
  const queryClient = useQueryClient();
  const { data: application, isLoading } = useQuery({
    queryKey: ['myApplication'],
    queryFn: async () => {
      try {
        const { getMyApplication } = await import('../../api/applications');
        const app = await getMyApplication();
        // Save to localStorage when we get it from API
        localStorage.setItem('application_data', JSON.stringify(app));
        return app;
      } catch (error: any) {
        // If no application exists, check localStorage
        try {
          const stored = localStorage.getItem('application_data');
          return stored ? JSON.parse(stored) : null;
        } catch {
          return null;
        }
      }
    },
    retry: false,
  });

  const isAuthorized = application && application.status !== 'draft';

  if (isLoading) {
    return (
      <div className={s.cont}>
        <button
          type="button"
          className={s.backBtn}
          onClick={() => navigate("/")}
        >
          <svg
            className={s.backIcon}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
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
        <div>Загрузка...</div>
      </div>
    );
  }

  return (
    <div className={s.cont}>
      <button
        type="button"
        className={s.backBtn}
        onClick={() => navigate("/")}
      >
        <svg
          className={s.backIcon}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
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

      {isAuthorized ? (
        <SecretGuestLevel 
          authorized={true} 
          currentLevel={1}
          promoCode="FA1Sh4as2"
          onSendReport={() => console.log('Send report')}
        />
      ) : (
        <ApplyForm email="example@mail.ru" />
      )}
    </div>
  );
}
