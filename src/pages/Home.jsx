import React, { useEffect, useRef, useState } from 'react';
import './home.css';
import '../components/titleCards/titleCard.css';
import playIcon from '../Asset/assets/play_icon.png';
import infoIcon from '../Asset/assets/info_icon.png';
import YoutubeCard from '../components/titleCards/TitleCard';
import Footer from '../components/Footer/Footer';

function Home() {
  const navigateto = useRef();
  const [toggle, setToggle] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [movie, setMovie] = useState("");
  const [heroVideo, setHeroVideo] = useState(null);
  const [error, setError] = useState(null);

  const moreInfo = (e) => {
    e.preventDefault();
    setToggle(!toggle);
  };

  const handlePlay = async (videoId) => {
    setIsLoading(true);
    setMovie(videoId);
    setTimeout(() => {
      navigateto.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
    setIsLoading(false);
  };

  useEffect(() => {
    const fetchHeroVideo = async () => {
      try {
        const res = await fetch(
          `https://youtube.googleapis.com/youtube/v3/search?part=snippet&channelId=UCp10D_6bKV_TLtwkcUTYWIA&maxResults=12&order=date&key=AIzaSyBBWOEpMans9mZsxm8QizrygTn7Zgw0Av0`
        );
        if (!res.ok) throw new Error("Failed to fetch videos.");
        const data = await res.json();
        const randomIndex = Math.floor(Math.random() * data.items.length);
        setHeroVideo(data.items[randomIndex]);
      } catch (err) {
        console.error("Error loading hero video:", err.message);
        setError("Could not load featured video.");
      }
    };

    fetchHeroVideo();
  }, []);

  return (
    <div className='home'>
      <div className='hero'>
        {heroVideo && (
          <img
            src={
              heroVideo.snippet.thumbnails.maxres?.url ||
              heroVideo.snippet.thumbnails.high.url
            }
            className='bannerimage'
            alt='hero background'
          />
        )}
        <div className='herocaption'>
          <h1>{heroVideo?.snippet.title}</h1>
          <p className={toggle ? 'overview' : 'underview'}>
            {heroVideo?.snippet.description}
          </p>
          <div className='herobtn'>
            <button className='btn' onClick={() => handlePlay(heroVideo.id.videoId)}>
              <img src={playIcon} alt='' /> Play
            </button>
            <button className='btn darkbtn' onClick={moreInfo}>
              <img src={infoIcon} alt='' /> More Info
            </button>
          </div>
          {error && <p className='error'>{error}</p>}
        </div>
      </div>

      <div className='morecards'>
        {movie && !isLoading && (
          <div className='rapped'>
            <iframe
              width='100%'
              height='350px'
              ref={navigateto}
              src={`https://www.youtube.com/embed/${movie}`}
              title='YouTube Video Player'
              frameBorder='0'
              allowFullScreen
            ></iframe>
            <button className='close' onClick={() => setMovie(null)}></button>
          </div>
        )}

        <YoutubeCard title='Alex Recent Videos' />
        <YoutubeCard title='Alex Tube - Most Viewed' order='viewCount' />
        <YoutubeCard title='For You from Alex Tube' order='relevance' />
      </div>

      <Footer />
    </div>
  );
}

export default Home;
