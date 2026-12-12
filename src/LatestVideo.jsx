import React, { useEffect, useState } from 'react';
import Icon from './Icon';
const channelUrl = 'https://www.youtube.com/@Chasing606/videos';
export default function LatestVideo() {
  const [video, setVideo] = useState(null);
  const [status, setStatus] = useState('loading');
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/latest-video', { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('Unavailable'); return response.json(); })
      .then(data => { if (!/^[\w-]{11}$/.test(data.id) || typeof data.title !== 'string') throw new Error('Invalid video'); setVideo(data); setStatus('ready'); })
      .catch(error => { if (error.name !== 'AbortError') setStatus('unavailable'); });
    return () => controller.abort();
  }, []);
  return <section className="latest-video" id="watch" aria-labelledby="latest-title">
    <div className="video-heading"><h2 id="latest-title">Latest video</h2><p>Our newest upload on YouTube.</p></div>
    <div className="video-frame">
      {video && playing ? <iframe title={video.title} src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/> : video ? <button className="video-poster" onClick={() => setPlaying(true)} aria-label={`Play ${video.title}`}><img src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`} alt="" loading="lazy" onError={event => { const img = event.currentTarget; if (img.src.includes('maxresdefault')) { img.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`; } else { img.onerror = null; img.src = "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=85"; } }}/><span className="video-play"><Icon name="play"/></span><span className="poster-label">PLAY</span></button> : <a className="video-poster video-fallback" href={channelUrl} target="_blank" rel="noreferrer"><span className="video-play"><Icon name="play"/></span><span className="poster-label">SEE OUR VIDEOS ON YOUTUBE</span></a>}
    </div>
    <div className="video-caption"><div><h3>{video ? video.title : 'Chasing 606 on YouTube'}</h3>{status === 'loading' && <p role="status">Loading the latest video</p>}{status === 'unavailable' && <p>Our newest videos are on the channel.</p>}</div><a className="text-link" href={video ? `https://www.youtube.com/watch?v=${video.id}` : channelUrl} target="_blank" rel="noreferrer">{video ? 'WATCH ON YOUTUBE' : 'VISIT THE CHANNEL'}</a></div>
  </section>;
}
