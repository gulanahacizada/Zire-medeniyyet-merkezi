import React from "react";
import "./Eventshow.css";

const Eventshow = ({ event, onDetail }) => {
  
  return (
    <div className="event-card">
      <img src={event.image} alt={event.name} className="event-image" />
      <h3 className="event-name">{event.name}</h3>
      <p className="event-info">{event.shortInfo}</p>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
      <button className="event-button" onClick={() => onDetail(event)}>
        Ətraflı bax
      </button>
      <p className="event-datetime">
        {event.date} <br/>
        {event.time}
      </p>
      </div>
      
    </div>
  );
};

export default Eventshow;
