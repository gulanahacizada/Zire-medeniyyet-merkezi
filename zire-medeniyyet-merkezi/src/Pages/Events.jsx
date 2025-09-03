
import React from "react";
import Eventshow from "../Components/Eventshow";
import "../Components/Eventshow.css";

const eventsData = [
  {
    id: 1,
    name: "Yaz Festivalı",
    image: "https://picsum.photos/id/1011/200/120",
    shortInfo: "Yaz mövsümünün ən böyük açıq hava festivalı.",
    date: "2025-09-25",
    time: "18:00",
  },
  {
    id: 2,
    name: "Musiqi Konserti",
    image: "https://picsum.photos/id/1012/200/120",
    shortInfo: "Populyar musiqiçilərin canlı ifası.",
    date: "2025-10-10",
    time: "20:30",
  },
  {
    id: 3,
    name: "İncəsənət Sərgisi",
    image: "https://picsum.photos/id/1013/200/120",
    shortInfo: "Müasir rəssamların işləri sərgilənəcək.",
    date: "2025-11-01",
    time: "10:00",
  },
  {
    id: 4,
    name: "Teatr Gecəsi",
    image: "https://picsum.photos/id/1014/200/120",
    shortInfo: "Məşhur tamaşanın premyerası.",
    date: "2025-09-30",
    time: "19:00",
  },
  {
    id: 5,
    name: "Texnologiya Forum",
    image: "https://picsum.photos/id/1015/200/120",
    shortInfo: "Yeni texnologiyalar və innovasiyalar.",
    date: "2025-10-20",
    time: "09:00",
  },
  {
    id: 6,
    name: "Kino Gecəsi",
    image: "https://picsum.photos/id/1016/200/120",
    shortInfo: "Seçilmiş filmlərin nümayişi.",
    date: "2025-10-05",
    time: "21:00",
  },
  {
    id: 7,
    name: "Yaradıcılıq Seminarı",
    image: "https://picsum.photos/id/1017/200/120",
    shortInfo: "Yaradıcılıq bacarıqlarını inkişaf etdirmək.",
    date: "2025-11-15",
    time: "14:00",
  },
  {
    id: 8,
    name: "Qida Festivalı",
    image: "https://picsum.photos/id/1018/200/120",
    shortInfo: "Dünyanın müxtəlif mətbəxləri bir arada.",
    date: "2025-09-28",
    time: "12:00",
  },
  {
    id: 9,
    name: "Səyahət Yarmarkası",
    image: "https://picsum.photos/id/1019/200/120",
    shortInfo: "Yay səyahət planları və endirimləri.",
    date: "2025-10-15",
    time: "11:00",
  },
  {
    id: 10,
    name: "Kitab Festivalı",
    image: "https://picsum.photos/id/1020/200/120",
    shortInfo: "Yerli və xarici müəlliflərlə görüş.",
    date: "2025-11-05",
    time: "10:00",
  },
];

const Events = () => {
  const handleDetail = (event) => {
    alert(`Ətraflı bax: ${event.name}`);
  };

  return (
    <div style={{ marginTop: "67px" }}>
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif", maxWidth: "600px", margin: "auto" }}>
      <h2>Tədbirlər</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {eventsData.map((event) => (
          <Eventshow key={event.id} event={event} onDetail={handleDetail} />
        ))}
      </div>
    </div>
    </div>
  );
};

export default Events;
