import { useEffect, useState } from "react";
import API from "../Utils/API";
import "./Plans.css";

const Plans = () => {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await API.get("/api/plans");
        setPlans(res.data);
      } catch (err) {
        console.error("Error fetching plans:", err);
      }
    };
    fetchPlans();
  }, []);

  return (
    <div className="plans-page">
      <h1>Membership Plans</h1>
      <div className="plans-grid">
        {plans.map((plan, i) => (
          <div className="plan-card" key={i}>
            <h2>{plan.name}</h2>
            <p>{plan.features.join(" + ")}</p>
            <h3>₹{plan.price} / {plan.duration}</h3>
            <button>Join Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plans;
