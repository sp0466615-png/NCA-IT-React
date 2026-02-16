import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Counter'
import Nca1 from '../src/2nd page/Nca1'
import About from '../src/3rd page/About'
import Digital from '../src/3rd page/Digital'
import Vision from '../src/3rd page/Vision'

function App() {
  return (
    <>

      <section id="sec">
        <div className="container">
          <a href="">iconic Corenthum Tower, floor no -7, Office no- 705 A,</a>
          <br />
          <a href="">Electronic City Metro Station, Noida sector 62</a>
        </div>
        <div className="open">
          <p>:Opening Hours: 9AM to 6PM (Sunday Close)</p>
        </div>

        <div className="form">
          <a href="" id="hove" >Registration From</a>
          <a href="">call 08287584509</a>
          <a href="">Justdial</a>
          <a href="">In</a>
        </div>

        <a href="">
          <div>
            <i className="fa-brands fa-instagram"></i>
          </div>
        </a>
        <a href="">
          <div>
            <i className="fa-brands fa-facebook-f"></i>
          </div>
        </a>
      </section>
      <section id="sect">
        <div className="header">
          <h1>NCA IT SOLUTION</h1>
          <h3>AI-Based web & App Development</h3>
        </div>

        <div className="an">
          <a href="">Home</a>
          <a href="">About</a>
          <a href="">Courses</a>
          <a href="">Content</a>
          <a href="">Certificate</a>
        </div>

        <select id="val">
          <option value="">Service</option>
          <option value="">Software development</option>
          <option value="">It training</option>
          <option value="">Intership</option>
          <option value="">Digital Marketing</option>
          <option value="">SEO</option>
        </select>
      </section>

      <div className="img">
        <img src="nca.png" height="710px" width="100%" />
        <div className="data">
          <h1>Cyber Security And Ethical <br /> Hacking</h1>
          <h3>Protest System, networks, and programs from digital attacks. Learn<br />ethical hacking , threat detection, and
            data privacy fundamentls.</h3>

          <div className="btn">
            <button id="btn-1">Learn More</button>
            <button id="btn-2">Learn More</button>
          </div>
        </div>
      </div>
      <div className="contain">
        <div className="container1">
          <h4 id="h">WHY CHOOSE US</h4>
          <h1 id="e">Excellence in Every Aspect</h1>
          <h3 id="d">Discover what makes us the premier choice for career <br />
            <spam id="t">transformation</spam>
          </h3>
        </div>

        <div className="ai">
          <h2>AI Based Training</h2>
          <p>Gain cutting-edge skills with Ai-<br />driven learning modules, hands-on<br /> projects, and smart tools that<br />
            adapt to your pace for maximum<br /> growth.</p>
        </div>

        <div className="software">
          <h2>Expert Software<br />Developers </h2>
          <p>Work with a skilled team of<br />professiolals delivering robust,<br />reliable, and scalable software<br />solutions
            tailored to your business<br />needs.</p>
        </div>

        <div className="career">
          <h2>Career <br />Opportunities</h2>
          <p>Get access to exclusive job drives,<br />internships & startup collaborations<br />that launch your dream career.
          </p>
        </div>
      </div>

      <div className="img2">
        <img src="human.png" width="610px" />
      </div>
      <div className="sagar">
        <div className="fun">
          <a href="">ABOUT US</a>
        </div>
        <div className="heading">
          <h1>transform Your<br /> Business with NCA IT<br /> NOIDA's Software<br /> Solutions</h1>
        </div>
        <div className="p">
          <p>NCA IT NOIDA delivers robust, scalable, and secure software development services for businesses of all sizes. Whether you
            need
            a custom website, mobile app, or enterprise platform, our experienced development team turns your ideas into
            reality.

            From consultation to deployment, we focus on innovation, performance, and long-term support, helping your
            business
            stay competitive in today’s digital world.</p>
        </div>
        <div className="btn2">
          <button id="btn-11">Visit Website for Development</button>
        </div>
        <div className="hh">
          <h4>Custom Web & App Development</h4>
          <br />
          <h4>Scalable Enterprise Solutions</h4>
          <br />
          <h4>Secure & Reliable Technology</h4>
          <br />
          <h4>Dedicated Support & Maintenance</h4>
        </div>

        <div className="btn3">
          <button id="btn-3">Read More</button>
          <button id="btn-4">+91  8287584509</button>
        </div>
      </div>
      <div className="master">
        <div className="new">
          <h3>POPULAR COURSES</h3>
          <h1>Master Coding with Our Industry-Aligned Courses</h1>
          <p>Upskill for the digital age with hands-on training designed by professionals.<br /> Learn faster, code smarter, and get job-ready with trending technologies.</p>
        </div>
        <div className="aboutus">
          <div className="about">
            <img src="stack.png" width="360px" height="203px" />
            <h2>Full Stack Development</h2>
            <p>Master modern web development with React,<br /> Node.js, and MongoDB. Build real-world<br /> applications from scratch.</p>
            <div className="btn4">
              <button id="btn-5">4-6 Months</button>
              <button id="btn-6">Learn More</button>
            </div>
          </div>

          <div className="monkey">
            <img src="ai.png" width="360px" />
            <h2>Data Science & AI</h2>
            <p>Learn Python, Machine Learning, and AI<br /> fundamentals. Work with real datasets and build<br /> intelligent systems</p>
            <div className="btn5">
              <button id="btn-7">3 Months</button>
              <button id="btn-8">Learn More</button>
            </div>
          </div>

          <div className="us">
            <img src="mobile.png" width="360px" height="210px" />
            <h2>Mobile App Development</h2>
            <p>Build cross-platform apps with React Native and<br /> Flutter. Create stunning mobile experiences.</p>
            <div className="btn6">
              <button id="btn-9">4-6 Months</button>
              <button id="btn-10">Learn More</button>
            </div>
          </div>
        </div>
      </div>
      <div className="all">
        <div className="it">
          <h3>Why Choose Our IT Training?</h3>
          <h1>Premier IT Training<br /> Tailored for You</h1>
          <br />
          <p>Step into the future with our immersive IT programs designed to elevate your<br /> tech career. From hands-on learning to expert mentorship, we offer everything<br /> you need to thrive in the fast-paced IT world.</p>
        </div>
        <div className="dis">
          <div className="expert">
            <h3>Expert-Led<br /> Instruction</h3>
            <p>Get mentored by seasoned<br /> professionals with real-world<br /> experience in top IT firms.</p>
          </div>
          <div className="comp">
            <h3>Comprehensive<br /> Curriculum</h3>
            <p>From basics to advanced, our in-<br />depth modules keep you ahead<br /> of the curve in tech trends.</p>
          </div>
        </div>

        <div className="dish">
          <div className="hand">
            <h3>Hands-On<br /> Experience</h3>
            <p>Build live projects, simulate real<br /> job tasks, and boost your<br /> confidence through practice.</p>
          </div>
          <div className="flex">
            <h3>Flexible Learning<br /> Options</h3>
            <p>Whether online, offline,hybrid<br /> — choose what suits you and<br /> study at your pace.</p>
          </div>
        </div>

        <div className="img5">
          <img src="human.png" width="500px" height="400px" />
        </div>
      </div>
      <div className="addres">
        <div className="address">
          <h2>Get in Touch</h2>
          <h1>NCA IT Solution</h1>
          <p>Iconic corenthum Tower,<br /> Floor-7, office no-705A,<br />Electronic City metro station,<br />Noida sector 62</p>
          <a href=""> +91 8287584509</a>
          <p>ncaitsolutionnoida@gmail.com</p>
        </div>
        <div className="img10">
          <img src="ai.png" height="300px" width="300px" />
        </div>
        <div className="link">
          <h1>Popular Links</h1>
          <a href="">About Us</a>
          <a href="">Course</a>
          <a href="">Our Services</a>
          <a href="">Content Us</a>
          <a href="">Certificate</a>
          <a href="">Support</a>
          <a href="">Terms & Condition</a>
        </div>

        <div className="topic">
          <h1>Newsletter</h1>
          <input type="text" placeholder='Your email addres' id="inp" />
          <button id="pas">Sign Up</button>
          <h2>Follow us</h2>
          <div className="aaa">
            <a href="" >G</a>
            <a href="" >f</a>
            <a href="" >in</a>
          </div>
        </div>
      </div>
      <Nca1 />
      <About />
      <Digital />
      <Vision />
    </>
  )
}

export default App;
