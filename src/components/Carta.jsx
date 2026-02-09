import { useState } from "react";
import "../styles/sanvalentin.css";

export default function Carta() {
  const [volver, setVolver] = useState(false);

  if (volver) {
    window.location.reload();
  }

  return (
    <div className="carta-container">
      <div className="carta-card">
        <h1>💌 Para Ti 💌</h1>
<p>
  Mi niña hermosa 💖,
  <br /><br />
  Faltan solo 6 días para nuestro San Valentín, y no puedo esperar 
  a celebrarlo contigo. Cada día que comparto a tu lado se siente 
  especial, y saber que viene esa fecha nos hace ilusión a los dos ✨.
  <br /><br />
  Desde que llegaste a mi vida, todo es más bonito. Tu sonrisa 
  ilumina mis días, tu cariño me hace sentir el hombre más afortunado, 
  y cada momento contigo se convierte en un recuerdo que atesoro 🌹.
  <br /><br />
  Quiero que sepas que eres increíblemente importante para mí. 
  No solo en San Valentín, sino cada día de mi vida. Contigo quiero 
  crear más momentos, más sonrisas, más aventuras y construir un 
  futuro hermoso juntos ❤️.
  <br /><br />
  Estos 6 días que faltan serán los más largos de mi vida esperando 
  ese 14 de febrero para celebrarte como se merece, mi princesa 💌.
  <br /><br />
  Te amo muchísimo 💕  
  Feliz pre San Valentín ❤️
</p>
<h2 className="final">❤️ Gracias por existir ❤️</h2>

<button 
  className="btn-volver"
  onClick={() => setVolver(true)}
  style={{ marginTop: "20px" }}
>
  🔄 Volver
</button>
      </div>
    </div>
  );
}
