import React from "react";
import { useQuery } from "@tanstack/react-query";
import SecretGuestLevel from "../../components/SecretGuestLevel/SecretGuestLevel";
import type { Booking } from "../../components/BookingsSection/BookingsSection";
import Layout from "../Layout/Layout";
import BookingsSection from "../../components/BookingsSection/BookingsSection";
import ApplyButton from "../../components/ApplyButton/ApplyButton";
import HotelDetails from "../../components/HotelDetails/HotelDetails";
import HotelsSection, { type Hotel } from "../../components/HotelsSection/HotelsSection";
import { getHotels, getHotel } from "../../api/applications";

/* ---------- мок-отели ---------- */
type ApiHotel = { id: number; name: string; address: string; rating: number; cost: number };
const mockHotels: ApiHotel[] = [
  { id: 101, name: "Отель Вега Измайлово", address: "Измайловское ш., 71, стр. 3В, Москва", rating: 8.9, cost: 6500 },
  { id: 102, name: "AZIMUT Смоленская", address: "Смоленская, 8, Москва", rating: 8.7, cost: 7200 },
  { id: 103, name: "Park Inn by Radisson", address: "Ленинградский пр-т, 37, Москва", rating: 8.5, cost: 6800 },
  { id: 104, name: "Холидей Инн Таганский", address: "Таганская, 12, Москва", rating: 8.3, cost: 5900 },
  { id: 105, name: "Cosmos", address: "просп. Мира, 150, Москва", rating: 8.2, cost: 5600 },
  { id: 106, name: "Marriott Tverskaya", address: "Тверская, 34, Москва", rating: 9.0, cost: 9800 },
  { id: 107, name: "SkyPoint", address: "Шереметьево, Химки", rating: 8.1, cost: 4300 },
  { id: 108, name: "Ibis Киевская", address: "пл. Киевского вокзала, Москва", rating: 8.4, cost: 5200 },
  { id: 109, name: "Radisson Blu", address: "Украина, Кутузовский пр-т, Москва", rating: 9.1, cost: 11500 },
  { id: 110, name: "StandArt Hotel", address: "Тверская, 26, Москва", rating: 9.2, cost: 12400 },
  { id: 111, name: "Mövenpick Taganskaya", address: "Земляной Вал, Москва", rating: 9.0, cost: 9900 },
  { id: 112, name: "Holiday Inn Sokolniki", address: "Русаковская, 24, Москва", rating: 8.6, cost: 6100 },
];

export default function MainPage() {
  // Проверяем наличие заявки
  const { data: application } = useQuery({
    queryKey: ["myApplication"],
    queryFn: async () => {
      try {
        const { getMyApplication } = await import("../../api/applications");
        const app = await getMyApplication();
        localStorage.setItem("application_data", JSON.stringify(app));
        return app;
      } catch {
        try {
          const stored = localStorage.getItem("application_data");
          return stored ? JSON.parse(stored) : null;
        } catch {
          return null;
        }
      }
    },
    retry: false,
  });

  const isAuthorized = application && application.status !== "draft";

  // tabs
  const [active, setActive] = React.useState<"bookings" | "secret">("bookings");

  // выбранный отель
  const [selectedHotelId, setSelectedHotelId] = React.useState<number | null>(null);

  // список отелей (попытка API, затем fallback к mockHotels)
  const {
    data: apiHotels = [],
    isLoading: hotelsLoading,
    error: hotelsError,
  } = useQuery<ApiHotel[]>({
    queryKey: ["hotels"],
    queryFn: () => getHotels(true) as unknown as Promise<ApiHotel[]>,
    enabled: active === "secret",
    retry: false,
  });

  const hotelsToShow: ApiHotel[] =
    active === "secret" && apiHotels && apiHotels.length > 0 ? apiHotels : mockHotels;

  // детали отеля (если с API не пришло — ищем в моках)
  const { data: apiHotelDetails } = useQuery<ApiHotel>({
    queryKey: ["hotel", selectedHotelId],
    queryFn: () => getHotel(selectedHotelId!) as unknown as Promise<ApiHotel>,
    enabled: !!selectedHotelId && active === "secret",
    retry: false,
  });

  const selectedHotel =
    (apiHotelDetails as ApiHotel | undefined) ||
    (selectedHotelId ? hotelsToShow.find((h) => h.id === selectedHotelId) : undefined);

  // мок для недостающих полей карточки деталей
  const mockHotelData = { bookingNo: "18267842", code: "349758312", paid: true };
  const mockInfoData = {
    overallText: "Очень хорошо",
    detailsText:
      "В номере есть двуспальная кровать, сейф, мини-холодильник и набор для приготовления чая/кофе. Бесплатный Wi-Fi. Уютная планировка, подходит для семей.",
    score: 4.0,
  };

  const items: Booking[] = [
    {
      id: "1",
      hotelName: "Отель Вега Измайлово",
      address: "Измайловское шоссе, д. 71, стр. 3В, Москва",
      bookingNo: "18267842",
      code: "349758312",
      price: 6500,
      paid: true,
      category: "secret",
    },
    {
      id: "2",
      hotelName: "Отель Вега Измайлово",
      address: "Измайловское шоссе, д. 71, стр. 3В, Москва",
      bookingNo: "18267842",
      code: "349758312",
      price: 6500,
      paid: true,
      category: "past",
    },
  ];

  return (
    <Layout menuActive={active} onMenuChange={setActive}>
      <div style={{ display: "flex", gap: "24px", flexDirection: "column" }}>
        {active === "bookings" ? (
          <BookingsSection items={items} onDetails={(b) => console.log("Подробнее:", b)} />
        ) : (
          <>
            <SecretGuestLevel
              authorized={!!isAuthorized}
              currentLevel={1}
              promoCode="FA1Sh4as2"
              onSendReport={() => console.log("Send report")}
            />

            {selectedHotelId ? (
              selectedHotel ? (
                <>
                  <button
                    type="button"
                    onClick={() => setSelectedHotelId(null)}
                    style={{
                      padding: "8px 16px",
                      marginBottom: "16px",
                      background: "#f0f0f0",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    ← Назад к списку отелей
                  </button>

                  <HotelDetails
                    hotel={{
                      name: selectedHotel.name,
                      address: selectedHotel.address,
                      price: selectedHotel.cost,
                      ...mockHotelData,
                    }}
                    info={mockInfoData}
                    completedSteps={5}
                  />
                </>
              ) : hotelsLoading ? (
                <div>Загрузка отеля…</div>
              ) : (
                <div>Отель не найден.</div>
              )
            ) : hotelsLoading && apiHotels.length === 0 ? (
              <div>Загрузка отелей…</div>
            ) : hotelsError && apiHotels.length === 0 ? (
              <div>Показываем отели по умолчанию.</div>
            ) : (
              <HotelsSection
                hotels={hotelsToShow.slice(0, 50).map<Hotel>((h) => ({
                  id: String(h.id),
                  name: h.name,
                  address: h.address,
                  rating: h.rating,
                  reviews: Math.floor(Math.random() * 900) + 100,
                  price: h.cost,
                  badges: ["TOP7", "VERIFIED"],
                  note: Math.random() > 0.7 ? "На данное предложение осталось 4 места" : undefined,
                }))}
                onSelect={(h) => setSelectedHotelId(Number(h.id))}
              />
            )}

            {!isAuthorized && <ApplyButton />}
          </>
        )}
      </div>
    </Layout>
  );
}
