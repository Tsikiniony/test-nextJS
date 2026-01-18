import { FiArrowDown } from "react-icons/fi";
import Image from "next/image";
import { FiCalendar } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0B0F0E] px-6">
      
      {/* Bloc supérieur avec logo et texte */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10">
        <div
          className="relative flex items-center gap-3 rounded-full border border-[#1C1C1C]/20 bg-[#FFFFFF]
                     px-4 py-3 shadow-[0_18px_48px_rgba(0,0,0,0.32),0_0_20px_rgba(113,221,174,0.4),0_0_40px_rgba(113,221,174,0.2)]
                     overflow-hidden sm:gap-5 sm:px-8 sm:py-4 sm:overflow-visible md:px-10 md:py-5"
          style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
        >
          <Image
            src="/assets/2_Logo_Bulle.png"
            alt="bulle"
            width={48}
            height={48}
          />
          <p
            style={{
              fontWeight: 900,
              textTransform: "uppercase",
              fontSize: "24px",
              color: "#1C1C1C",
              lineHeight: "1.1",
            }}
          >
            CREER UN SITE WEB {"  "}
            <span
              style={{
                textDecoration: "underline",
                textDecorationColor: "#71DDAE",
                textUnderlineOffset: "3px",
                fontWeight: 900,
              }}
            >
              VRAIMENT
            </span>{" "}
            UNIQUE
          </p>
        </div>
      </div>

      {/* Bloc central avec titre principal */}
      <div className="min-h-screen flex items-center justify-center">
        <div className="max-w-5xl text-center space-y-10">
          <h1
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              fontWeight: 800,
              lineHeight: "1.15",
            }}
            className="text-4xl md:text-6xl leading-tight text-white"
          >
            Votre{" "}
            <span style={{ color: "#71DDAE", fontWeight: 900 }}>
              site
            </span>{" "}
            doit{" "}
            <span style={{ color: "#71DDAE", fontWeight: 900 }}>
              donner envie
            </span>{" "}
            de{" "}
            <span style={{ color: "#71DDAE", fontWeight: 900 }}>
              rester
            </span>{" "}
            <span style={{ color: "#71DDAE", fontWeight: 900 }}>
              , pas de
            </span>{" "}
            renvenir{" "}
            en{" "}
            <span style={{ color: "#71DDAE", fontWeight: 900 }}>
              arrière
            </span>
          </h1>

          <p style={{
            fontFamily: "Arial, Helvetica, sans-serif",
            color: "#FFFFFF",
            maxWidth:"48rem",
            margin:"0 auto",
            fontSize:"16px",
          }}
          className="md:text-lg"
          >
            Design moderne, SEO solide, Suivi complet:
            <br className="hidden md:block"/>
            on construit un site qui retient vos visiteurs et vous apporte des résultats.
          </p>

          <div className="flex flex-row items-center justify-center gap-16 pt-10 font-sans"
          style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>

        <button className="relative inline-flex items-center justify-center gap-4 bg-[#71DDAE] text-black px-20 py-10 min-h-[90px] min-w-[240px] rounded-[2rem] font-extrabold text-3xl shadow-lg hover:scale-105 transition-transform">
          <FiCalendar className="w-8 h-8" /> {/* Icône calendrier */}
          Prendre RDV
          <Image
            src="/assets/3_Un_Ptit_Click.png"
            alt="Un p'tit click"
            width={110}
            height={110}
            className="absolute bottom-16 right-16 hidden md:block"
          />
        </button>

        <button className="inline-flex items-center justify-center gap-4 rounded-[2rem] border border-[#71DDAE] bg-[#1C1C1C]/100 backdrop-blur px-16 py-8 min-h-[90px] min-w-[240px] font-extrabold tracking-wide text-[#71DDAE] transition-all duration-200 hover:bg-[#1C1C1C]/70">
  Découvrir nos projets
  <FiArrowDown className="text-3xl" />
</button>

          </div>
        </div>
      </div>
    </section>
  );
}
