import React from 'react';
import Image from 'next/image';

import Fineboy from '../../public/home/pfp-pariola.jpg';

//Basic styles import
import styles from './styles/header.module.scss';

export default function Header() {
  return (
    <>
      <header id={styles.header}>
        <div className={styles.wrapperLanding}>
          <div className={styles.text}>
            <div className={styles.textI}>
              <div className={styles.gradientText}>
                <h1>Professional</h1>
                <h1>Software Engineer</h1>

                <h1>
                  in Nigeria<span>.</span>
                </h1>
              </div>

              <p>
                I help businesses, startups, and entrepreneurs build scalable websites,
                 web applications, mobile applications, APIs, and custom software solutions.
                  Delivering modern digital experiences for clients in Nigeria and worldwide.
              </p>
            </div>

            <div className={styles.paraG}>
              <p id="h1BG">
                Highly skilled at progressive enhancement, design systems &amp;
                UI Engineering.
              </p>

              <p id="h1BG">
                Over five years of experience building web and mobile application for clients
                across africa.
              </p>
            </div>
          </div>

          <div className={styles.imageH}>
            <div>
              <div
                role="img"
                aria-label="bello's Picture"
                className={styles.fineBoy}
              />
            </div>
            <span></span>
          </div>
        </div>
      </header>
    </>
  );
}
