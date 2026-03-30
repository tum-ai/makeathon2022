import styles from "../../styles/03_sections/Partners.module.css";
import ChapterBar from "../02_molecules/chapterBar";
import Headline1 from "../01_atoms/fonts_headline1";
import Paragraph1 from "../01_atoms/fonts_paragraph1";
import Image from "next/image";
import Link from "next/link";

const data = {
  chapter_title: "Partners",
  chapter_number: "02",
  title: "Meet our partners for the TUM.ai ",
  title_highlighted: "Makeathon 2026!",
  paragraph:
    'A strong hackathon weekend needs more than just motivated teams ... it requires real industry use cases. That\'s why we are thrilled to introduce the partners supporting this year\'s mission: "AI for everyone."',
  partners: [
    {
      name: "osapiens",
      description:
        "Smart tech solutions for sustainable and transparent supply chains.",
      logo: "/assets/osapiens.png",
      link: "https://www.osapiens.com/",
    },
    {
      name: "Reply",
      description:
        "Experts in digital transformation and forward-thinking technologies.",
      logo: "/assets/reply.png",
      link: "https://www.reply.com/",
    },
    {
      name: "Spherecast",
      badge: "YC S24",
      description:
        "AI-driven Supply Chain Management for CPG. Empowering brands with intelligent end-to-end visibility and control.",
      logo: "/assets/spherecast.svg",
      link: "https://www.spherecast.io/",
    },
    {
      name: "HappyRobot",
      description:
        "Innovative voice AI redefining automation in logistics.",
      logo: "/assets/happy-robot.webp",
      link: "https://www.happyrobot.ai/",
    },
  ],
};

export default function Partners() {
  return (
    <div className={styles.PartnersItem}>
      <div className={styles.Grid}>
        <div className={styles.LeftContainer}>
          <ChapterBar
            number={data.chapter_number}
            content={data.chapter_title}
            isDarkBackground={false}
          />
        </div>
        <div className={styles.MiddleContainer}>
          <Headline1
            isH1={false}
            normalContent={data.title}
            highlightedContent={data.title_highlighted}
            isDarkBackground={false}
          />
          <div className={styles.Paragraph}>
            <Paragraph1
              normalContent={data.paragraph}
              isDarkBackground={false}
            />
          </div>
        </div>
      </div>

      <div className={styles.CardsGrid}>
        {data.partners.map((partner, index) => (
          <Link href={partner.link} passHref key={index}>
            <a className={styles.Card} target="_blank" rel="noopener noreferrer">
              <div className={styles.LogoWrapper}>
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  layout="fill"
                  objectFit="contain"
                />
              </div>
              <div className={styles.CardContent}>
                <div className={styles.NameRow}>
                  <span className={styles.PartnerName}>{partner.name}</span>
                  {partner.badge && (
                    <span className={styles.Badge}>{partner.badge}</span>
                  )}
                </div>
                <p className={styles.PartnerDescription}>{partner.description}</p>
              </div>
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
}
