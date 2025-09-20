import React, { useEffect, useRef, useState } from 'react';
import './titleCard.css';
import { FaAngleRight } from 'react-icons/fa';

const CHANNEL_ID = 'UCp10D_6bKV_TLtwkcUTYWIA';
const API_KEY = 'AIzaSyCtQ_r-dXR5gkwS2OloKUMCB1q6wKlWTJ8';

function YoutubeCard({ title, order = 'date' }) {
  const [videos, setVideos] = useState([]);
  const [nextPageToken, setNextPageToken] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [error, setError] = useState(null);
  const cardsRef = useRef();

  const fetchVideos = async (pageToken = '') => {
    try {
      const url = `https://youtube.googleapis.com/youtube/v3/search?part=snippet&channelId=${CHANNEL_ID}&maxResults=12&order=${order}&pageToken=${pageToken}&key=${API_KEY}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch videos.");
      const data = await res.json();
      setVideos(prev => [...prev, ...data.items]);
      setNextPageToken(data.nextPageToken);
    } catch (err) {
      console.error("Error fetching videos:", err.message);
      setError("Unable to load videos at the moment.");
    }
  };

  const handleScroll = (e) => {
    e.preventDefault();
    cardsRef.current.scrollLeft += e.deltaY;
  };

  const handleClick = (videoId) => {
    setSelectedVideo(videoId);
    setTimeout(() => {
      cardsRef.current.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  useEffect(() => {
    fetchVideos();
    cardsRef.current?.addEventListener('wheel', handleScroll);
  }, []);

  return (
    <div className='cardtitle'>
      <h2>{title || 'Alex Tube Videos'}</h2>
      {error && <p className="error">{error}</p>}
      <div className='cardlist' ref={cardsRef}>
        {videos.map((video, index) => {
          const videoId = video.id.videoId;
          const snippet = video.snippet;
          return (
            <div className='card' key={index} onClick={() => handleClick(videoId)}>
              <img src={snippet.thumbnails.high.url} alt={snippet.title} />
              <p>{snippet.title}</p>
            </div>
          );
        })}
        {nextPageToken && (
          <div className='card loadmore' onClick={() => fetchVideos(nextPageToken)}>
            <p style={{ fontSize: '2rem' }}><FaAngleRight /></p>
          </div>
        )}
      </div>

      {selectedVideo && (
        <div className='rapped'>
          <iframe
            width='100%'
            height='350px'
            src={`https://www.youtube.com/embed/${selectedVideo}`}
            title='YouTube video player'
            frameBorder='0'
            allowFullScreen
          ></iframe>
          <button className='close' onClick={() => setSelectedVideo(null)}></button>
        </div>
      )}
    </div>
  );
}

export default YoutubeCard;
