// import { useState, useEffect, useRef } from "react";
// import { FaTimes, FaComment, FaThumbsUp, FaShare, FaLink, FaFacebook, FaTwitter, FaWhatsapp, FaEnvelope } from "react-icons/fa";
// import "./videocontent.css";

// const VideoContent = () => {
//   const [videos, setVideos] = useState([]);
//   const [activeVideo, setActiveVideo] = useState(null);
//   const [showSharePopup, setShowSharePopup] = useState(false);
//   const [showComments, setShowComments] = useState(false);
//   const [comments, setComments] = useState([]);
//   const [newComment, setNewComment] = useState("");
//   const theaterVideoRef = useRef(null);

//   // Fetch videos from the server
//   const fetchVideos = async () => {
//     try {
//       const response = await fetch("http://localhost:3002/videos");
//       const data = await response.json();
//       setVideos(data);
//     } catch (error) {
//       console.error("Error fetching videos:", error);
//     }
//   };

//   // Fetch comments for active video
//   const fetchComments = async (videoId) => {
//     try {
//       const response = await fetch(`http://localhost:3002/api/comments/${videoId}`);
//       if (response.ok) {
//         const data = await response.json();
//         setComments(data);
//       } else {
//         setComments([]);
//       }
//     } catch (error) {
//       console.error("Error fetching comments:", error);
//       setComments([]);
//     }
//   };

//   useEffect(() => {
//     fetchVideos();
//   }, []);

//   useEffect(() => {
//     if (activeVideo) {
//       fetchComments(activeVideo._id);
//     } else {
//       setComments([]);
//     }
//   }, [activeVideo]);

//   useEffect(() => {
//     if (activeVideo && theaterVideoRef.current) {
//       theaterVideoRef.current.muted = true;

//       const attemptPlay = () => {
//         const playPromise = theaterVideoRef.current.play();
//         if (playPromise !== undefined) {
//           playPromise
//             .then(() => {
//               console.log("Video is playing");
//             })
//             .catch(error => {
//               console.error("Error attempting to play video:", error);
//               // Retry after 500ms if failed
//               setTimeout(() => {
//                 if (theaterVideoRef.current.paused || theaterVideoRef.current.ended) {
//                   attemptPlay();
//                 }
//               }, 500);
//             });
//         }
//       };

//       // Initial attempt to play video after a short delay to ensure rendering
//       setTimeout(() => {
//         attemptPlay();
//       }, 100);
//     }
//   }, [activeVideo]);

//   const toggleLikeVideo = async (videoId) => {
//     const token = localStorage.getItem("token");
//     if (!token) return alert("User not authenticated. Please log in.");

//     try {
//       const response = await fetch(`http://localhost:3002/api/likeVideo/${videoId}`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });
      
//       if (response.ok) {
//         const updatedVideo = await response.json();
//         setVideos(prevVideos => 
//           prevVideos.map(video => 
//             video._id === videoId ? updatedVideo : video
//           )
//         );
//         if (activeVideo?._id === videoId) {
//           setActiveVideo(updatedVideo);
//         }
//       }
//     } catch (error) {
//       console.error("Error liking video:", error);
//     }
//   };

//   const toggleSharePopup = () => {
//     setShowSharePopup(!showSharePopup);
//   };

//   const copyToClipboard = () => {
//     navigator.clipboard.writeText(activeVideo?.url || '');
//     alert('Link copied to clipboard!');
//   };

//   const openTheaterMode = (video) => {
//     setActiveVideo(video);
//   };

//   const closeTheaterMode = () => {
//     setActiveVideo(null);
//     setShowSharePopup(false);
//     setShowComments(false);
//     setNewComment("");
//     setComments([]);
//   };

//   const handleAddComment = async () => {
//     if (!newComment.trim()) return;
//     const token = localStorage.getItem("token");
//     if (!token) return alert("User not authenticated. Please log in.");

//     try {
//       const response = await fetch(`http://localhost:3002/api/comments/${activeVideo._id}`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ text: newComment }),
//       });
//       if (response.ok) {
//         const addedComment = await response.json();
//         setComments(prev => [...prev, addedComment]);
//         setNewComment("");
//       } else {
//         alert("Failed to add comment");
//       }
//     } catch (error) {
//       console.error("Error adding comment:", error);
//       alert("Error adding comment");
//     }
//   };

//   const handleDeleteComment = async (commentId) => {
//     const token = localStorage.getItem("token");
//     if (!token) return alert("User not authenticated. Please log in.");

//     try {
//       const response = await fetch(`http://localhost:3002/api/comments/${activeVideo._id}/${commentId}`, {
//         method: "DELETE",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       if (response.ok) {
//         setComments(prev => prev.filter(comment => comment._id !== commentId));
//       } else {
//         alert("Failed to delete comment");
//       }
//     } catch (error) {
//       console.error("Error deleting comment:", error);
//       alert("Error deleting comment");
//     }
//   };

//   return (
//     <div className="video-section">
//       {videos.map((video) => (
//         <div key={video._id} className="video-item">
//           <video 
//             muted 
//             onMouseEnter={(e) => e.currentTarget.play()} 
//             onMouseLeave={(e) => e.currentTarget.pause()} 
//             onClick={() => openTheaterMode(video)}
//           >
//             <source src={video.url} type="video/mp4" />
//           </video>
//           <h3>{video.vidtitle}</h3>
//         </div>
//       ))}

//       {activeVideo && (
//         <div className="theater-overlay" onClick={closeTheaterMode}>
//           <div className="theater-container" onClick={(e) => e.stopPropagation()}>
//             <button className="close-button" onClick={closeTheaterMode}>
//               <FaTimes />
//             </button>
//             <video 
//               ref={theaterVideoRef}
//               controls 
//               autoPlay 
//               muted
//               className="theater-video"
//             >
//               <source src={activeVideo.url} type="video/mp4" />
//             </video>
//             <div className="buttons">
//               <button 
//                 className={`like-button ${activeVideo.liked ? 'liked' : ''}`} 
//                 onClick={() => toggleLikeVideo(activeVideo._id)}
//               >
//                 <FaThumbsUp /> {activeVideo.liked ? "Liked" : "Like"}
//               </button>
//               <button className="share-button" onClick={toggleSharePopup}>
//                 <FaShare /> Share
//               </button>
//               <button className="comment-button" onClick={() => setShowComments(!showComments)}>
//                 <FaComment /> Comment
//               </button>
//             </div>

//             {showSharePopup && (
//               <div className="share-popup">
//                 <div className="share-popup-header">
//                   <h3>Share</h3>
//                   <button className="close-popup" onClick={toggleSharePopup}>
//                     <FaTimes />
//                   </button>
//                 </div>
//                 <div className="share-options">
//                   <button className="share-option" onClick={copyToClipboard}>
//                     <FaLink className="share-icon" />
//                     <span>Copy link</span>
//                   </button>
//                   <a 
//                     href={`https://www.facebook.com/sharer/sharer.php?u=${activeVideo.url}`} 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="share-option"
//                   >
//                     <FaFacebook className="share-icon facebook" />
//                     <span>Facebook</span>
//                   </a>
//                   <a 
//                     href={`https://twitter.com/intent/tweet?url=${activeVideo.url}`} 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="share-option"
//                   >
//                     <FaTwitter className="share-icon twitter" />
//                     <span>Twitter</span>
//                   </a>
//                   <a 
//                     href={`https://wa.me/?text=${activeVideo.url}`} 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="share-option"
//                   >
//                     <FaWhatsapp className="share-icon whatsapp" />
//                     <span>WhatsApp</span>
//                   </a>
//                   <a 
//                     href={`mailto:?body=${activeVideo.url}`}
//                     className="share-option"
//                   >
//                     <FaEnvelope className="share-icon email" />
//                     <span>Email</span>
//                   </a>
//                 </div>
//               </div>
//             )}

//             {showComments && (
//               <div className="comment-section">
//                 <h3>Comments</h3>
//                 <div className="comments-list">
//                   {comments.length === 0 && <p>No comments yet.</p>}
//                   {comments.map(comment => (
//                     <div key={comment._id} className="comment-item">
//                       <p>{comment.text}</p>
//                       <button className="delete-comment" onClick={() => handleDeleteComment(comment._id)}>Delete</button>
//                     </div>
//                   ))}
//                 </div>
//                 <div className="add-comment">
//                   <input 
//                     type="text" 
//                     placeholder="Add a comment..." 
//                     value={newComment} 
//                     onChange={(e) => setNewComment(e.target.value)} 
//                   />
//                   <button onClick={handleAddComment}>Send</button>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>


import { useState, useEffect, useRef } from "react";
import { FaTimes, FaComment, FaThumbsUp, FaShare, FaLink, FaFacebook, FaTwitter, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import "./videocontent.css";

const VideoContent = () => {
  const [videos, setVideos] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);
  const [showSharePopup, setShowSharePopup] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const theaterVideoRef = useRef(null);
 console.log("video content rendering....")
  // Fetch videos from the server
  const fetchVideos = async () => {
    try {
      const response = await fetch("http://localhost:3002/videos");
      console.log(response)
      const data = await response.json();
      console.log(data)
      setVideos(data);
    } catch (error) {
      console.error("Error fetching videos:", error);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);
  
  useEffect(() => {
    if (activeVideo && theaterVideoRef.current) {
      theaterVideoRef.current.muted = true;

      const attemptPlay = () => {
        const playPromise = theaterVideoRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              console.log("Video is playing");
            })
            .catch(error => {
              console.error("Error attempting to play video:", error);
              // Retry after 500ms if failed
              setTimeout(() => {
                if (theaterVideoRef.current.paused || theaterVideoRef.current.ended) {
                  attemptPlay();
                }
              }, 500);
            });
        }
      };

      // Initial attempt to play video after a short delay to ensure rendering
      setTimeout(() => {
        attemptPlay();
      }, 100);
    }
  }, [activeVideo]);

  const toggleLikeVideo = async (videoId) => {
    const token = localStorage.getItem("token");
    if (!token) return alert("User not authenticated. Please log in.");

    try {
      const response = await fetch(`https://vidspark-backend.onrender.com/api/likeVideo/${videoId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        const updatedVideo = await response.json();
        setVideos(prevVideos => 
          prevVideos.map(video => 
            video._id === videoId ? updatedVideo : video
          )
        );
        if (activeVideo?._id === videoId) {
          setActiveVideo(updatedVideo);
        }
      }
    } catch (error) {
      console.error("Error liking video:", error);
    }
  };

  const toggleSharePopup = () => {
    setShowSharePopup(!showSharePopup);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(activeVideo?.url || '');
    alert('Link copied to clipboard!');
  };

  const openTheaterMode = (video) => {
    setActiveVideo(video);
  };

  const closeTheaterMode = () => {
    setActiveVideo(null);
    setShowSharePopup(false);
  };

  return (
    <div className="video-section">
      {videos.map((video) => (
        <div key={video._id} className="video-item">
          <video 
            muted 
            onMouseEnter={(e) => e.currentTarget.play()} 
            onMouseLeave={(e) => { if (!activeVideo) e.currentTarget.pause() }} 
            onClick={() => openTheaterMode(video)}
          >
            <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
          </video>  
          <h3>{video.vidtitle}</h3>
        </div>
      ))
      }

      {activeVideo && (
        <div className="theater-overlay" onClick={closeTheaterMode}>
          <div className="theater-container" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={closeTheaterMode}>
              <FaTimes />
            </button>
            <video 
              ref={theaterVideoRef}
              controls 
              autoPlay 
              muted
              className="theater-video"
            >
              <source src={activeVideo.url} type="video/mp4" />
            </video>
            <div className="buttons">
              <button 
                className={`like-button ${activeVideo.liked ? 'liked' : ''}`} 
                onClick={() => toggleLikeVideo(activeVideo._id)}
              >
                <FaThumbsUp /> {activeVideo.liked ? "Liked" : "Like"}
              </button>
              <button className="share-button" onClick={toggleSharePopup}>
                <FaShare /> Share
              </button>
              <button className="comment-button" onClick={() => setShowComments(!showComments)}>
                <FaComment /> Comment
              </button>
            </div>

            {showSharePopup && (
              <div className="share-popup">
                <div className="share-popup-header">
                  <h3>Share</h3>
                  <button className="close-popup" onClick={toggleSharePopup}>
                    <FaTimes />
                  </button>
                </div>
                <div className="share-options">
                  <button className="share-option" onClick={copyToClipboard}>
                    <FaLink className="share-icon"/>
                    <span>Copy link</span>
                  </button>
                  <a 
                    href={`https://www.facebook.com/sharer/sharer.php?u=${activeVideo.url}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="share-option"
                  >
                    <FaFacebook className="share-icon facebook" />
                    <span>Facebook</span>
                  </a>
                  <a 
                    href={`https://twitter.com/intent/tweet?url=${activeVideo.url}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="share-option"
                  >
                    <FaTwitter className="share-icon twitter" />
                    <span>Twitter</span>
                  </a>
                  <a 
                    href={`https://wa.me/?text=${activeVideo.url}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="share-option"
                  >
                    <FaWhatsapp className="share-icon whatsapp" />
                    <span>WhatsApp</span>
                  </a>
                  <a 
                    href={`mailto:?body=${activeVideo.url}`}
                    className="share-option"
                  >
                    <FaEnvelope className="share-icon email" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoContent;

