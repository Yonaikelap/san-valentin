import { useState, useRef } from "react";
import confetti from "canvas-confetti";
import "../styles/sanvalentin.css";
import fotoEntrar from "../assets/Amor.jpg";
import Carta from "./Carta";
import IntroVideo from "./IntroVideo";

export default function SanValentin() {

  const [entrar, setEntrar] = useState(false);
  const [acepto, setAcepto] = useState(false);
  const [mostrarCarta, setMostrarCarta] = useState(false);
  const [mostrarIntro, setMostrarIntro] = useState(false);

  const btnNoRef = useRef(null);

  const moverBoton = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;

    btnNoRef.current.style.transform =
      `translate(${x}px, ${y}px)`;
  };

  // ✅ 1. MOSTRAR CARTA
  if (mostrarCarta) {
    return <Carta />;
  }

  // ✅ 2. MOSTRAR INTRO VIDEO (ANTES DE ENTRAR)
  if (mostrarIntro && !entrar) {
    return (
      <IntroVideo
        finalizar={() => {
          setMostrarIntro(false);
          setEntrar(true);
        }}
      />
    );
  }

  // ✅ 3. PANTALLA INICIAL
  if (!entrar) {
    return (
      <div className="inicio">
        <h1>❤️ Descubre lo especial que eres para mí ❤️</h1>

        <div className="card-inicio">
          <img
            src={fotoEntrar}
            alt="Foto"
            className="foto-entrar"
          />

          <button
            className="btn-entrar"
            onClick={() => setMostrarIntro(true)}
          >
            Entrar 💖
          </button>
        </div>
      </div>
    );
  }

  // ✅ 4. PANTALLA PREGUNTA
  return (
    <div className="container">
      <div className="hearts"></div>

      <div className={`card ${acepto ? "aceptado" : ""}`}>
        <h1>❤️ Hola Mi Princesa ❤️</h1>

        <p className="mensaje">
          Amor, desde que llegaste a mi vida todo es más bonito.
          ¿Quieres ser mi San Valentín? 🌹
        </p>

        <h2>¿Dirás que sí? 💖</h2>

        <div className="botones">
          <button
            className="btn-si"
            onClick={() => {
              setAcepto(true);
              
              // 🎉 Lanzar confeti
              confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ["#ff4d6d", "#ff758c", "#ffd6e1", "#fff"],
              });

              setTimeout(() => {
                setMostrarCarta(true);
              }, 800);
            }}
          >
            Sí 💖
          </button>

          <button
            ref={btnNoRef}
            className="btn-no"
            onMouseEnter={moverBoton}
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}
