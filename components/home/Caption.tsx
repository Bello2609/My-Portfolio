import React from 'react';

//Basic styles import
import styles from './styles/caption.module.scss';

export default function Caption() {
  return (
    <section className={styles.caption}>
        <div className={styles.captionWrapper}>
          <div className={styles.capture}>
            <article className={styles.captureText}>
              <h1 id="h1BG">
                Freelance Software Engineer & &nbsp;
                {/* <br /> */}
                API Integration 
              </h1>

              <p>
                I help startups and businesses
                <br />
                 ship production-ready apps
                <br />
                with clean code and delightful UX.
              </p>
            </article>

            <a href="#projects" className={styles.aCapture}>
              see my work
              <span></span>
            </a>
          </div>

          <div className={styles.capture}>
            <article className={styles.captureText}>
              <h1 id="h1BG">
                I write,
                <br />
                sometimes
              </h1>

              <p>
                About design,
                <br />
                software engineering,
                <br />
                learning and life.
              </p>
            </article>

            <a
              href="https://medium.com/@hadibello"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.aCapture}
            >
              read my articles
              <span></span>
            </a>
          </div>
        </div>
    </section>
  );
}
