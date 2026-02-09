import { useRef, useEffect } from "react";
import SanValentin from "./components/SanValentin";

function App() {
  const audioRef = useRef(null);

  useEffect(() => {
    const playAudio = () => {
      if (audioRef.current) {
        audioRef.current.play().catch(() => {});
      }
    };

    // Intenta reproducir con el primer clic
    document.addEventListener("click", playAudio, { once: true });

    return () => document.removeEventListener("click", playAudio);
  }, []);

  return (
    <>
      {/* Música de fondo local */}
      <audio
        ref={audioRef}
        loop
        src="/music/musica.mp3"
      ></audio>

      <SanValentin />
    </>
  );
}

export default App;
