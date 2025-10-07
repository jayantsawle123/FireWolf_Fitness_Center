import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      <h1>About FireWolf Fitness Center</h1>
      <p>
        Established in 2023, FireWolf Fitness Center is dedicated to transforming lives through fitness, strength, and community. We provide premium facilities and expert guidance to help you achieve your goals.
      </p>

      <section className="about-facilities">
        <h2>Our Facilities</h2>
        <ul>
          <li>🏋️ Strength & Weight Training Zone</li>
          <li>🏃 Cardio & Endurance Area</li>
          <li>🧘 Yoga & Flexibility Studio</li>
          <li>🥗 Nutrition & Diet Consultation</li>
          <li>🔥 Personal Coaching & Progress Tracking</li>
        </ul>
      </section>
    </div>
  );
};

export default About;
