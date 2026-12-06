import Image from "next/image";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

const selectedWorks = [
  {
    id: "gravion",
    title: "No-Code Rule Builder for Risk & Fraud Teams",
    description:
      "My design approach to cut reduce the complexity of fraud rule creation.",
    category: "Category: UI, UX",
    imageSrc: "/assets/images/home-cards/home-card-gravion.png",
    imageAlt: "No-Code Rule Builder for Risk & Fraud Teams preview",
    href: "/showcase/gravion",
  },
  {
    id: "otoraja",
    title: "Making Enterprise Solution Work for MSME",
    description:
      "Designing intuitiveness through research, driving referrals from 0% to 3%.",
    category: "Category: UI, UX, Research, Product Management",
    imageSrc: "/assets/images/home-cards/home-card-otoraja.png",
    imageAlt: "Making Enterprise Solution Work for MSME preview",
    href: "/showcase/otoraja",
  },
  {
    id: "credit-cards",
    title: "Role-Based Approval Workflow for Credit Cards",
    description:
      "Prototyping a multi-role approval workflow to pitch for credit card business.",
    category: "Category: UI, UX",
    imageSrc: "/assets/images/home-cards/home-card-ccc.png",
    imageAlt: "Role-Based Approval Workflow for Credit Cards preview",
    href: "/showcase/credit-cards",
  },
  {
    id: "lender-portal",
    title: "Rebuilding a Lender Portal Through a Design System",
    description:
      "Leading the revamp and delivery of a P2P lending design system.",
    category: "Category: UI, Product Management",
    imageSrc: "/assets/images/home-cards/home-card-nikel.png",
    imageAlt: "Rebuilding a Lender Portal Through a Design System preview",
    href: "/showcase/lender-portal",
  },
];

const skills = [
  "UI/UX Design",
  "UX Writing",
  "Design System",
  "Prototyping",
  "UX Research",
  "User Interview",
  "Usability Testing",
  "Design Thinking",
  "Information Architecture",
  "HTML",
  "CSS",
  "SQL",
  "Logo & Brand Identity",
  "Product Management",
  "Project Management",
];

export default function Home() {
  return (
    <div id="top" className={styles.main}>
      <Navbar />

      <main className={styles.contentWrapper}>
        {/* Hero Section */}
        <section className={styles.heroSection} aria-labelledby="hero-title">
          <h1 id="hero-title" className={styles.heroTitle}>
            I Create Design That Moves Products Forward
          </h1>
          <p className={styles.heroBio}>
            I’ve lead design projects as Product/UX Designer while stepping in as a PM. I prioritize on what really matters to move the needle, while creating experiences that people enjoy using again and again.
          </p>

          <div className={styles.heroAction}>
            <a href="#selected-works" className={styles.scrollMoreBtn}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className={styles.scrollMoreIcon}
              >
                <path
                  d="M6 9L12 15L18 9"
                  stroke="#8F9299"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Scroll for More</span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className={styles.scrollMoreIcon}
              >
                <path
                  d="M6 9L12 15L18 9"
                  stroke="#8F9299"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          {/* Mobile-only quick links under hero */}
          <div className={styles.mobileHeroLinks}>
            <a
              href="https://drive.google.com/file/d/1mOGXTQB39a7khsPETLnnNkf3TtilSRm7/view?usp=drive_link"
              className={styles.mobileLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Resume <span>&rarr;</span>
            </a>
            <span className={styles.linkDivider}>|</span>
            <a
              href="https://www.linkedin.com/in/ariagorba"
              className={styles.mobileLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Linkedin <span>&rarr;</span>
            </a>
          </div>
        </section>

        {/* Selected Works Section */}
        <section
          id="selected-works"
          className={styles.worksSection}
          aria-labelledby="works-title"
        >
          <h2 id="works-title" className={styles.sectionTitle}>
            Selected Works
          </h2>
          <div className={styles.projectGrid}>
            {selectedWorks.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                category={project.category}
                imageSrc={project.imageSrc}
                imageAlt={project.imageAlt}
                href={project.href}
              />
            ))}
          </div>
        </section>

        {/* About & Skills Section */}
        <section className={styles.aboutSection} aria-labelledby="about-title">
          <div className={styles.separator}>
            <hr className={styles.separatorLine} />
          </div>

          <h2 id="about-title" className={styles.aboutHeading}>
            About
          </h2>

          <div className={styles.aboutGrid}>
            <div className={styles.aboutTextCol}>
              <div className={styles.aboutBlock}>
                <h3 className={styles.aboutSubheading}>What I do</h3>
                <ul className={styles.aboutList}>
                  <li>
                    I do UI &amp; UX design, create and maintain design systems,
                    and brand / logo design, to name a few
                  </li>
                  <li>
                    I combine modern design tools with past working experiences
                    to design solutions that are based on data and personal
                    judgement.
                  </li>
                  <li>
                    Now with the availability of AI tools, I’m transitioning from
                    designing only in Figma into building in codes in hope to
                    reduce development frictions.
                  </li>
                </ul>
              </div>

              <div className={styles.aboutBlock}>
                <h3 className={styles.aboutSubheading}>
                  What’s it like working with me
                </h3>
                <ul className={styles.aboutList}>
                  <li>
                    I value smooth collaboration greatly, so I prioritize clarity
                    over pure speed, though both are important. This mindset was
                    influenced by Yamaha Motor Corp. Japan, one of the companies
                    behind Otoraja where I had my most impactful work to date.
                  </li>
                  <li>
                    Past managers and colleagues had suggested me to be a
                    Product Manager. When I asked, they said it’s because I
                    think like one.
                  </li>
                </ul>
              </div>

              <div className={styles.aboutBlock}>
                <h3 className={styles.aboutSubheading}>
                  Background and accolades
                </h3>
                <ul className={styles.aboutList}>
                  <li>
                    Product / UX Designer with 9+ y.o.e. designing UI and UX for
                    web and mobile based products, both B2B and B2C, and complex
                    and regulated systems (e.g., ERP, Fintech).
                  </li>
                  <li>
                    Won 2 bronze awards and a short list In my past career as
                    Art Director at advertising agencies (12 y.o.e.).
                  </li>
                </ul>
              </div>

              <div className={styles.aboutBlock}>
                <h3 className={styles.aboutSubheading}>Other</h3>
                <ul className={styles.aboutList}>
                  <li>
                    <strong>Languages:</strong> Indonesian and English
                  </li>
                  <li>
                    <strong>Current tools:</strong> Figma, Antigravity / Claude
                    (or any popular AI agent), Github, Storybook, Affinity
                    Designer, Adobe Illustrator, Adobe Photoshop, Canva, and
                    more.
                  </li>
                </ul>
              </div>
            </div>

            <div className={styles.aboutImageWrap}>
              <Image
                src="/assets/images/about-aria.png"
                alt="Aria Gorba"
                width={360}
                height={320}
                className={styles.aboutImage}
              />
            </div>
          </div>

          <div className={styles.separator}>
            <hr className={styles.separatorLine} />
          </div>

          <h2 id="skills-title" className={styles.aboutHeading}>
            Skills
          </h2>

          <ul className={styles.skillsList} aria-label="Skills">
            {skills.map((skill) => (
              <li key={skill} className={styles.skillTag}>
                {skill}
              </li>
            ))}
          </ul>

          <div className={styles.separator}>
            <hr className={styles.separatorLine} />
          </div>

          <div className={styles.heroAction}>
            <a href="#top" className={styles.scrollMoreBtn}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className={styles.scrollMoreIcon}
              >
                <path
                  d="M12 15V2M9 5L12 2L15 5M12 22C11.4696 22 10.9609 21.7893 10.5858 21.4142C10.2107 21.0391 10 20.5304 10 20C10 19.4696 10.2107 18.9609 10.5858 18.5858C10.9609 18.2107 11.4696 18 12 18C12.5304 18 13.0391 18.2107 13.4142 18.5858C13.7893 18.9609 14 19.4696 14 20C14 20.5304 13.7893 21.0391 13.4142 21.4142C13.0391 21.7893 12.5304 22 12 22Z"
                  stroke="#8F9299"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Back to Top</span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className={styles.scrollMoreIcon}
              >
                <path
                  d="M12 15V2M9 5L12 2L15 5M12 22C11.4696 22 10.9609 21.7893 10.5858 21.4142C10.2107 21.0391 10 20.5304 10 20C10 19.4696 10.2107 18.9609 10.5858 18.5858C10.9609 18.2107 11.4696 18 12 18C12.5304 18 13.0391 18.2107 13.4142 18.5858C13.7893 18.9609 14 19.4696 14 20C14 20.5304 13.7893 21.0391 13.4142 21.4142C13.0391 21.7893 12.5304 22 12 22Z"
                  stroke="#8F9299"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
