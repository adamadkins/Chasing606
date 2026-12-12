import React, { useEffect } from 'react';
import Icon from './Icon';
import SocialLinks from './SocialLinks';

const image = (name) => `/images/about-us/${name}.jpeg`;

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const elements = Array.from(document.querySelectorAll('.about-editorial .about-reveal'));
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="about-page about-editorial page-shell">
      <section className="about-editorial-hero">
        <div className="about-editorial-hero-photo">
          <img src={image('IMG_1757')} alt="Hunter carrying a wild turkey through a green Kentucky field" fetchPriority="high" />
        </div>
        <div className="about-editorial-hero-shade" />
        <div className="about-editorial-hero-copy about-reveal">
          <h1>ABOUT<br />CHASING 606</h1>
          <p>Whitetails, turkeys, and the people we hunt with in eastern Kentucky.</p>
        </div>
      </section>

      <section className="about-editorial-intro" id="our-story">
        <div className="about-editorial-intro-heading about-reveal">
          <h2>WHO WE ARE</h2>
        </div>
        <div className="about-editorial-intro-text about-reveal">
          <p>Austin started Chasing 606 in 2023. It's a hunting team from eastern Kentucky, and we film our hunts for YouTube.</p>
          <p>The team is bigger than one person. The camera comes along for the scouting, the cold mornings, and the close calls as well as the good days.</p>
          <p>We hunt whitetails in the fall and turkeys in the spring.</p>
        </div>
      </section>

      <section className="about-editorial-feature">
        <div className="about-editorial-feature-photo about-reveal">
          <img src={image('IMG_1772')} alt="Hunter with a mature whitetail buck after dark" loading="lazy" />
        </div>
        <div className="about-editorial-feature-copy about-reveal">
          <h2>SCOUTING</h2>
          <p>A hunt starts long before the shot. We check sign, watch how the deer move, play the wind, and go home empty-handed when it isn't right.</p>
          <p>Some days it all comes together. Most days we learn something about the ground.</p>
          <blockquote className="about-editorial-verse">“Whatever you do, work at it with all your heart, as working for the Lord.”<cite>COLOSSIANS 3:23</cite></blockquote>
        </div>
      </section>

      <section className="about-editorial-gallery about-editorial-field-story" aria-label="The people and memories behind Chasing 606">
        <div className="about-editorial-gallery-heading about-reveal">
          <div>
            <h2>FROM THE FIELD</h2>
          </div>
        </div>
        <div className="about-editorial-field-feature">
          <div className="about-editorial-field-image about-reveal">
            <img src={image('IMG_1753')} alt="Two hunters sharing a moment with a whitetail buck" loading="lazy" />
          </div>
          <div className="about-editorial-field-copy about-reveal">
            <h3>HUNTING TOGETHER</h3>
            <p>A lot of the best parts of hunting are the talks on the way in and the hours spent waiting together.</p>
            <p>When a season of work finally pays off, it's better with somebody there.</p>
          </div>
        </div>
        <div className="about-editorial-field-pair about-reveal">
          <img src={image('IMG_0377')} alt="Whitetail buck photographed during a hunt" loading="lazy" />
          <img src={image('IMG_1672')} alt="Hunter sharing a moment from the field after dark" loading="lazy" />
        </div>
      </section>

      <section className="about-editorial-baylee" aria-label="Baylee Mayhew on faith and hunting">
        <div className="about-editorial-baylee-photo about-reveal">
          <img src="/images/IMG_1769.jpeg" alt="Baylee Mayhew with a whitetail buck in the snowy woods" loading="lazy" />
        </div>
        <div className="about-editorial-baylee-copy about-reveal">
          <blockquote>“To me, hunting is a privilege and a blessing. I keep my faith in God, and He blesses me with a bountiful harvest.”<cite>BAYLEE MAYHEW</cite></blockquote>
        </div>
      </section>

      <section className="about-editorial-belief">
        <div className="about-editorial-belief-photo about-reveal"><img src={image('IMG_1751')} alt="Chasing 606 hunter in the outdoors" loading="lazy" /></div>
        <div className="about-editorial-belief-copy about-reveal">
          <h2>WHAT WE BELIEVE</h2>
          <p>We put in the time, take ethical shots, respect the wildlife, and are grateful for the chance to hunt.</p>
          <blockquote>“The quiet pull of the woods was about something far deeper than the harvest itself.”<cite>AUSTIN ADKINS / FOUNDER, CHASING 606</cite></blockquote>
          <blockquote className="about-editorial-verse">“Let the fields be jubilant, and everything in them; let all the trees of the forest sing for joy.”<cite>PSALM 96:12</cite></blockquote>
        </div>
      </section>

      <section className="about-editorial-close">
        <img src={image('IMG_1759')} alt="Chasing 606 hunting memories" loading="lazy" />
        <div className="about-editorial-close-content about-reveal">
          <h2>FOLLOW ALONG</h2>
          <p>New hunts go up on YouTube. We post along the way on Facebook and Instagram.</p>
          <blockquote className="about-editorial-verse about-editorial-verse-close">“But small is the gate and narrow the road that leads to life, and only a few find it.”<cite>MATTHEW 7:14</cite></blockquote>
          <div className="about-editorial-actions">
            <a href="https://www.youtube.com/@Chasing606" target="_blank" rel="noreferrer" className="button cream">WATCH ON YOUTUBE <Icon name="play" /></a>
            <a href="/merch" className="button story-watch">SHOP MERCH</a>
          </div>
          <div className="about-social-row"><SocialLinks /></div>
        </div>
      </section>
    </main>
  );
}
