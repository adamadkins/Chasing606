import React, { useEffect, useState } from 'react';
import StorySlideshow, { defaultStoryPhotos } from './StorySlideshow';

export default function StorySection() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    // Reduced motion disables transitions, not the content rotation itself.
    if (defaultStoryPhotos.length <= 1) return;
    let timer;
    const run = () => {
      window.clearInterval(timer);
      if (document.visibilityState === 'hidden') return;
      timer = window.setInterval(() => setIndex(current => (current + 1) % defaultStoryPhotos.length), 5500);
    };
    run();
    document.addEventListener('visibilitychange', run);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', run);
    };
  }, []);

  return (
    <section id="story" className="story-hero home-reveal" aria-labelledby="story-title">
      <div className="story-hero-content">
        <h2 id="story-title" className="story-rotating-headline">What we hunt</h2>
        <p className="story-hero-mission">Mature whitetails in the fall and turkeys in the spring, around the 606.</p>
        <p className="story-hero-sub">A lot of the work happens before the season. We scout, check trails, and learn the ground, and we film what happens along the way.</p>
        <div className="hero-actions">
          <a className="button story-watch" href="/about">
            ABOUT CHASING 606
          </a>
        </div>
      </div>
      <div className="story-hero-visual">
        <StorySlideshow photos={defaultStoryPhotos} index={index} onSelect={setIndex} />
      </div>
    </section>
  );
}
