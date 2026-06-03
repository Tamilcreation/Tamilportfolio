import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          <div className="work-box" key={0}>
            <div className="work-info">
              <div className="work-title">
                <h3>01</h3>
                <div>
                  <h4>Multivendor eCommerce App</h4>
                  <p>Flutter · Mobile · Production</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>Flutter, Dart, Firebase, Google Auth, Google Maps, FCM, UPI Intent, REST APIs, Play Store, App Store</p>
            </div>
            <WorkImage image="/images/placeholder.webp" alt="Multivendor eCommerce App" />
          </div>

          <div className="work-box" key={1}>
            <div className="work-info">
              <div className="work-title">
                <h3>02</h3>
                <div>
                  <h4>King Furniture Store</h4>
                  <p>Next.js · Full-Stack · Web</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>Next.js 14, TypeScript, PostgreSQL, Prisma, Stripe, Cloudinary, NextAuth, Tailwind CSS, Framer Motion, Recharts</p>
            </div>
            <WorkImage image="/images/placeholder.webp" alt="King Furniture Store" />
          </div>

          <div className="work-box" key={2}>
            <div className="work-info">
              <div className="work-title">
                <h3>03</h3>
                <div>
                  <h4>WordPress Business Websites</h4>
                  <p>WordPress · PHP · Web</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>WordPress, PHP, MySQL, cPanel, Custom Themes, Plugin Customization, SSL Configuration, DNS Management, Hosting</p>
            </div>
            <WorkImage image="/images/placeholder.webp" alt="WordPress Business Websites" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
