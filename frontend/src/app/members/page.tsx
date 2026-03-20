"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Footer from "@/components/custom/footer";

type Member = {
  name: string;
  post: string;
  pokemon: string;
  pokemonImage: string;
  memberImage: string;
  category: string;
  year: number;
  title: string; // alchemical title
};

const POKEMON_SPRITES = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

// Alchemical titles mapped to posts
const ALCHEMICAL_TITLE: Record<string, string> = {
  President: "Grand Alchemist",
  "Vice President": "Arcane Chancellor",
  "Secretary": "Keeper of Scrolls",
  "Joint Secretary": "Scroll Warden",
  "Design Head": "Visionary Artificer",
  "Joint Design Head": "Rune Crafter",
  "Technical Head": "Master Transmuter",
  "Joint Technical Head": "Iron Sage",
  "Finance Head": "Gold Keeper",
  "Joint Finance Head": "Silver Steward",
  "PR Head": "Voice of the Realm",
  "Joint PR Head": "Herald's Apprentice",
  "Media & Marketing Head": "Oracle of Influence",
  "Joint Media & Marketing Head": "Echo Weaver",
  "Creative Head": "Mythic Illustrator",
  "Operations/Logistics Head": "Field Marshal",
  "Convener (Event)": "Rite Convener",
  "Convener (Creative)": "Aether Convener",
};

const ALL_MEMBERS: Member[] = [
  {
    year: 3,
    category: "Coordinator",
    name: "Arihant Dogra",
    post: "Secretary",
    pokemon: "Gengar",
    pokemonImage: POKEMON_SPRITES(94),
    memberImage: "/members/third/arihant.png",
    title: ALCHEMICAL_TITLE["Secretary"],
  },
  {
    year: 3,
    category: "Coordinator",
    name: "Akshit Saini",
    post: "Convener (Event)",
    pokemon: "Charizard",
    pokemonImage: POKEMON_SPRITES(6),
    memberImage: "/members/third/akshitsaini.png",
    title: ALCHEMICAL_TITLE["Convener (Event)"],
  },
  {
    year: 3,
    category: "Coordinator",
    name: "Saksham Kashyap",
    post: "Convener (Creative)",
    pokemon: "Dragonite",
    pokemonImage: POKEMON_SPRITES(149),
    memberImage: "/members/third/kashyapsaksham.png",
    title: ALCHEMICAL_TITLE["Convener (Creative)"],
  },
  {
    year: 3,
    category: "Coordinator",
    name: "Yash Sisodia",
    post: "Finance Head",
    pokemon: "Raichu",
    pokemonImage: POKEMON_SPRITES(26),
    memberImage: "/members/third/yashsisodia.webp",
    title: ALCHEMICAL_TITLE["Finance Head"],
  },
  {
    year: 3,
    category: "Coordinator",
    name: "Abhishek Sharma",
    post: "Joint Finance Head",
    pokemon: "Mewtwo",
    pokemonImage: POKEMON_SPRITES(150),
    memberImage: "/members/third/abhishek.png",
    title: ALCHEMICAL_TITLE["Joint Finance Head"],
  },
  {
    year: 3,
    category: "Coordinator",
    name: "Mannat Katna",
    post: "Design Head",
    pokemon: "Clefable",
    pokemonImage: POKEMON_SPRITES(36),
    memberImage: "/members/third/mannat.png",
    title: ALCHEMICAL_TITLE["Design Head"],
  },
  {
    year: 3,
    category: "Coordinator",
    name: "Sonal Dogra",
    post: "PR Head",
    pokemon: "Jigglypuff",
    pokemonImage: POKEMON_SPRITES(39),
    memberImage: "/members/third/sonal.png",
    title: ALCHEMICAL_TITLE["PR Head"],
  },
  {
    year: 3,
    category: "Coordinator",
    name: "Amit Singh Bathyal",
    post: "Joint PR Head",
    pokemon: "Ash's Greninja",
    pokemonImage: POKEMON_SPRITES(10117),
    memberImage: "/members/third/amitsingh.png",
    title: ALCHEMICAL_TITLE["Joint PR Head"],
  },
  {
    year: 3,
    category: "Coordinator",
    name: "Akshit Pathania",
    post: "Technical Head",
    pokemon: "Snorlax",
    pokemonImage: POKEMON_SPRITES(143),
    memberImage: "/members/third/akshitpathania.png",
    title: ALCHEMICAL_TITLE["Technical Head"],
  },
  {
    year: 3,
    category: "Coordinator",
    name: "Ayush Arora",
    post: "Joint Technical Head",
    pokemon: "Electivire",
    pokemonImage: POKEMON_SPRITES(466),
    memberImage: "/members/third/ayusharora.png",
    title: ALCHEMICAL_TITLE["Joint Technical Head"],
  },
  {
    year: 3,
    category: "Coordinator",
    name: "Kanishk Singh",
    post: "Media & Marketing Head",
    pokemon: "Minccino",
    pokemonImage: POKEMON_SPRITES(572),
    memberImage: "/members/third/kanishk.png",
    title: ALCHEMICAL_TITLE["Media & Marketing Head"],
  },
  {
    year: 3,
    category: "Coordinator",
    name: "Siya Sood",
    post: "Creative Head",
    pokemon: "Roserade",
    pokemonImage: POKEMON_SPRITES(407),
    memberImage: "/members/third/siyasood.png",
    title: ALCHEMICAL_TITLE["Creative Head"],
  },
  {
    year: 3,
    category: "Coordinator",
    name: "Naman Srivastava",
    post: "Operations/Logistics Head",
    pokemon: "Pikachu",
    pokemonImage: POKEMON_SPRITES(25),
    memberImage: "/members/third/namansrivastava.png",
    title: ALCHEMICAL_TITLE["Operations/Logistics Head"],
  },
  {
    year: 3,
    category: "Coordinator",
    name: "Ashutosh",
    post: "Joint Media & Marketing Head",
    pokemon: "Haunter",
    pokemonImage: POKEMON_SPRITES(93),
    memberImage: "/members/third/ashutosh.png",
    title: ALCHEMICAL_TITLE["Joint Media & Marketing Head"],
  },
];

const TEAM_TABS = [
  { label: "FINANCE TEAM", value: "FINANCE TEAM" },
  { label: "TECH TEAM", value: "TECH TEAM" },
  { label: "DESIGN TEAM", value: "DESIGN TEAM" },
  { label: "PR TEAM", value: "PR TEAM" },
] as const;

function MemberCard({
  member,
  flipped,
  onFlip,
}: {
  member: Member;
  flipped: boolean;
  onFlip: () => void;
}) {
  return (
    <div
      className="member-card-wrap"
      style={{ display: "inline-block" }}
      onMouseEnter={onFlip}
      onMouseLeave={onFlip}
    >
      <div className={`member-card-inner ${flipped ? "flipped" : ""}`}>
        {/* FRONT */}
        <div className="member-card-front">
          <div className="member-img-wrap">
            <Image
              src={member.memberImage}
              alt={member.name}
              width={160}
              height={200}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top",
              }}
            />
            <div className="member-img-overlay" />
          </div>
          <div className="member-card-label">
            <p className="member-name">{member.name}</p>
            <p className="member-post">{member.post}</p>
          </div>
          {/* corner ornaments */}
          <span className="corner tl" />
          <span className="corner tr" />
          <span className="corner bl" />
          <span className="corner br" />
        </div>

        {/* BACK */}
        <div className="member-card-back">
          <div className="card-back-glow" />
          <div className="pokemon-wrap">
            <Image
              src={member.pokemonImage}
              alt={member.pokemon}
              width={110}
              height={110}
              style={{
                width: 110,
                height: 110,
                objectFit: "contain",
                filter: "drop-shadow(0 0 12px rgba(231,186,128,0.6))",
              }}
            />
          </div>
          <p className="back-title">{member.title}</p>
          <p className="back-name">{member.name}</p>
          <div className="back-divider" />
          <p className="back-pokemon">Familiar: {member.pokemon}</p>
          <span className="corner tl" />
          <span className="corner tr" />
          <span className="corner bl" />
          <span className="corner br" />
        </div>
      </div>
    </div>
  );
}

export default function MembersPage() {
  const [activeTeam, setActiveTeam] = useState<
    (typeof TEAM_TABS)[number]["value"] | null
  >(null);
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);
  const [mouse, setMouse] = useState({ x: -999, y: -999 });
  const pageRef = useRef<HTMLDivElement>(null);

  const getTeam = (post: string) => {
    if (/(Finance)/i.test(post)) return "FINANCE TEAM" as const;
    if (/(Design|Creative|Convener \(Creative\))/i.test(post)) {
      return "DESIGN TEAM" as const;
    }
    if (/(PR|Media|Marketing)/i.test(post)) return "PR TEAM" as const;
    return "TECH TEAM" as const;
  };

  const isDefaultViewMember = (m: Member) =>
    m.post === "Secretary" ||
    /Convener/.test(m.post) ||
    m.name === "Naman Srivastava";

  const filtered = ALL_MEMBERS.filter((m) => {
    if (m.year !== 3) return false;

    if (activeTeam) {
      return getTeam(m.post) === activeTeam && !isDefaultViewMember(m);
    }

    // Default view when no tab is selected.
    return isDefaultViewMember(m);
  });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMouse({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  // Close card on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".member-card-wrap")) setFlippedIndex(null);
    };
    window.addEventListener("click", handler);
    return () => window.removeEventListener("click", handler);
  }, []);

  // Reset flipped when tab changes
  useEffect(() => {
    setFlippedIndex(null);
  }, [activeTeam]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;600;700;800&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=DM+Sans:wght@300;400;500&display=swap');

        * { cursor: none !important; }

        .members-page {
          min-height: 100vh;
          width: 100%;
          background: #080501;
          padding: 80px 80px 120px;
          box-sizing: border-box;
          position: relative;
          overflow-x: hidden;
        }

        /* ── Fire cursor ── */
.fire-cursor {
  position: fixed;
  pointer-events: none;
  z-index: 9999;
  /* Remove transform from here */
  transition: none;
}

.fire-glow {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: radial-gradient(circle,
    rgba(255,140,0,0.18) 0%,
    rgba(255,80,0,0.10) 30%,
    rgba(180,60,0,0.05) 60%,
    transparent 85%
  );
  filter: blur(8px);
  animation: fire-flicker 0.8s ease-in-out infinite alternate;
  /* Offset the glow so its center aligns with cursor position */
  transform: translate(-50%, -50%);
  position: absolute;
  top: 0;
  left: 0;
}

.fire-core {
  position: absolute;
  top: 0;
  left: 0;
  width: 10px;
  height: 14px;
  background: radial-gradient(ellipse, #fff8e1 0%, #ffb300 40%, transparent 80%);
  border-radius: 50% 50% 30% 30%;
  filter: blur(2px);
  animation: fire-flicker 0.4s ease-in-out infinite alternate;
}
        @keyframes fire-flicker {
          0%   { opacity: 0.85; transform: translate(-50%, -60%) scaleX(0.95) scaleY(1); }
          100% { opacity: 1;    transform: translate(-50%, -65%) scaleX(1.05) scaleY(1.08); }
        }

        /* ── Page header ── */
        .page-header {
          text-align: center;
          margin-bottom: 3.5rem;
          position: relative;
          z-index: 10;
        }
        .page-eyebrow {
          font-family: 'DM Sans', sans-serif;
          font-size: 10px;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: rgba(231,186,128,0.45);
          margin: 0 0 0.75rem;
        }
        .page-title {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(3rem, 6vw, 5rem);
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #E7BA80;
          margin: 0;
          line-height: 1;
          text-shadow: 0 0 40px rgba(231,186,128,0.2);
        }
        .page-rule {
          width: 80px; height: 1px;
          background: linear-gradient(to right, transparent, #b47c3c, transparent);
          margin: 1rem auto 0;
        }

        /* ── Year tabs ── */
        .year-tabs {
          display: flex;
          justify-content: center;
          gap: 0;
          margin-bottom: 3rem;
          position: relative;
          z-index: 10;
          border: 1px solid rgba(180,124,60,0.2);
          border-radius: 3px;
          width: fit-content;
          margin-left: auto;
          margin-right: auto;
          overflow: hidden;
        }
        .year-tab {
          padding: 0.6rem 1.75rem;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(231,186,128,0.45);
          background: transparent;
          border: none;
          border-right: 1px solid rgba(180,124,60,0.2);
          cursor: pointer !important;
          transition: color 0.25s, background 0.25s;
        }
        .year-tab:last-child { border-right: none; }
        .year-tab.active {
          color: #0a0703;
          background: #b47c3c;
        }
        .year-tab:not(.active):hover { color: #E7BA80; background: rgba(180,124,60,0.08); }

        /* ── Scroll grid ── */
        .members-scroll {
          position: relative;
          z-index: 10;
          display: flex;
          flex-wrap: wrap;
          gap: 1.5rem 2rem;
          justify-content: center;
          align-items: flex-start;
          padding: 2rem 4rem;
        }

        /* ── Card ── */
        .member-card-wrap {
          cursor: pointer !important;
          flex-shrink: 0;
          perspective: 1000px;
        }
        .member-card-inner {
          width: 160px;
          height: 230px;
          position: relative;
          transform-style: preserve-3d;
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .member-card-inner.flipped { transform: rotateY(180deg); }

        .member-card-front,
        .member-card-back {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          border-radius: 6px;
          overflow: hidden;
          border: 1px solid rgba(180,124,60,0.25);
          background: #0e0b06;
          transition: border-color 0.3s, box-shadow 0.3s;
        }
        .member-card-wrap:hover .member-card-front,
        .member-card-wrap:hover .member-card-back {
          border-color: rgba(231,186,128,0.7);
          box-shadow:
            0 0 20px rgba(255,120,0,0.25),
            0 0 40px rgba(255,80,0,0.12),
            inset 0 0 20px rgba(231,186,128,0.04);
        }

        .member-card-back { transform: rotateY(180deg); }

        /* Front */
        .member-img-wrap {
          width: 100%; height: 170px;
          position: relative; overflow: hidden;
        }
        .member-img-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, transparent 40%, #0e0b06 100%);
        }
        .member-card-label {
          padding: 0.4rem 0.6rem 0.5rem;
        }
        .member-name {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.95rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: #f0e8d6;
          margin: 0;
          text-transform: uppercase;
          line-height: 1.1;
        }
        .member-post {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.65rem;
          color: rgba(231,186,128,0.55);
          margin: 2px 0 0;
          letter-spacing: 0.04em;
        }

        /* Back */
        .card-back-glow {
          position: absolute; inset: 0;
          background: radial-gradient(ellipse at 50% 30%, rgba(180,124,60,0.12) 0%, transparent 70%);
          pointer-events: none;
        }
        .pokemon-wrap {
          display: flex;
          justify-content: center;
          padding-top: 1rem;
        }
        .back-title {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-size: 0.75rem;
          color: #b47c3c;
          text-align: center;
          margin: 0.5rem 0 0;
          letter-spacing: 0.06em;
          padding: 0 0.5rem;
        }
        .back-name {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #f0e8d6;
          text-align: center;
          margin: 0.25rem 0 0;
        }
        .back-divider {
          width: 40px; height: 1px;
          background: linear-gradient(to right, transparent, rgba(180,124,60,0.5), transparent);
          margin: 0.5rem auto;
        }
        .back-pokemon {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.65rem;
          color: rgba(231,186,128,0.5);
          text-align: center;
          margin: 0;
          letter-spacing: 0.06em;
        }

        /* Corner ornaments */
        .corner {
          position: absolute;
          width: 8px; height: 8px;
          pointer-events: none;
        }
        .corner.tl { top: 4px;  left: 4px;  border-top: 1px solid rgba(180,124,60,0.6); border-left: 1px solid rgba(180,124,60,0.6); }
        .corner.tr { top: 4px;  right: 4px; border-top: 1px solid rgba(180,124,60,0.6); border-right: 1px solid rgba(180,124,60,0.6); }
        .corner.bl { bottom: 4px; left: 4px;  border-bottom: 1px solid rgba(180,124,60,0.6); border-left: 1px solid rgba(180,124,60,0.6); }
        .corner.br { bottom: 4px; right: 4px; border-bottom: 1px solid rgba(180,124,60,0.6); border-right: 1px solid rgba(180,124,60,0.6); }

        /* ── Ambient particles ── */
        @keyframes drift {
          0%   { transform: translateY(0)   translateX(0)   opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 0.6; }
          100% { transform: translateY(-80px) translateX(12px); opacity: 0; }
        }
        .ember {
          position: fixed;
          width: 3px; height: 3px;
          border-radius: 50%;
          background: #ffb300;
          pointer-events: none;
          z-index: 9998;
          animation: drift linear infinite;
        }

        /* ── Section label ── */
        .section-label {
          text-align: center;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: rgba(180,124,60,0.3);
          margin-bottom: 1rem;
          position: relative;
          z-index: 10;
        }

        @media (max-width: 768px) {
          .members-page { padding: 80px 16px 100px; }
          .members-scroll { padding: 1rem 0.5rem; gap: 1rem; }
          .year-tab { padding: 0.5rem 1rem; font-size: 0.75rem; }
        }
      `}</style>

      <div
        className="fire-cursor"
        style={{ left: `${mouse.x}px`, top: `${mouse.y}px` }}
      >
        <div className="fire-glow" />
        <div className="fire-core" />
      </div>

      {/* Ambient embers */}
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="ember"
          style={{
            left: `${10 + ((i * 9) % 85)}%`,
            bottom: `${(i * 13) % 60}%`,
            animationDuration: `${3 + (i % 4)}s`,
            animationDelay: `${(i * 0.7) % 4}s`,
            opacity: 0,
            width: i % 3 === 0 ? 2 : 3,
            height: i % 3 === 0 ? 2 : 3,
            background: i % 2 === 0 ? "#ffb300" : "#ff6600",
          }}
        />
      ))}

      <div className="members-page" ref={pageRef}>
        {/* Background radial */}
        <div
          style={{
            position: "fixed",
            inset: 0,
            pointerEvents: "none",
            zIndex: 0,
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(100,50,0,0.3) 0%, transparent 70%)",
          }}
        />

        {/* Header */}
        <div className="page-header">
          <h1 className="page-title">The Alchemists</h1>
          <div className="page-rule" />
        </div>

        {/* Team tabs */}
        <div className="year-tabs">
          {TEAM_TABS.map((tab) => (
            <button
              key={tab.value}
              className={`year-tab ${activeTeam === tab.value ? "active" : ""}`}
              onClick={() =>
                setActiveTeam((prev) => (prev === tab.value ? null : tab.value))
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        <p className="section-label">
          {activeTeam
            ? "Click any card to reveal their alchemical identity"
            : " Click a team tab to filter"}
        </p>

        {/* Members grid */}
        <div className="members-scroll">
          {filtered.map((member, i) => (
            <MemberCard
              key={`${member.name}-${activeTeam}`}
              member={member}
              flipped={flippedIndex === i}
              onFlip={() => setFlippedIndex(flippedIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
