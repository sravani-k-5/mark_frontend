// import { useState } from "react";
import { FaFire, FaShoppingBag, FaMusic, FaFilm, FaGamepad, FaNewspaper, FaTrophy, FaGraduationCap, FaTshirt, FaPodcast, FaHome, FaThumbsUp, FaShare, FaSave } from "react-icons/fa";
import { Link } from "react-router-dom"; 
import "./Sidebar.css";


const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Popular</h2>
      <Link to="/" className="sidebar-item">
        <FaHome size={24} />
        <span>Home</span>
      </Link>

      <h2 className="sidebar-title">Categories</h2>
      {[
        { key: "trending", icon: <FaFire />, label: "Trending" },
        { key: "music", icon: <FaMusic />, label: "Music" },
        { key: "movies", icon: <FaFilm />, label: "Movies" },
        { key: "news", icon: <FaNewspaper />, label: "News" },
        { key: "gaming", icon: <FaGamepad />, label: "Gaming" },
        { key: "sports", icon: <FaTrophy />, label: "Sports" },
        { key: "education", icon: <FaGraduationCap />, label: "Education" },
        { key: "fashion", icon: <FaTshirt />, label: "Fashion" },
        { key: "shopping", icon: <FaShoppingBag />, label: "Shopping" },
        { key: "podcasts", icon: <FaPodcast />, label: "Podcasts" },
      ].map(({ key, icon, label }) => (
        <Link key={key} to={`/${key}`} className="sidebar-item">
          {icon}
          <span>{label}</span>
        </Link>
      ))}




      <h2 className="sidebar-title">Actions</h2>
      <Link to="/liked-videos" className="sidebar-item">
        <FaThumbsUp size={24} />
        <span>Liked Videos</span>
      </Link>

      
        <Link to="/shared-videos" className="sidebar-item">
        <FaShare size={24}/>
        <span>Shared Videos</span>
        </Link>
      
      
    </div>
  );
};

export default Sidebar;
















