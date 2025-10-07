import { useEffect, useState } from "react";
import API from "../Utils/API";
import "./Trainers.css";

const Trainers = () => {
  const [trainers, setTrainers] = useState([]);

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const res = await API.get("/api/trainers");
        setTrainers(res.data);
      } catch (err) {
        console.error("Error fetching trainers:", err);
      }
    };
    fetchTrainers();
  }, []);

  return (
    <div className="trainers-page">
      <h1>Meet Our Trainers</h1>
      <div className="trainers-grid">
        {trainers.map((t, i) => (
          <div className="trainer-card" key={i}>
            <div className="trainer-img">👤</div>
            <h3>{t.name}</h3>
            <p>{t.specialty}</p>
            <small>{t.experience}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trainers;
