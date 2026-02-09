import { useEffect, useRef } from "react";
import "../styles/sanvalentin.css";
import video from "../assets/video.mp4";

export default function IntroVideo({ finalizar }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      video.onended = () => {
        finalizar();
      };
    }
  }, [finalizar]);

  return (
    <div className="intro-video">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="video-intro"
      >
        <source src={video} type="video/mp4" />
      </video>

      <div className="texto-intro">
        <h1>Nuestra Historia ❤️</h1>
        <p>Un pequeño recuerdo de nosotros...</p>
      </div>
    </div>
  );
}
