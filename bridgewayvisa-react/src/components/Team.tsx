import { useState } from "react";
import justinePaulBautista from "../assets/Team/JUSTINE PAUL BAUTISTA - CHIEF EXECUTIVE OFFICER.webp";
import neilAndreyAgaza from "../assets/Team/NEIL ANDREY AGAZA - CHIEF OPERATING OFFICER.webp";

import nicoleGarcia from "../assets/Team/NICOLE GARCIA - HR OFFICER.webp";
import kristelJoyLo from "../assets/Team/KRISTEL JOY LO - RECRUITMENT SPECIALIST.webp";
import patriciaIsabelleDeRojas from "../assets/Team/PATRICIA ISABELLE DE ROJAS - MARKETING SPECIALIST.webp";
import jcOcampo from "../assets/Team/JC OCAMPO - ACCOUNTING OFFICER.webp";
import nicoleLabto from "../assets/Team/NICOLE LABTO - FINANCE ASSOCIATE.webp";
import michaelNatada from "../assets/Team/MICHAEL NATADA - MARKETING GENERALIST.webp";

import keithAndrewPonce from "../assets/Team/KEITH ANDREW PONCE - VISA CASE OFFICER.webp";
import johnMichaelLumboy from "../assets/Team/JOHN MICHAEL LUMBOY - VISA CASE OFFICER.webp";

import erikaAlfornon from "../assets/Team/ERIKA ALFORNON - VISA SPECIALIST (TEAM DEDICATION).webp";
import hannahArenza from "../assets/Team/HANNAH ARENZA - VISA SPECIALIST (TEAM ACCOUNTABILITY).webp";
import kateYamoway from "../assets/Team/KATE YAMOWAY - VISA CONSULTANT (TEAM ACCOUNTABILITY).webp";
import daisireeCarlos from "../assets/Team/DAISIREE CARLOS - VISA CONSULTANT (TEAM ACCOUNTABILITY).webp";
import neriChrisButanas from "../assets/Team/NERI CHRIS BUTANAS - VISA CONSULTANT (TEAM ACCOUNTABILITY).webp";

import juliaMarieVentayen from "../assets/Team/JULIA MARIE VENTAYEN - VISA CONSULTANT (TEAM EXCELLENCE).webp";
import kierstineCleoBernaldo from "../assets/Team/KIERSTINE CLEO BERNALDO - VISA CONSULTANT (TEAM EXCELLENCE).webp";
import jemimahSelidio from "../assets/Team/JEMIMAH SELIDIO - VISA SPECIALIST (TEAM EXCELLENCE).webp";
import airaMarieNilay from "../assets/Team/AIRA MARIE NILAY - VISA CONSULTANT (TEAM EXCELLENCE).webp";

import daniellaTan from "../assets/Team/DANIELLA TAN - VISA CASE OFFICER.webp";
import jessicaBracia from "../assets/Team/JESSICA BRACIA - VISA CONSULTANT (TEAM INTEGRITY).webp";
import jannileBaculi from "../assets/Team/JANNILE BACULI - VISA SPECIALIST (TEAM INTEGRITY).webp";
import jasperBalgos from "../assets/Team/JASPER BALGOS - VISA CONSULTANT (TEAM INTEGRITY).webp";
import maryGraceSantos from "../assets/Team/MARY GRACE SANTOS - VISA CONSULTANT (TEAM INTEGRITY).webp";
import mickaelaHerrera from "../assets/Team/MICKAELA HERRERA - VISA CONSULTANT (TEAM INTEGRITY).webp";
import rexonLauzon from "../assets/Team/REXON LAUZON - VISA CONSULTANT (TEAM INTEGRITY).webp";

import katherineComaling from "../assets/Team/KATHERINE COMALING - VISA CONSULTANT (TEAM RESILIENCE).webp";
import kenFrancisco from "../assets/Team/KEN FRANCISCO - VISA CONSULTANT (TEAM RESILIENCE).webp";
import lhoyshRepuela from "../assets/Team/LHOYSH REPUELA - VISA SPECIALIST (TEAM RESILIENCE).webp";

import kiraDelosReyes from "../assets/Team/KIRA DELOS REYES - VISA CONSULTANT (TEAM RESPECT).webp";
import peviSanPedro from "../assets/Team/PEVI SAN PEDRO - VISA CONSULTANT (TEAM RESPECT).webp";
import ricaTolda from "../assets/Team/RICA TOLDA - VISA SPECIALIST (TEAM RESPECT).webp";

import graceHombrebueno from "../assets/Team/GRACE HOMBREBUENO - VISA CONSULTANT (TEAM DEDICATION).webp";
import rachelDaniel from "../assets/Team/RACHEL DANIEL - VISA CONSULTANT (TEAM DEDICATION).webp";

import abigailMesiona from "../assets/Team/ABIGAIL MESIONA - VISA CONSULTANT (TEAM UNITY).webp";
import ellaMaeGuzman from "../assets/Team/ELLA MAE GUZMAN - VISA CONSULTANT (TEAM UNITY).webp";
import rovigenVillar from "../assets/Team/ROVIGEN VILLAR - VISA SPECIALIST (TEAM UNITY).webp";

interface TeamMember {
  name: string;
  role: string;
  team?: string;
  image: string;
  isExecutive?: boolean;
}

const teamMembers: TeamMember[] = [
  // Executive Leadership
  {
    name: "Justine Paul Bautista",
    role: "Chief Executive Officer",
    image: justinePaulBautista,
    isExecutive: true,
  },
  {
    name: "Neil Andrey Agaza",
    role: "Chief Operating Officer",
    image: neilAndreyAgaza,
    isExecutive: true,
  },

  // Administration & Management
  {
    name: "Nicole Garcia",
    role: "HR Officer",
    image: nicoleGarcia,
  },
  {
    name: "Kristel Joy Lo",
    role: "Recruitment Specialist",
    image: kristelJoyLo,
  },
  {
    name: "Patricia Isabelle De Rojas",
    role: "Marketing Specialist",
    image: patriciaIsabelleDeRojas,
  },
  {
    name: "JC Ocampo",
    role: "Accounting Officer",
    image: jcOcampo,
  },
  {
    name: "Nicole Labto",
    role: "Finance Associate",
    image: nicoleLabto,
  },
  {
    name: "Michael Natada",
    role: "Marketing Generalist",
    image: michaelNatada,
  },

  // Visa Operations
  {
    name: "Keith Andrew Ponce",
    role: "Visa Case Officer",
    image: keithAndrewPonce,
  },
  {
    name: "John Michael Lumboy",
    role: "Visa Case Officer",
    image: johnMichaelLumboy,
  },
  {
    name: "Daniella Tan",
    role: "Visa Case Officer",
    image: daniellaTan,
  },

  // Team Accountability
  {
    name: "Kate Yamoway",
    role: "Visa Consultant",
    team: "Team Accountability",
    image: kateYamoway,
  },
  {
    name: "Hannah Arenza",
    role: "Visa Specialist",
    team: "Team Accountability",
    image: hannahArenza,
  },
  {
    name: "Daisiree Carlos",
    role: "Visa Consultant",
    team: "Team Accountability",
    image: daisireeCarlos,
  },
  {
    name: "Neri Chris Butanas",
    role: "Visa Consultant",
    team: "Team Accountability",
    image: neriChrisButanas,
  },

  // Team Excellence
  {
    name: "Julia Marie Ventayen",
    role: "Visa Consultant",
    team: "Team Excellence",
    image: juliaMarieVentayen,
  },
  {
    name: "Kierstine Cleo Bernaldo",
    role: "Visa Consultant",
    team: "Team Excellence",
    image: kierstineCleoBernaldo,
  },
  {
    name: "Jemimah Selidio",
    role: "Visa Specialist",
    team: "Team Excellence",
    image: jemimahSelidio,
  },
  {
    name: "Aira Marie Nilay",
    role: "Visa Consultant",
    team: "Team Excellence",
    image: airaMarieNilay,
  },

  // Team Integrity
  {
    name: "Jessica Bracia",
    role: "Visa Consultant",
    team: "Team Integrity",
    image: jessicaBracia,
  },
  {
    name: "Jannile Baculi",
    role: "Visa Specialist",
    team: "Team Integrity",
    image: jannileBaculi,
  },
  {
    name: "Jasper Balgos",
    role: "Visa Consultant",
    team: "Team Integrity",
    image: jasperBalgos,
  },
  {
    name: "Mary Grace Santos",
    role: "Visa Consultant",
    team: "Team Integrity",
    image: maryGraceSantos,
  },
  {
    name: "Mickaela Herrera",
    role: "Visa Consultant",
    team: "Team Integrity",
    image: mickaelaHerrera,
  },
  {
    name: "Rexon Lauzon",
    role: "Visa Consultant",
    team: "Team Integrity",
    image: rexonLauzon,
  },

  // Team Resilience
  {
    name: "Katherine Comaling",
    role: "Visa Consultant",
    team: "Team Resilience",
    image: katherineComaling,
  },
  {
    name: "Ken Francisco",
    role: "Visa Consultant",
    team: "Team Resilience",
    image: kenFrancisco,
  },
  {
    name: "Lhoysh Repuela",
    role: "Visa Specialist",
    team: "Team Resilience",
    image: lhoyshRepuela,
  },

  // Team Respect
  {
    name: "Kira Delos Reyes",
    role: "Visa Consultant",
    team: "Team Respect",
    image: kiraDelosReyes,
  },
  {
    name: "Pevi San Pedro",
    role: "Visa Consultant",
    team: "Team Respect",
    image: peviSanPedro,
  },
  {
    name: "Rica Tolda",
    role: "Visa Specialist",
    team: "Team Respect",
    image: ricaTolda,
  },

  // Team Dedication
  {
    name: "Erika Alfornon",
    role: "Visa Specialist",
    team: "Team Dedication",
    image: erikaAlfornon,
  },
  {
    name: "Grace Hombrebueno",
    role: "Visa Consultant",
    team: "Team Dedication",
    image: graceHombrebueno,
  },
  {
    name: "Rachel Daniel",
    role: "Visa Consultant",
    team: "Team Dedication",
    image: rachelDaniel,
  },

  // Team Unity
  {
    name: "Abigail Mesiona",
    role: "Visa Consultant",
    team: "Team Unity",
    image: abigailMesiona,
  },
  {
    name: "Ella Mae Guzman",
    role: "Visa Consultant",
    team: "Team Unity",
    image: ellaMaeGuzman,
  },
  {
    name: "Rovigen Villar",
    role: "Visa Specialist",
    team: "Team Unity",
    image: rovigenVillar,
  },
];

export default function Team() {
  const [lightbox, setLightbox] = useState<{
    img: string;
    name: string;
  } | null>(null);

  return (
    <>
      <section
        id="team"
        className="scroll-mt-20 min-h-screen w-full bg-zinc-950 text-white overflow-hidden flex flex-col justify-center items-center py-16 relative border-t border-white/5"
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-900/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-zinc-800/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-red-700 text-center mb-2 tracking-wide pb-12">
            Meet Our Dedicated Team
          </h2>

          <div className="w-full max-h-[75vh] overflow-y-auto pr-2 custom-scrollbar">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-1">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="bg-zinc-900/40 border border-zinc-800 hover:border-red-900/60 rounded-2xl p-4 flex flex-col justify-between backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 cursor-pointer group shadow-lg"
                  onClick={() =>
                    setLightbox({ img: member.image, name: member.name })
                  }
                >
                  <div className="w-full aspect-[3/4] bg-zinc-950 rounded-xl overflow-hidden mb-4 border border-zinc-800/50">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base group-hover:text-red-400 transition-colors line-clamp-1">
                      {member.name}
                    </h3>
                    <p
                      className={`text-xs mt-1 tracking-wide uppercase font-${member.isExecutive ? "semibold" : "medium"} ${member.isExecutive ? "text-red-500" : "text-zinc-400"}`}
                    >
                      {member.role}
                    </p>
                    {member.team && (
                      <p className="text-zinc-500 text-[11px] mt-0.5">
                        {member.team}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-zinc-950/90 z-50 flex items-center justify-center p-4 backdrop-blur-md"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-md w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-3 right-6 text-zinc-400 hover:text-white text-3xl z-50"
              aria-label="Close lightbox"
            >
              &times;
            </button>
            <img
              src={lightbox.img}
              alt={lightbox.name}
              className="w-full rounded-2xl max-h-[70vh] object-contain border border-zinc-800 shadow-2xl"
            />
            <h3 className="text-xl font-bold mt-4 text-white">
              {lightbox.name}
            </h3>
          </div>
        </div>
      )}
    </>
  );
}