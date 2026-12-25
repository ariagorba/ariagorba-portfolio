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
  "Design Thinking",
  "Information Architecture",
  "UI/UX Design",
  "Design System",
  "Prototyping",
  "UX Writing",
  "UX Research",
  "User Interview",
  "Usability Testing",
  "HTML",
  "CSS",
  "SQL",
  "Brand Identity",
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
            Product Designer for fintech with B2C &amp; B2B products.
          </h1>
          <p className={styles.heroBio}>
            I design data-heavy and regulatory-compliance flows, making daunting steps feel lighter and time-consuming processes objectively faster.
          </p>

          <div className={styles.heroAction}>
            <a
              href="mailto:aria.hamdani@gmail.com"
              className={styles.heroPrimaryBtn}
            >
              Get in touch
            </a>

            <a href="#selected-works" className={styles.heroSecondaryAction}>
              <span>or scroll for more</span>
              <span className={styles.heroSecondaryIconWrap} aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M19 13.5L15.5 17L12 13.5"
                    stroke="#444955"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M15.5 17V11C15.5 9.93913 15.0786 8.92172 14.3284 8.17157C13.5783 7.42143 12.5609 7 11.5 7H4.5"
                    stroke="#444955"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </div>

          {/* Mobile-only quick links under hero */}
          <div className={styles.mobileHeroLinks}>
            <a
              href="https://drive.google.com/file/d/10bj6u-NLHLP3hMAq1hjMBmUrHdskXyrz/view?usp=drive_link"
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
          <div className={styles.aboutHeadingWrap}>
            <h2 id="about-title" className={styles.aboutHeading}>
              About
            </h2>
          </div>

          <div className={styles.aboutGrid}>
            <div className={styles.aboutImageWrap}>
              <Image
                src="/assets/images/about-aria.png"
                alt="Aria Gorba"
                width={300}
                height={200}
                className={styles.aboutImage}
              />
            </div>

            <div className={styles.aboutTextCol}>
              <div className={styles.aboutBlock}>
                <h3 className={styles.aboutSubheading}>What I do</h3>
                <ul className={styles.aboutList}>
                  <li>
                    I mainly do UI/UX design, design systems, and brand
                    identity.
                  </li>
                  <li>
                    I can step in to Product Manager role when needed. I’ve done
                    it on multiple occasions.
                  </li>
                </ul>
              </div>

              <div className={styles.aboutBlock}>
                <h3 className={styles.aboutSubheading}>
                  Background and accolades
                </h3>
                <ul className={styles.aboutList}>
                  <li>UI/UX Designer with since 2017 at various startups.</li>
                  <li>
                    Art Director since 2005 at traditional ad agencies and
                    digital agencies.
                  </li>
                  <li>
                    Won 2 bronze awards for an interactive billboard project and
                    a short list for a digital campaign.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className={styles.aboutBlock}>
            <h3 className={styles.aboutSubheading}>
              What’s it like working with me
            </h3>
            <ul className={styles.aboutList}>
              <li>
                I value smooth collaboration and clear communication. I believe
                everyone on the team should understand what we&apos;re working
                towards and why. This mindset was influenced by Yamaha Motor
                Corp. Japan, one of the companies behind Otoraja, where I did
                some of my most impactful work.
              </li>
              <li>
                I put understanding users first, then connect it to the business
                goals. I take technical possibilities into account when I
                design, which is why past managers and colleagues often saw me
                as someone who thinks like a Product Manager.
              </li>
            </ul>
          </div>

          <div className={styles.aboutBlock}>
            <h3 className={styles.aboutSubheading}>Other</h3>
            <ul className={styles.aboutList}>
              <li>
                <strong>Language</strong>: Indonesian (native), English
              </li>
              <li>
                <strong>Current tools:</strong> Figma, Antigravity / Claude (or
                any popular AI agent), Github, Storybook, Affinity Designer,
                Adobe Illustrator, Adobe Photoshop, Canva, and more.
              </li>
            </ul>
          </div>

          <div className={styles.aboutBlock}>
            <h3 id="skills-title" className={styles.aboutSubheading}>
              Skills
            </h3>
            <ul className={styles.skillsList} aria-label="Skills">
              {skills.map((skill) => (
                <li key={skill} className={styles.skillTag}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.separator}>
            <hr className={styles.separatorLine} />
          </div>

          <div className={styles.backToTopAction}>
            <a href="#top" className={styles.backToTopBtn}>
              <span>Back to top</span>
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
                  d="M19 10.5L15.5 7L12 10.5"
                  stroke="#444955"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15.5 7V13C15.5 14.0609 15.0786 15.0783 14.3284 15.8284C13.5783 16.5786 12.5609 17 11.5 17H4.5"
                  stroke="#444955"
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
