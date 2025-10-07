import Gallery from "../Components/Gallery";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Transform Your Body & Mind</h1>
          <p>🔥 Unleash your inner beast at FireWolf Fitness Center</p>
          <button>Join Now</button>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">🏋️ Modern Equipment</div>
          <div className="feature-card">💪 Certified Trainers</div>
          <div className="feature-card">🥗 Nutrition Guidance</div>
          <div className="feature-card">🧘 Personal Coaching</div>
        </div>
      </section>
      <Gallery/>
      </div>
    
  );
};

export default Home;
