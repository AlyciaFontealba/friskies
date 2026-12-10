import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ChromaGrid from "../../components/ChromaGrid";
import Silk from "../../components/backgrounds/Silk";
import Heatwave from "../../components/backgrounds/Heatwave";
import bg from "../../assets/bg_awards_26.png";

const items = [
  {
    to: '/Awards2026',
    media: (
      <div className="pointer-events-none absolute inset-0">
        <img src={bg} alt="Awards 2026" className="absolute inset-0 w-full h-full object-cover"/>
        <span className="absolute inset-0 z-10 flex items-center justify-center text-5xl font-bold text-white">
          2026
        </span>
      </div>
    ),
    title: 'Awards 2026',
    subtitle: '22 Catégories - 17 Membres Nominés',
    accent: '#c7aa2b'
  }
];

function Awards() {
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

export default Awards;