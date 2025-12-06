import React from 'react';
import heroImgDesktop from '../assets/images/image-hero-desktop.png';
import heroImgMobile from '../assets/images/image-hero-mobile.png';

import clientDatabiz from '../assets/images/client-databiz.svg';
import clientAudiophile from '../assets/images/client-audiophile.svg';
import clientMeet from '../assets/images/client-meet.svg';
import clientMaker from '../assets/images/client-maker.svg';

function Hero() {
  return (
    <main className="hero-container">
      <section className="hero-content">
        <h1 className="hero-title">Make remote work</h1>
        <p className="hero-desc">
          Get your team in sync, no matter your location.
          Streamline processes, create team rituals, and
          watch productivity soar.
        </p>
        <button className="learn-more-btn">Learn more</button>
        <div className="client-logos">
          <img src={clientDatabiz} alt="databiz" />
          <img src={clientAudiophile} alt="audiophile" />
          <img src={clientMeet} alt="meet" />
          <img src={clientMaker} alt="maker" />
        </div>
      </section>
      <div className="hero-image">
        <picture>
            <source media="(max-width: 768px)" srcSet={heroImgMobile} />
            <img src={heroImgDesktop} alt="Hero" />
        </picture>
      </div>
    </main>
  );
}

export default Hero;