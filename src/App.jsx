import {useState} from "react";
import "./App.css";
import VideoPlayer from "./VideoPlayer";

const videos = [
  {
    id: 1,
    title: "Learn Python Programming for Beginners",
    channel: "Code Academy",
    views: "1.2M views",
    time: "2 days ago",
    image: "https://picsum.photos/600/340?random=1",
  },
  {
    id: 2,
    title: "React JS Full Course",
    channel: "Programming Hub",
    views: "850K views",
    time: "1 week ago",
    image: "https://picsum.photos/600/340?random=2",
  },
  {
    id: 3,
    title: "JavaScript Tutorial for Beginners",
    channel: "Web Dev",
    views: "2.4M views",
    time: "3 weeks ago",
    image: "https://picsum.photos/600/340?random=3",
  },
  {
    id: 4,
    title: "Build Your First Website",
    channel: "Coding World",
    views: "560K views",
    time: "5 days ago",
    image: "https://picsum.photos/600/340?random=4",
  },
  {
    id: 5,
    title: "HTML and CSS Complete Tutorial",
    channel: "Frontend Master",
    views: "1.8M views",
    time: "1 month ago",
    image: "https://picsum.photos/600/340?random=5",
  },
  {
    id: 6,
    title: "Python Django Web Development",
    channel: "Tech Tutorials",
    views: "920K views",
    time: "4 days ago",
    image: "https://picsum.photos/600/340?random=6",
  },
];

function App() {
  const [search,setSearch] = useState("");
  const[selectedVideo,setSelectedVideo]=useState(null);

  const [submittedSearch, setSubmittedSearch] = useState("");

const handleSearch = () => {
  setSubmittedSearch(search.trim());
};

 const filteredVideos = videos.filter((video) =>
  video.title.toLowerCase().includes(submittedSearch.toLowerCase())
);
  return (
    <>
    {selectedVideo ? (
      <VideoPlayer
  video={selectedVideo}
  onBack={() => setSelectedVideo(null)}
  onSelectVideo={(video) => setSelectedVideo(video)}
/>
     ):(
      <div>

      {/* Header */}
      <header className="header">

        <div className="logo">
          ☰
          <span>▶ YouTube</span>
        </div>

        <div className="search">
         <input
  type="text"
  placeholder="Search"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  }}
/>
        </div>

        <div className="icons">
          🎤
          🔔
          👤
        </div>

      </header>

      {/* Sidebar */}
      <aside className="sidebar">

        <div>🏠 Home</div>
        <div>🎬 Shorts</div>
        <div>📺 Subscriptions</div>

        <hr />

        <h3>You</h3>

        <div>📜 History</div>
        <div>📁 Playlists</div>
        <div>▶ Your videos</div>
        <div>⏰ Watch later</div>
        <div>👍 Liked videos</div>

        <hr />

        <h3>Explore</h3>

        <div>🔥 Trending</div>
        <div>🎵 Music</div>
        <div>🎮 Gaming</div>
        <div>📰 News</div>

      </aside>

      {/* Main */}
      <main className="main">

        <div className="categories">
          <button>All</button>
          <button>Music</button>
          <button>Gaming</button>
          <button>Programming</button>
          <button>Live</button>
          <button>News</button>
          <button>Technology</button>
        </div>
      
      {filteredVideos.length === 0 && (
  <p>No videos found. Try another search.</p>
)}
        {/* Video Cards */}
        <div className="video-grid">

          {filteredVideos.map((video) => (

            <div className="video-card"
             key={video.id}
             onClick={() =>setSelectedVideo(video)}
             >

              <img
                src={video.image}
                alt={video.title}
              />
              <div className="video-info">

                <div className="channel-icon">
                  {video.channel[0]}
                </div>

                <div>
                  <h3>{video.title}</h3>
                  <p>{video.channel}</p>
                  <p>
                    {video.views} • {video.time}
                  </p>
                </div>

              </div>

            </div>

          ))}

        </div>

      </main>

    </div>
  )}
</>
  );
}

export default App;