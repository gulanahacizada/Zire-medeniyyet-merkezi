import React from "react";
import Eventshow from "../Components/Eventshow";
import "../Components/Eventshow.css";
const Courses = () => {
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
    image: "https://css-tricks.com/wp-content/uploads/2018/10/css-flexbox-featured.png",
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
  const handleDetail = (course) => {
    alert(`Ətraflı bax: ${course.name}`);
  };

  return (
    <div style={{ marginTop: "67px" }}>
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif", maxWidth: "600px", margin: "auto" }}>
      <h2>Kurslar</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {courses.map((course) => (
          <Eventshow key={course.id} event={course} onDetail={handleDetail} />
        ))}
      </div>
    </div>
    </div>
  );
};

export default Courses;
