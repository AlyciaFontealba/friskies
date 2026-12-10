import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ChromaGrid from "../../components/ChromaGrid";
import Silk from "../../components/backgrounds/Silk";
import Heatwave from "../../components/backgrounds/Heatwave";

const items = [
  {
    to: '/Flashback2025',
    media: (
      <div className="pointer-events-none absolute inset-0">
        <Silk opacity={0.8} noiseIntensity={1} />
        <span className="absolute inset-0 z-10 flex items-center justify-center text-5xl font-bold text-white">
          2025
        </span>
      </div>
    ),
    title: 'FlashBack 2025',
    subtitle: 'Du 1er janvier au 30 novembre 2025',
    accent: '#016630'
  },
  {
    to: '/TravauxFlashback',
    media: (
      <div className="pointer-events-none absolute inset-0">
        <Heatwave
          colors={['#9c3a4a', '#d98eea', '#8254b7', '#eae2d2', '#c9ddb8']}
          stretch={1.3}
          fill={0.3}
          sharpness={0.9}
          haze={0.4}
          speed={0.9}
          grain={0.1}
          mouseStrength={0.5}
          mouseInteraction={false}
        />
        <span className="absolute inset-0 z-10 flex items-center justify-center text-5xl font-bold text-white">
          2026
        </span>
      </div>
    ),
    title: 'FlashBack 2026',
    subtitle: 'Du 1er janvier au 31 décembre 2026',
    accent: '#9c3a4a'
  }
];

function Flashback() {
  return (
    <>
    <body className="bg-stone-950">
      <Header/>
      <div className="p-[3%]">
        <ChromaGrid items={items} columns={3} radius={260}
            reveal="card"
            damping={0.5}
            fadeOut={0.5}
            dim={0.1}
            glow={0.8}
        />
      </div>
      <Footer/>
    </body>
    </>
  );
}

export default Flashback;