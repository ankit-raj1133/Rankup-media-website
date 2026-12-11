
import { useState } from "react";
import {
  ArrowUpRight, Menu, X, Search, Target,
  Users, TrendingUp, BarChart3, Globe,
  CheckCircle2,
  ChevronDown, Mail, Phone, ArrowRight,
  Megaphone
} from "lucide-react";

import "./App.css";

const services = [
  {
    icon: Target,
    title: "Google Ads",
    description: "Reach customers actively searching for your products and services."
  },
  {
    icon: Megaphone,
    title: "Meta Ads",
    description: "Build awareness and generate leads through ."
  },
  {
    icon: Users,
    title: "Lead Generation",
    description: "Attract relevant prospects and turn them into business opportunities."
  },
  {
    icon: Search,
    title: "SEO Services",
    description: "Improve your organic visibility and grow your website traffic."
  },
  {
    icon: TrendingUp,
    title: "Affiliate Marketing",
    description: "Build performance-based partnerships to grow your business."
  },
  {
    icon: Globe,
    title: "Website Development",
    description: "Create landing pages and websites designed for conversions."
  }
];

const steps = [
  ["01", "Understand", "We understand your business and goals."],
  ["02", "Strategize", "We create a marketing strategy."],
  ["03", "Execute", "We launch and manage campaigns."],
  ["04", "Optimize", "We track performance and improve results."]
];

const faqs = [
  {
    q: "What services does RankUp provide?",
    a: "We focus on digital advertising, lead generation, SEO, affiliate marketing and website development."
  },
  {
    q: "Do you work with small businesses?",
    a: "Yes. Our service approach can be adapted to startups and small businesses."
  },
  {
    q: "How can I get started?",
    a: "Contact us through the enquiry form and tell us about your business goals."
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const closeMenu = () => setMenuOpen(false);

  function handleSubmit(e) {
    e.preventDefault();
    alert("Thank you! Your demo enquiry has been submitted.");
    e.target.reset();
  }

  return (
    <>
      {/* NAVBAR */}

      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          RANK<span>UP.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {["Home", "Services", "About", "Process", "Contact"].map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Let's Talk <ArrowUpRight size={17} />
          </a>
        </nav>
      </header>

      <main>

        {/* HERO SECTION */}

        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              <span className="dot"></span>
              PERFORMANCE MARKETING AGENCY
            </span>

            <h1>
              Turn Your Vision Into
              <span> Digital Growth.</span>
            </h1>

            <p>
              Smarter advertising. Better strategies.
              Meaningful business growth.
              Let's build your digital success together.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="primary-btn">
                Start a Project <ArrowUpRight size={18} />
              </a>

              <a href="#services" className="secondary-btn">
                Explore Services
              </a>
            </div>

            <div className="hero-note">
              <CheckCircle2 size={17} />
              Strategy-driven digital marketing
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>

            <div className="dashboard-card">
              <div className="dashboard-top">
                <span>Campaign Overview</span>
                <BarChart3 />
              </div>

              <div className="chart-icon">
                <TrendingUp size={76} />
              </div>

              <div className="chart-bars">
                {[35, 55, 45, 75, 60, 90, 70, 100].map((h, i) => (
                  <span key={i} style={{ height: `${h}%` }}></span>
                ))}
              </div>

              <div className="dashboard-bottom">
                <div>
                  <small>Our focus</small>
                  <strong>Business Growth</strong>
                </div>
                <div className="growth-tag">
                  <TrendingUp size={15} /> Data Driven
                </div>
              </div>
            </div>

            <div className="floating-card">
              <Target size={22} />
              <div>
                <strong>Smart Strategy</strong>
                <small>Results focused</small>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}

        <section className="section" id="services">
          <div className="section-heading">
            <span className="eyebrow">WHAT WE DO</span>
            <h2>Everything You Need to <span>Grow Online.</span></h2>
            <p>
              Digital solutions designed to help businesses
              reach the right audience.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article className="service-card" key={service.title}>
                  <div className="service-icon">
                    <Icon size={27} />
                  </div>

                  <span className="service-number">
                    0{index + 1}
                  </span>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <a href="#contact" className="card-link">
                    Learn More <ArrowUpRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        {/* ABOUT */}

        <section className="about section" id="about">
          <div className="about-visual">
            <div className="about-circle">
              <BarChart3 size={100} />
            </div>
            <span className="about-label">
              THINK. STRATEGIZE. GROW.
            </span>
          </div>

          <div className="about-content">
            <span className="eyebrow">ABOUT RankUp</span>
            <h2>
              We Help Businesses
              <span> Grow Smarter.</span>
            </h2>

            <p>
              RankUp is a growing digital marketing initiative
              focused on helping businesses improve their
              online presence, advertising and customer acquisition.
            </p>

            <div className="about-points">
              {[
                "Business-focused strategies",
                "Transparent communication",
                "Performance tracking",
                "Continuous optimization"
              ].map(point => (
                <div key={point}>
                  <CheckCircle2 size={18} />
                  {point}
                </div>
              ))}
            </div>

            <a href="#contact" className="primary-btn">
              Work With Us <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* PROCESS */}

        <section className="section process-section" id="process">
          <div className="section-heading">
            <span className="eyebrow">OUR PROCESS</span>
            <h2>From Ideas to <span>Impact.</span></h2>
            <p>A simple and transparent process for every project.</p>
          </div>

          <div className="process-grid">
            {steps.map(([number, title, description]) => (
              <div className="process-card" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}

        <section className="section faq-section">
          <div className="section-heading">
            <span className="eyebrow">FAQ</span>
            <h2>Frequently Asked <span>Questions.</span></h2>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div className="faq-item" key={faq.q}>
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                >
                  {faq.q}
                  <ChevronDown
                    className={openFaq === index ? "rotated" : ""}
                  />
                </button>

                {openFaq === index && (
                  <p>{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}

        <section className="section contact-section" id="contact">
          <div className="contact-content">
            <span className="eyebrow">LET'S CONNECT</span>
            <h2>Have a Project in <span>Mind?</span></h2>
            <p>
              Tell us about your business.
              Let's discuss how digital marketing can help.
            </p>

            <div className="contact-detail">
              <Mail size={20} /> rankupmedia.com
            </div>
            <div className="contact-detail">
              <Phone size={20} /> +91 8294088573
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send an Enquiry</h3>

            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              required
            />

            <input
              type="text"
              placeholder="Company Name"
            />

            <select required defaultValue="">
              <option value="" disabled>Select a Service</option>
              <option>Google Ads</option>
              <option>Meta Ads</option>
              <option>Lead Generation</option>
              <option>SEO</option>
              <option>Affiliate Marketing</option>
              <option>Website Development</option>
            </select>

            <textarea
              placeholder="Tell us about your project..."
              rows="4"
              required
            />

            <button type="submit" className="primary-btn">
              Submit Enquiry <ArrowUpRight size={18} />
            </button>

            <small>
              Demo form: backend/email integration is not connected yet.
            </small>
          </form>
        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">
        <a href="#home" className="logo">
          RANK<span>UP.</span>
        </a>

        <p>
          Building smarter digital growth through
          performance-driven marketing.
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} RankUp. All rights reserved.
        </div>
      </footer>
    </>
  );
}

export default App;
