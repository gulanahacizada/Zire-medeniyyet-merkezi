import React ,{useState} from 'react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import "./Location.css"
const Location = () => {
    const contactData = {
  email: "ziremedeniyyetmerkezi@gmail.com",
  phone: "+994 50 123 45 67",
  workdays: "Hər gün",
  hours: "09:00 - 18:00",
  instagram: "https://instagram.com",
  whatsapp: "https://wa.me/994XXXXXXXXX"
};
const [contact, setContact] = useState(contactData);
  return (
    <div className="wrapper">
      <div className="contactBox">
        <div style={{ margin: "auto" }}>
          <h2 className="title">Zirə Mədəniyyət Mərkəzi</h2>
          <p className="contactText"><strong>E-mail:</strong> {contact.email}</p>
          <p className="contactText"><strong>Telefon:</strong> {contact.phone}</p>
          <p className="contactText"><strong>İş günləri:</strong> {contact.workdays}</p>
          <p className="contactText"><strong>İş saatları:</strong> {contact.hours}</p>
          <div className="icons">
            <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="icon">
              <FaInstagram size={24} />
            </a>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="icon">
              <FaWhatsapp size={24} />
            </a>
          </div>
        </div>
      </div>
      <div className="mapBox">
        <iframe
          title="Zirə Mədəniyyət Mərkəzi"
         src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3038.1483615473253!2d50.299873!3d40.405564!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4030437222543133%3A0x7fd2bc9b12cb9ee3!2z0K3QutC-LdC_0LDRgNC6IMKr0JfQuNGA0Y_Cuw!5e0!3m2!1saz!2saz!4v1755690593493!5m2!1saz!2saz"
          width="100%"
          height="100%"
          style={{ border: 0, borderRadius: "12px" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};


export default Location;

       
   
