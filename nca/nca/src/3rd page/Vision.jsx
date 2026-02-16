import './Vision.css'
import { useState } from "react";

/* 👇 services ARRAY COMPONENT KE UPAR */
const services = [
    {
        icon: "</>",
        title: "Custom Software Development",
        desc: "Tailored software solutions built to meet your unique business requirements and drive exponential growth.",
        points: [
            "Enterprise Applications",
            "System Integration",
            "API Development",
            "Legacy Modernization",
        ],
    },
    {
        icon: "📱",
        title: "Mobile App Development",
        desc: "Native and cross-platform mobile applications with exceptional UX that users love and businesses trust.",
        points: [
            "iOS Development",
            "Android Development",
            "React Native",
            "Flutter",
        ],
    },
    {
        icon: "🌐",
        title: "Web Development",
        desc: "Modern, responsive websites and web applications using cutting-edge technologies and best practices.",
        points: [
            "React / Next.js",
            "Node.js / Express",
            "E-commerce",
            "Progressive Web Apps",
        ],
    },
    {
        icon: "☁️",
        title: "Cloud & DevOps",
        desc: "Scalable cloud infrastructure and DevOps solutions for reliable, secure, and efficient operations.",
        points: [
            "AWS / Azure / GCP",
            "CI/CD Pipelines",
            "Microservices",
            "Container Orchestration",
        ],
    },
];
//******************************************************************8 */
const products = [
    {
        img: "/resturent.png",
        title: "Restaurant Website",
        desc: "A simple, responsive website for startups and small businesses.",
        btnColor: "blue",
    },
    {
        img: "/comm.png",
        title: "E-Commerce Store",
        desc: "A full-featured online store with payment gateway integration.",
        btnColor: "pink",
    },
    {
        img: "/custom.png",
        title: "custom Web App",
        desc: "Tailored solutions for businesses needing advanced functionality.",
        btnColor: "green",
    },
];

const projectTypes = [
    { name: "Landing Page", price: 3999 },
    { name: "Business Website", price: 6999 },
    { name: "E-commerce Store", price: 11999 },
    { name: "Web Application", price: 15999 },
    { name: "Mobile App", price: 19999 },
    { name: "Custom Software", price: 24999 },
];

const features = [
    { name: "Content Management System", price: 1999 },
    { name: "User Authentication", price: 1499 },
    { name: "Payment Gateway", price: 2499 },
    { name: "Analytics Dashboard", price: 1799 },
    { name: "API Integration", price: 1299 },
];

const integrations = [
    { name: "CRM Integration", price: 1499 },
    { name: "ERP System", price: 2999 },
    { name: "Social Media APIs", price: 999 },
    { name: "Email Marketing", price: 1199 },
    { name: "Cloud Storage", price: 1499 },
];

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "CTO, TechCorp",
        text:
            "Caktus Web Solution transformed our business with their innovative approach. The quality of work exceeded our expectations.",
    },
    {
        name: "Michael Chen",
        role: "Founder, StartupX",
        text:
            "Professional, reliable, and incredibly talented team. They delivered our project on time and within budget.",
    },
    {
        name: "Emily Rodriguez",
        role: "Product Manager, InnovateLab",
        text:
            "Outstanding technical expertise and communication. They truly understood our vision and brought it to life perfectly.",
    },
];

function Vision() {
    const [basePrice, setBasePrice] = useState(0);
    const [extras, setExtras] = useState(0);

    const toggleExtra = (price, checked) => {
        setExtras((prev) => (checked ? prev + price : prev - price));
    };

    const total = basePrice + extras;
    return (
        <>
            {/* HEADER */}
            <div className="your">
                <div className="vision">
                    <h1>caktus Web solution</h1>
                    <div className="ancher">
                        <a href="#">Home</a>
                        <a href="#">Service</a>
                        <a href="#">About</a>
                        <a href="#">Catalog</a>
                        <a href="#">Calculator</a>
                        <a href="#">Contact</a>
                    </div>
                </div>
            </div>

            {/* HERO */}
            <div className="bod">
                <div className="soft">
                    <h2>PREMIUM SOFTWARE SOLUTIONS</h2>
                    <h1>
                        <span>Transform</span><br /> Your Vision
                    </h1>
                    <p>
                        We craft exceptional digital experiences that drive innovation,
                        accelerate growth, and transform businesses into industry leaders.
                    </p>
                    <button className="bt-1">Start your Project</button>
                    <button className="bt-2">Contact Us</button>
                </div>

                {/* STATS */}
                <div className="stats-wrapper">
                    <div className="stats-cards">
                        <div className="stat-card">
                            <span className="icon">{"</>"}</span>
                            <h2>118+</h2>
                            <p>Projects Completed</p>
                        </div>

                        <div className="stat-card">
                            <span className="icon">👥</span>
                            <h2>39+</h2>
                            <p>Happy Clients</p>
                        </div>

                        <div className="stat-card">
                            <span className="icon">🎖️</span>
                            <h2>4+</h2>
                            <p>Years Experience</p>
                        </div>

                        <div className="stat-card">
                            <span className="icon">⏱️</span>
                            <h2>19/7</h2>
                            <p>Support Hours</p>
                        </div>
                    </div>

                    {/* SERVICES TITLE */}
                    <div className="services-content">
                        <span className="badge">OUR EXPERTISE</span>
                        <h1>Premium Services</h1>
                        <p>
                            We deliver cutting-edge solutions that propel your business forward
                            with innovation, precision, and unmatched quality.
                        </p>
                    </div>

                    {/* SERVICES GRID */}
                    <div className="services-grid">
                        {services.map((item, i) => (
                            <div className="service-card" key={i}>
                                <div className="service-icon">{item.icon}</div>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                                <ul>
                                    {item.points.map((p, idx) => (
                                        <li key={idx}>✓ {p}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
                <section className="about-section">
                    <div className="about-container">

                        {/* LEFT IMAGE */}
                        <div className="about-image-box">
                            <img
                                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d" height={'500px'} width={"600px"}
                                alt="Team Work"
                            />
                            <span className="floating-icon code">{'</>'}</span>
                            <span className="floating-icon bulb">💡</span>
                        </div>

                        {/* RIGHT CONTENT */}
                        <div className="about-content">
                            <span className="about-badge">ABOUT CAKTUS WEB SOLUTION</span>

                            <h1>
                                Pioneering <span>Digital</span><br /> Excellence
                            </h1>

                            <p>
                                Since 2019, <b>Caktus Web Solution</b> has been at the forefront of
                                digital transformation, crafting innovative software solutions that
                                empower businesses to thrive in the modern digital landscape.
                            </p>

                            <p>
                                Our passionate team of developers, designers, and strategists
                                delivers solutions that don’t just meet expectations — they exceed
                                them.
                            </p>

                            {/* FEATURES */}
                            <div className="features-grid">
                                <div className="feature-card">
                                    <span className="f-icon">🎯</span>
                                    <h4>Mission Driven</h4>
                                    <p>Empowering businesses through impactful technology.</p>
                                </div>

                                <div className="feature-card">
                                    <span className="f-icon">💡</span>
                                    <h4>Innovation First</h4>
                                    <p>Creative solutions using cutting-edge technologies.</p>
                                </div>

                                <div className="feature-card">
                                    <span className="f-icon">❤️</span>
                                    <h4>Client Focused</h4>
                                    <p>Building long-term partnerships with trust.</p>
                                </div>

                                <div className="feature-card">
                                    <span className="f-icon">🏆</span>
                                    <h4>Excellence Guaranteed</h4>
                                    <p>Premium quality that exceeds expectations.</p>
                                </div>
                            </div>

                            <button className="about-btn">
                                Let’s Build Something Amazing →
                            </button>
                        </div>

                    </div>
                </section>
                <section className="products-section">
                    <div className="products-header">
                        <span className="badge">OUR CATALOG</span>
                        <h1>
                            Explore <span>Our</span> Products
                        </h1>
                    </div>

                    <div className="products-grid">
                        {products.map((product, idx) => (
                            <div className="product-card" key={idx}>
                                <div className="product-img-box">
                                    <img src={product.img} alt={product.title} />
                                    <span className={`arrow-icon ${product.btnColor}`}>→</span>
                                </div>

                                <h3>{product.title}</h3>
                                <p>{product.desc}</p>

                                <button className={`visit-btn ${product.btnColor}`}>Visit Site →</button>
                            </div>
                        ))}
                    </div>
                </section>
                <section className="calculator">
                    <h1>Project Cost Calculator</h1>
                    <p className="subtitle">
                        Get an instant estimate for your web project
                    </p>

                    <div className="calculator-grid">
                        {/* LEFT SIDE */}
                        <div className="left">

                            <div className="box">
                                <h3>1. Project Type</h3>
                                <div className="options-grid">
                                    {projectTypes.map((item, i) => (
                                        <label key={i} className="option">
                                            <input
                                                type="checkbox"
                                                name="project"
                                                defaultChecked={item.price === 6999}
                                                onChange={() => setBasePrice(item.price)}
                                            />
                                            <span>{item.name}</span>
                                            <b>₹{item.price}</b>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="box">
                                <h3>2. Features</h3>
                                {features.map((f, i) => (
                                    <label key={i} className="check-option">
                                        <input
                                            type="checkbox"
                                            onChange={(e) =>
                                                toggleExtra(f.price, e.target.checked)
                                            }
                                        />
                                        <span>{f.name}</span>
                                        <b>+₹{f.price}</b>
                                    </label>
                                ))}
                            </div>

                            <div className="box">
                                <h3>3. Integrations</h3>
                                {integrations.map((i, idx) => (
                                    <label key={idx} className="check-option">
                                        <input
                                            type="checkbox"
                                            onChange={(e) =>
                                                toggleExtra(i.price, e.target.checked)
                                            }
                                        />
                                        <span>{i.name}</span>
                                        <b>+₹{i.price}</b>
                                    </label>
                                ))}
                            </div>

                        </div>

                        {/* RIGHT SIDE */}
                        <div className="estimate">
                            <h3>Project Estimate</h3>
                            <h2>₹{total.toLocaleString()}</h2>

                            <div className="summary">
                                <p>
                                    <span>Base Project</span>
                                    <span>₹{basePrice}</span>
                                </p>
                                <p>
                                    <span>Extras</span>
                                    <span>₹{extras}</span>
                                </p>
                            </div>

                            <button className="primary-btn">Download Detailed Quote</button>
                            <button className="secondary-btn">Start New Estimate</button>
                        </div>
                    </div>
                </section>
                <section className="journey">

                    {/* TESTIMONIALS */}
                    <div className="testimonials">
                        <span className="tag">CLIENT SUCCESS</span>
                        <h1>What Clients Say</h1>

                        <div className="testimonial-grid">
                            {testimonials.map((t, i) => (
                                <div className="testimonial-card" key={i}>
                                    <div className="stars">★★★★★</div>
                                    <p className="review">“{t.text}”</p>
                                    <div className="author">
                                        <strong>{t.name}</strong>
                                        <span>{t.role}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* CONTACT */}
                    <div className="contact">
                        <span className="tag orange">LET'S CONNECT</span>
                        <h1>Start Your Journey</h1>
                        <p className="subtitle">
                            Ready to transform your ideas into reality? Let’s discuss how we can
                            elevate your business.
                        </p>

                        <div className="contact-grid">
                            <div className="contact-info">
                                <div className="info-item">
                                    <span>📧</span>
                                    <div>
                                        <b>Email Us</b>
                                        <p>caktuswebsolution@gmail.com</p>
                                    </div>
                                </div>

                                <div className="info-item">
                                    <span>📞</span>
                                    <div>
                                        <b>Call Us</b>
                                        <p>+91 7883813024</p>
                                    </div>
                                </div>

                                <div className="info-item">
                                    <span>📍</span>
                                    <div>
                                        <b>Visit Us</b>
                                        <p>705 A, Iconic Centrum Tower</p>
                                    </div>
                                </div>
                            </div>

                            <form className="contact-form">
                                <input type="text" placeholder="Your Name" />
                                <input type="email" placeholder="Your Email" />
                                <input type="text" placeholder="Subject" />
                                <textarea placeholder="Tell us about your project..." />
                                <button>Send Message →</button>
                            </form>
                        </div>
                    </div>

                    {/* FOOTER */}
                    <footer className="footer">
                        <h2>Caktus Web Solution</h2>
                        <p>
                            Transforming businesses through innovative technology solutions since
                            2019. Your success is our mission.
                        </p>

                        <div className="socials">
                            <span>L</span>
                            <span>T</span>
                            <span>G</span>
                            <span>D</span>
                        </div>

                        <small>
                            © Caktus Web Solution. All rights reserved. | Crafted with ❤️ for
                            innovation
                        </small>
                    </footer>
                </section>

            </div>
        </>
    );
}

export default Vision;
