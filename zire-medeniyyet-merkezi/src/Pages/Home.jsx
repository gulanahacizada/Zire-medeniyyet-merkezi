import React from "react";
import { useState } from "react";
import Slider from "react-slick";
import zimoda from "../Images/zimoda.svg"
import "./Home.css"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SimpleBar from 'simplebar-react';
import 'simplebar-react/dist/simplebar.min.css';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Eventshow from "../Components/Eventshow";
import Location from "../Components/Location";
import Footer from "../Components/Footer";
import { Link } from "react-router-dom";


const Home = () => {
  let sliderRef = React.useRef(null); // Slider-ə referans

  const eventsData = [
  {
    id: 1,
    name: "Yaz Festivalı",
    image: "https://picsum.photos/id/1011/200/120",
    shortInfo: "Yaz mövsümünün ən böyük açıq hava festivalı.sssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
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
const courses = [
  {
    id: 1,
    name: "React Basics",
    image: "https://reactjs.org/logo-og.png",
    link: "/courses/react-basics"
  },
  {
    id: 2,
    name: "JavaScript Advanced",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png",
    link: "/courses/js-advanced"
  },
  {
    id: 3,
    name: "CSS Flexbox və Grid",
    image: "https://www.python.org/static/community_logos/python-logo.png",
    link: "/courses/css-flexbox-grid"
  },
  {
    id: 4,
    name: "Node.js Başlanğıc",
    image: "https://nodejs.org/static/images/logo.svg",
    link: "/courses/nodejs-basics"
  },
  {
    id: 5,
    name: "TypeScript Əsasları",
    image: "https://www.typescriptlang.org/assets/images/icons/apple-touch-icon-180x180.png",
    link: "/courses/typescript-basics"
  },
  {
    id: 6,
    name: "Vue.js Giriş",
    image: "https://vuejs.org/images/logo.png",
    link: "/courses/vuejs-intro"
  },
  {
    id: 7,
    name: "Python Proqramlaşdırma",
    image: "https://www.python.org/static/community_logos/python-logo.png",
    link: "/courses/python-programming"
  },
  {
    id: 8,
    name: "Django Framework",
    image: "https://static.djangoproject.com/img/logos/django-logo-negative.png",
    link: "/courses/django-framework"
  },
  {
    id: 9,
    name: "React Native Mobil Tətbiq",
    image: "https://reactnative.dev/img/header_logo.svg",
    link: "/courses/react-native"
  },
  {
    id: 10,
    name: "GraphQL API",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/17/GraphQL_Logo.svg",
    link: "/courses/graphql-api"
  },
];

const aboutData = {
  title: "Haqqımızda",
image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
  description: `Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.`
};


const allImages = [
  'https://picsum.photos/id/1011/600/400',
  'https://picsum.photos/id/1015/600/400',
  'https://picsum.photos/id/1025/600/400',
  'https://picsum.photos/id/1035/600/400',
  'https://picsum.photos/id/1045/600/400',
  'https://picsum.photos/id/1055/600/400',
  'https://picsum.photos/id/1065/600/400',
  'https://picsum.photos/id/1075/600/400',
  'https://picsum.photos/id/1085/600/400',
  'https://picsum.photos/id/1095/600/400',
  'https://picsum.photos/id/1105/600/400',
  'https://picsum.photos/id/1115/600/400',
];


  const [expanded, setExpanded] = useState(false);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false, // default oxlar yox
    autoplay: true,
    autoplaySpeed: 3000,
    appendDots: dots => (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: '50px' 
        }}
      >
        <button
          onClick={() => sliderRef.slickPrev()}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "20px",
            color: "#888", 
            marginRight: "10px"
          }}
        >
          <FaChevronLeft />
        </button>

        <ul className="custom-dots" style={{ margin: "0 10px",position: "relative" ,top: "-5px"}}>{dots}</ul>

        <button
          onClick={() => sliderRef.slickNext()}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "20px",
            color: "#888", 
            marginLeft: "10px"
          }}
        >
          <FaChevronRight />
        </button>
      </div>
    ),
  };
  const navigate = useNavigate();
   const handleDetail = (event) => {
    alert(`Ətraflı bax: ${event.name}`);
  };

  return (
    <div style={{ marginTop: "67px" }}>
      <div style={{ width: "100%"}}>
        <Slider ref={slider => (sliderRef = slider)} {...settings}>
          <div>
            <img
              src={zimoda}
              alt="slide 1"
              style={{ width: "100%", display: "block", marginBottom: "40px"  }}
            />
          </div>
          <div>
            <img
              src={zimoda}
              alt="slide 2"
              style={{ width: "100%", display: "block", marginBottom: "40px"  }}
            />
          </div>
          <div>
            <img
              src={zimoda}
              alt="slide 3"
              style={{ width: "100%", display: "block", marginBottom: "40px"  }}
            />
          </div>
          <div>
            <img
              src={zimoda}
              alt="slide 4"
              style={{ width: "100%", display: "block", marginBottom: "40px"  }}
            />
          </div>
        </Slider>
      </div>
     
  <div className="home-container">
        <h1 className="events-header">Tədbirlər</h1>
        <Link className="events-link" to='./events'>Hamısına bax</Link>

      <div className="home-events-scroll">
        {eventsData.map((event) => (
          <Eventshow key={event.id} event={event} onDetail={handleDetail} />
        ))}
      </div>
    </div>
      <div className="home-container">
        <h1 className="events-header course">Kurslar</h1>
        <Link className="events-link course" to='./courses'>Hamısına bax</Link>

      <div className="home-events-scroll">
        {courses.map((course) => (
          <Eventshow key={course.id} event={course} onDetail={handleDetail} />
        ))}
      </div>
    </div>
    <div className="about-container">
      <div className="about-content">
      <h1 className="about-title">{aboutData.title}</h1>
        <div className="about-description">{aboutData.description}</div>
      </div>
          <img
            src={aboutData.image}
            alt="Heydər Əliyev Mərkəzi"
          />
    </div>
<div className={`gallery-container ${expanded ? 'expanded' : ''}`}>
      <h1 className="events-header course">Qalereya </h1>
      <div className={`gallery-grid ${expanded ? 'expanded' : ''}`}>
        {allImages.map((url, index) => (
          <div
            className={`image-box layout-${Math.floor(index / 3) % 2 === 0 ? 'a' : 'b'}`}
            key={index}
          >
            <img src={url} alt={`image-${index}`} />
          </div>
        ))}
      </div>

      {!expanded && <div className="fade-overlay" />}
      {!expanded && (
        <button className="more-button" onClick={() => setExpanded(true)}>
          Daha çox
        </button>
      )}
    </div>
    <div style={{marginTop: "60px"}}>
      <h1 className="events-header" style={{width: '80%',margin: '50px auto'}}>Əlaqə</h1>
      <Location /> 
    </div>
<Footer/>
    </div>
  );
};

export default Home;
