import { useEffect, useState } from "react";

import bg1 from "../assets/backgrounds/bg1.png";
import bg2 from "../assets/backgrounds/bg2.png";
import bg3 from "../assets/backgrounds/bg3.png";
import bg4 from "../assets/backgrounds/bg4.png";


const images = [bg1, bg2, bg3,bg4];

function BackgroundLayout({ children }) {
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % images.length);
    }, 12000); // slower = better UX

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="background"
      style={{
        backgroundImage: `url(${images[bgIndex]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className="card">
        {children}
      </div>
    </div>
  );
}

export default BackgroundLayout;
