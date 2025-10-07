import "./Services.css";

const Services = () => {
  return (
    <div className="services-page">
      {/* 🔥 Heading */}
      <section className="services-header">
        <h1>Our Premium Services</h1>
        <p>World-class fitness solutions to help you achieve your goals 💪</p>
      </section>

      {/* 🔥 Services Cards */}
      <section className="services-list">
        <div className="service-card">
          <h2>Personal Training</h2>
          <p>1-on-1 sessions with certified trainers to meet your fitness goals.</p>
        </div>

        <div className="service-card">
          <h2>Yoga & Flexibility</h2>
          <p>Enhance your mind-body balance with our expert yoga instructors.</p>
        </div>

        <div className="service-card">
          <h2>CrossFit & HIIT</h2>
          <p>High-intensity group training for strength, stamina, and endurance.</p>
        </div>

        <div className="service-card">
          <h2>Nutrition Guidance</h2>
          <p>Personalized meal & diet plans tailored to your body and goals.</p>
        </div>

        <div className="service-card">
          <h2>Cardio & Endurance</h2>
          <p>State-of-the-art equipment to boost your stamina and overall fitness.</p>
        </div>

        <div className="service-card">
          <h2>Body Transformation Programs</h2>
          <p>Custom programs for muscle gain, fat loss, and strength building.</p>
        </div>
      </section>

      {/* 🔥 Call To Action */}
      <section className="services-cta">
        <h2>Ready to transform?</h2>
        <p>Join FireWolf Fitness Center today and unleash your full potential!</p>
        <button>Join Now</button>
      </section>
    </div>
  );
};

export default Services;
