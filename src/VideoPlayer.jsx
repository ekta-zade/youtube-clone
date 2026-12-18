import {useState} from "react";
function VideoPlayer({video, onBack,
  onSelectVideo}) {
  const[comment,setComment]=useState("");
  const[comments,setComments]= useState([]);
 const [liked, setLiked] = useState(false);
const [likeCount, setLikeCount] = useState(0);
const [disliked, setDisliked] = useState(false);
const [dislikeCount, setDislikeCount] = useState(0);
const [subscribed, setSubscribed] = useState(false);     
  return (
    <div className="player-page">

<button
  className="back-button"
  onClick={onBack}
>
  ← Back
</button>

      <div className="player">

        <video
          controls
          width="100%"
          poster={video.image}
        >
          <source
         src={video.videoUrl || "https://www.w3schools.com/html/mov_bbb.mp4"}
          />

          Your browser does not support video.
        </video>

      </div>

      <h1>{video.title}</h1>

      <p className="channel-name">
        {video.channel}
      </p>
        
<button
  className="subscribe-button"
  onClick={() => setSubscribed(!subscribed)}
>
  {subscribed ? "✓ Subscribed" : "Subscribe"}
</button>
     <div className="video-actions">
<button
onClick={() => {
if (liked) {
setLiked(false);
setLikeCount(0);
} else {
setLiked(true);
setLikeCount(1);

  if (disliked) {
    setDisliked(false);
    setDislikeCount(0);
  }
}

}}
>


👍 Like {likeCount}
</button>

<button
onClick={() => {
if (disliked) {
setDisliked(false);
setDislikeCount(0);
} else {
setDisliked(true);
setDislikeCount(1);

  if (liked) {
    setLiked(false);
    setLikeCount(0);
  }
}

}}
>

👎 Dislike {dislikeCount}
</button>


<button
    onClick={() => {
      navigator.clipboard.writeText(window.location.href);
      alert("Video link copied!");
    }}
  >
    ↗️ Share
  </button>

</div>
      <div className="comments">
  <h2>Comments</h2>

  <input
    type="text"
    placeholder="Add a comment..."
    value={comment}
    onChange={(e) => setComment(e.target.value)}
  />

  <button
    onClick={() => {
      if (comment.trim() !== "") {
        setComments([...comments, comment]);
        setComment("");
      }
    }}
  >
    Comment
  </button>
  
  {comments.map((item, index) => (
  <div className="comment-item" key={index}>
    <p>💬 {item}</p>

    <button
      onClick={() =>
        setComments(comments.filter((_, i) => i !== index))
      }
    >
      🗑️ Delete
    </button>
  </div>
))}
</div>

      <p>
        {video.views} • {video.time}
      </p>
      <div className="video-description">
  <p>
    Welcome to this video! In this tutorial, you will learn
    useful programming concepts step by step.
  </p>
</div>
<div className="recommended">
  <h2>Recommended Videos</h2>

  
  <div
 onClick={() => {
  onSelectVideo({
    id: 10,
    title: "Learn React JS for Beginners",
    channel: "Programming Hub",
    views: "450K views",
    time: "2 days ago",
    image: "https://picsum.photos/300/170?random=10"
  });
}}
>
  
    <img
      src="https://picsum.photos/300/170?random=10"
      alt="Recommended video"
    />

    <div>
      <h3>Learn React JS for Beginners</h3>
      <p>Programming Hub</p>
      <p>450K views • 2 days ago</p>
    </div>
  </div>

 <div
  className="recommended-video"
  onClick={() => {
    onSelectVideo({
      id: 11,
      title: "JavaScript Complete Tutorial",
      channel: "Web Dev",
      views: "800K views",
      time: "1 week ago",
      image: "https://picsum.photos/300/170?random=11",
      videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    });
  }}
>
    <img
      src="https://picsum.photos/300/170?random=11"
      alt="Recommended video"
    />

    <div>
      <h3>JavaScript Complete Tutorial</h3>
      <p>Web Dev</p>
      <p>800K views • 1 week ago</p>
    </div>
  </div>
</div>


    </div>
  );
}

export default VideoPlayer;








