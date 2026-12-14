import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Page from "../components/Page.jsx";

const ICONS = "https://cdn-icons-png.flaticon.com/512";
const features = [
  ["1048/1048953", "Expert Tutors", "Learn from industry professionals who bring real-world experience to every class."],
  ["3135/3135715", "Flexible Learning", "Access your courses anytime, from any device — your learning, your way."],
  ["2920/2920344", "Certificates", "Earn certificates for completed courses to showcase your skills and achievements."],
];
const popular = [
  ["full-stack-web-development.jpg", "Full Stack Web Development", "Master HTML, CSS, JS, and backend frameworks to become a complete developer."],
  ["data-science.jpg", "Data Science & AI", "Analyze data, train ML models, and use AI to solve real-world challenges."],
  ["graphic-designing.jpeg", "Graphic Design Masterclass", "Design stunning visuals and user interfaces with Figma and Adobe tools."],
  ["cyber-security.jpeg", "Cyber Security Basics", "Learn how to protect networks, devices, and data from cyber threats."],
];

// "/#features" should scroll to the section, which appears only after React has drawn the page
function useHashScroll() {
  useEffect(() => {
    if (!window.location.hash) return;
    const timer = setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView(), 200);
    return () => clearTimeout(timer);
  }, []);
}

export default function Home() {
  const navigate = useNavigate();
  useHashScroll();

  return (
    <Page css="home" nav>
      <section className="hero">
        <div className="hero-text">
          <h2>Learn From <span>Experts</span> Anytime, Anywhere!</h2>
          <p>Join LearnHub and unlock thousands of interactive online courses designed to empower your career and enhance your skills.</p>
          <button onClick={() => navigate("/login")}>Get Started</button>
        </div>
        <img src="/images/OnlineLearning.png" alt="Online Learning" />
      </section>

      <section className="features" id="features">
        <h2>Why Choose LearnHub?</h2>
        <div className="feature-container">
          {features.map(([icon, title, text]) => (
            <div className="feature" key={title}>
              <img src={`${ICONS}/${icon}.png`} alt={title} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="courses" id="courses">
        <h2>Popular Courses</h2>
        <div className="course-container">
          {popular.map(([image, title, text]) => (
            <div className="course" key={title}>
              <img src={`/images/${image}`} alt={title} />
              <div className="course-info">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer id="footer">
        <div className="footer-container">
          <div className="footer-col">
            <h3>About LearnHub</h3>
            <p>LearnHub is your gateway to world-class learning experiences. We bring expert instructors, modern tools, and engaging content to help you succeed.</p>
          </div>
          <div className="footer-col">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <a href="#features">Features</a>
            <a href="#courses">Courses</a>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>
          <div className="footer-col">
            <h3>Contact Us</h3>
            <p>Email: <a href="mailto:support@learnhub.com">support@learnhub.com</a></p>
            <p>Phone: +91 98765 43210</p>
            <p>Address: Surat, India</p>
          </div>
        </div>
        <div className="footer-bottom">© 2025 LearnHub | Designed with ❤️ by Team LearnHub</div>
      </footer>
    </Page>
  );
}
