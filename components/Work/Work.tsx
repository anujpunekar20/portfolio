"use client";

import Image from "next/image";
import { workProjects } from "@/lib/data";
import { Inventory } from "../Inventory/Inventory";
import { SkillChip } from "../SkillChip/SkillChip";
import sectionStyles from "../Section.module.css";
import styles from "./Work.module.css";

export function Work() {
  return (
    <section id="work" className={sectionStyles.section}>
      <div className={sectionStyles.eyebrow}>02 / WORK</div>
      <h2 className={sectionStyles.heading}>Experience</h2>
      <p className={styles.summary}>
        Full-stack developer with 2 years at Codesmithdev, working across five
        products: Go and gRPC APIs, PostgreSQL schemas, and Vue and Svelte
        frontends. I also write Go tests and review teammates&apos; code.
      </p>
      <div className={styles.employer}>
        <Image
          src="/logos/codesmithdev.jpg"
          alt=""
          width={56}
          height={56}
          className={styles.logo}
        />
        <div className={styles.head}>
          <h3 className={styles.company}>Codesmithdev</h3>
          <div className={styles.role}>Associate Software Developer</div>
          <div className={styles.dates}>Dec 2024 to Present</div>
        </div>
      </div>
      <div className={styles.list}>
        {workProjects.map((project) => (
          <details
            key={project.name}
            className={`${styles.job} ${project.isCurrent ? styles.current : ""}`}
            open={project.isCurrent}
          >
            <summary className={styles.summaryRow}>
              <div className={styles.head}>
                <h4 className={styles.projectName}>
                  {project.name}
                  <span
                    className={`${styles.status} ${project.isCurrent ? styles.active : ""}`}
                  >
                    {project.isCurrent ? "In progress" : "Complete"}
                  </span>
                </h4>
                <div className={styles.product}>{project.product}</div>
                <p className={styles.desc}>{project.desc}</p>
              </div>
              <span className={styles.chevron} aria-hidden>
                ▾
              </span>
            </summary>
            <div className={styles.body}>
              <ul className={styles.bullets}>
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className={styles.stack}>
                {project.stack.map((skill) => (
                  <SkillChip key={skill} name={skill} />
                ))}
              </div>
            </div>
          </details>
        ))}
      </div>
      <div className={styles.skills}>
        <Inventory />
      </div>
    </section>
  );
}
