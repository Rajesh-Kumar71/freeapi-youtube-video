import { useEffect,  useState } from 'react'
import "./App.css"

function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchVideos = async () => {
    try {
      setLoading(true);

      const response = await fetch (
        "https://api.freeapi.app/api/v1/public/youtube/videos"
      );
      const result = await response.json();

      console.log(result);

      if (result.success) {
        setVideos(result.data.data);
      } else {
        setError("Failed to fetch videos");
      }
      }  catch(err) {
          console.log(err);
          setError("Something went wrong while fetching videos");
        } finally {
          setLoading(false);
        }
      };
      useEffect(() => {
        fetchVideos();
      }, []);

      if (loading) {
        return (
            <div className="page">
        <h1>FreeAPI YouTube Videos</h1>
        <p className="error">{error}</p>
      </div>
        );
      }
       return (
      <div className="page">
        <header className="header">
        <h1>FreeAPI YouTube Videos</h1>
        <p>A YouTube-style video listing interface using React and FreeAPI.</p>
      </header>

      <section className="video-grid">
        {videos.map((video) => {
          const videoDetails = video.items;

          return (
            <div className="video-card" key={videoDetails.id}>
              <img
                src={videoDetails.snippet.thumbnails.high.url}
                alt={videoDetails.snippet.title}
                className="thumbnail"
              />

              <div className="video-content">
                <h2 className="video-title">{videoDetails.snippet.title}</h2>

                <p className="channel-name">
                  {videoDetails.snippet.channelTitle}
                </p>

                <p className="description">
                  {videoDetails.snippet.description.slice(0, 120)}...
                </p>

                <p className="publish-date">
                  Published on:{" "}
                  {new Date(
                    videoDetails.snippet.publishedAt
                  ).toLocaleDateString()}
                </p>

                <a
                  href={`https://www.youtube.com/watch?v=${videoDetails.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="watch-btn"
                >
                  Watch Video
                </a>
              </div>
            </div>
          );
        })}
      </section>
      </div>
    );
  }


export default App
