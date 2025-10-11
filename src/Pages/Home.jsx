import Gallery from "../Components/Gallery";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section section-padding">
        <div className="hero-content container">
          {/* Main heading is a near-exact copy from the demo site's key message */}
          <h1>Unleash Your Inner Beast</h1>
          <p>
            Experience the ultimate fitness journey with state-of-the-art equipment and expert coaching.
          </p>
          <button className="btn-primary">START YOUR TRIAL TODAY</button>
        </div>
      </section>

      {/* Membership Programs Section (Styled as Features) */}
      <section className="features section-padding text-center">
        <div className="container">
          <h2>OUR MEMBERSHIP PROGRAMS</h2>
          <p className="section-subtitle">Find the perfect plan to unleash your full potential.</p>
          <div className="features-grid">
            {/* Card 1 */}
            <div className="feature-card">
              <h3>BASIC TRAINING</h3>
              <p>Access to all gym equipment and facilities. Perfect for self-starters.</p>
            </div>
            {/* Card 2 */}
            <div className="feature-card">
              <h3>ELITE COACHING</h3>
              <p>Includes personalized workout plans and weekly 1-on-1 sessions with a certified trainer.</p>
            </div>
            {/* Card 3 */}
            <div className="feature-card">
              <h3>ULTIMATE WARRIOR</h3>
              <p>All-access, personalized nutrition plan, and unlimited group classes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section - Keep the placeholder component */}
      <Gallery />

      {/* Testimonials Section (Member Success Stories) */}
      <section className="testimonials section-padding">
        <div className="container text-center">
          <h2 className="text-primary">MEMBER SUCCESS STORIES</h2>
          <p className="section-subtitle">Hear from those who found their fire at FireWolf.</p>
          <div className="testimonial-cards">
            {/* Testimonial Card 1 */}
            <div className="testimonial-card">
              <p>"Lost 15kg in 3 months! The atmosphere here is truly motivating and the coaches are top-notch."</p>
              <span>- Sameer K. | Elite Coaching</span>
            </div>
            {/* Testimonial Card 2 */}
            <div className="testimonial-card">
              <p>"The group fitness classes push me harder than I ever thought possible. Best gym in the city!"</p>
              <span>- Tanya S. | Ultimate Warrior</span>
            </div>
            {/* Testimonial Card 3 (Hidden on mobile via CSS) */}
            <div className="testimonial-card hidden-mobile">
              <p>"I've never felt stronger. The personalized plan made all the difference in achieving my goals."</p>
              <span>- Rohan P. | Basic Training</span>
            </div>
          </div>
        </div>
      </section>
      
      {/* Call To Action/Join Section - Often present at the end of such sites */}
       <section className="cta-section section-padding text-center" style={{ backgroundColor: 'var(--color-primary)' }}>
        <div className="container">
          <h2 style={{ color: 'var(--color-secondary)' }}>READY TO START YOUR JOURNEY?</h2>
          <p style={{ color: 'var(--color-secondary)', marginBottom: '2rem' }}>
            Don't wait. The time to transform is now. Join the FireWolf family.
          </p>
          {/* Note: Using an inline style to invert button color for this red section */}
          <button className="btn-primary" style={{ backgroundColor: 'var(--color-background)', color: 'var(--color-primary)' }}>
            GET STARTED
          </button>
        </div>
      </section>

    </div>
  );
};

export default Home;