"use client";

import { PLAY_TETRIS_EVENT } from "@/lib/events";
import sectionStyles from "../Section.module.css";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className={sectionStyles.section}>
      <div className={sectionStyles.eyebrow}>03 / ABOUT</div>
      <h2 className={sectionStyles.heading}>A builder who games.</h2>
      <p className={styles.text}>
        I&apos;m a big-time gamer, and it shows in how I build: I care about
        fast feedback, tight controls, and details that feel good to use.
      </p>
      <p className={styles.text}>
        Off the clock it&apos;s mostly VALORANT and Rocket League, with Elden
        Ring and Celeste as all-time favorites. There&apos;s a{" "}
        <button
          type="button"
          className={styles.playLink}
          onClick={() => window.dispatchEvent(new Event(PLAY_TETRIS_EVENT))}
        >
          Tetris game
        </button>{" "}
        on this page too.
      </p>
    </section>
  );
}
