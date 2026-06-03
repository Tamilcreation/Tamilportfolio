import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>BCA Graduate</h4>
                <h5>Alpha Arts and Science College, Chennai</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Completed Bachelor of Computer Applications with a focus on software development. Built foundational skills in programming, databases, and application development. CGPA: 6.5/10
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer</h4>
                <h5>Bhuvitech Web Solutions</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Started as a Flutter developer building a live multivendor eCommerce app — User, Vendor, and Delivery modules. Integrated Firebase, Google Auth, Google Maps, UPI payments, and managed full App Store and Play Store deployments.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer</h4>
                <h5>Bhuvitech Web Solutions</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Continuing to build and maintain production mobile apps. Expanded into web development with Next.js and React. Using AI tools (Codex, Gemini CLI, Claude) daily to analyse, debug, and solve problems faster.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
