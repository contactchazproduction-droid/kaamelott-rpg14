// Illustrations SVG maison par lieu — zéro dépendance réseau, style gravure médiévale
const ART = {
  table_ronde: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#1a1208"/>
    <rect x="60" y="40" width="280" height="90" rx="6" fill="#2a1d10"/>
    <ellipse cx="200" cy="130" rx="150" ry="40" fill="#3a2818" stroke="#5a4028" stroke-width="3"/>
    <ellipse cx="200" cy="125" rx="120" ry="30" fill="#2a1d10"/>
    <rect x="190" y="20" width="20" height="40" fill="#8B6914"/>
    <circle cx="200" cy="15" r="12" fill="#D4A843"/>
    <rect x="100" y="70" width="14" height="60" fill="#4a3520"/><circle cx="107" cy="65" r="9" fill="#c8a87a"/>
    <rect x="180" y="65" width="14" height="65" fill="#4a3520"/><circle cx="187" cy="60" r="9" fill="#c8a87a"/>
    <rect x="260" y="70" width="14" height="60" fill="#4a3520"/><circle cx="267" cy="65" r="9" fill="#c8a87a"/>
    <text x="200" y="185" text-anchor="middle" fill="#5a4028" font-size="13" font-family="serif" font-style="italic">La Table Ronde</text>
  </svg>`,
  route: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="120" fill="#2a2438"/>
    <rect y="120" width="400" height="80" fill="#3a3018"/>
    <circle cx="330" cy="45" r="22" fill="#D4A843" opacity="0.8"/>
    <polygon points="200,120 160,200 240,200" fill="#4a3d20"/>
    <polygon points="200,120 185,200 215,200" fill="#5a4d28"/>
    <polygon points="60,90 80,120 40,120" fill="#1a3a1a"/>
    <polygon points="100,70 125,120 75,120" fill="#1a4a1a"/>
    <polygon points="320,80 345,120 295,120" fill="#1a3a1a"/>
    <rect x="150" y="60" width="6" height="60" fill="#2a1d10"/>
    <rect x="135" y="58" width="36" height="14" fill="#4a3520"/>
    <text x="200" y="190" text-anchor="middle" fill="#7a6035" font-size="12" font-family="serif" font-style="italic">La Route</text>
  </svg>`,
  foret: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#0a1a0f"/>
    <polygon points="80,200 110,60 140,200" fill="#143a1f"/>
    <polygon points="60,200 90,90 120,200" fill="#1a4a28"/>
    <polygon points="260,200 290,50 320,200" fill="#143a1f"/>
    <polygon points="290,200 320,85 350,200" fill="#1a4a28"/>
    <polygon points="170,200 200,40 230,200" fill="#0f2e18"/>
    <rect x="195" y="120" width="10" height="80" fill="#2a1d10"/>
    <circle cx="150" cy="90" r="3" fill="#D4A843" opacity="0.7"/>
    <circle cx="250" cy="70" r="3" fill="#D4A843" opacity="0.5"/>
    <circle cx="200" cy="110" r="3" fill="#D4A843" opacity="0.6"/>
    <text x="200" y="190" text-anchor="middle" fill="#3a6a45" font-size="12" font-family="serif" font-style="italic">La Forêt de Brocéliande</text>
  </svg>`,
  lac: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="110" fill="#1a2a3a"/>
    <rect y="110" width="400" height="90" fill="#1d3a4a"/>
    <circle cx="200" cy="50" r="26" fill="#D4A843" opacity="0.6"/>
    <ellipse cx="200" cy="115" rx="180" ry="14" fill="#2a4a5a" opacity="0.6"/>
    <rect x="190" y="80" width="6" height="55" fill="#c0c0c0"/>
    <polygon points="193,70 186,82 200,82" fill="#e0e0e0"/>
    <ellipse cx="193" cy="135" rx="18" ry="6" fill="#3a5a6a"/>
    <line x1="120" y1="140" x2="280" y2="140" stroke="#2a4a5a" stroke-width="2" opacity="0.5"/>
    <line x1="100" y1="160" x2="300" y2="160" stroke="#2a4a5a" stroke-width="2" opacity="0.4"/>
    <text x="200" y="190" text-anchor="middle" fill="#5a7a8a" font-size="12" font-family="serif" font-style="italic">Le Lac Sacré</text>
  </svg>`,
  grotte: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#0a0808"/>
    <ellipse cx="200" cy="100" rx="130" ry="90" fill="#1a1512"/>
    <ellipse cx="200" cy="100" rx="90" ry="65" fill="#0d0a08"/>
    <polygon points="160,55 175,30 190,55" fill="#2a2018"/>
    <polygon points="210,55 225,32 240,55" fill="#2a2018"/>
    <polygon points="160,145 175,170 190,145" fill="#2a2018"/>
    <rect x="192" y="85" width="16" height="24" rx="3" fill="#D4A843"/>
    <ellipse cx="200" cy="80" rx="14" ry="6" fill="#FFD700" opacity="0.8"/>
    <circle cx="200" cy="100" r="40" fill="#D4A843" opacity="0.1"/>
    <text x="200" y="190" text-anchor="middle" fill="#5a4a35" font-size="12" font-family="serif" font-style="italic">La Grotte du Graal</text>
  </svg>`,
  village: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="130" fill="#3a4a5a"/>
    <rect y="130" width="400" height="70" fill="#4a3d28"/>
    <rect x="50" y="80" width="70" height="50" fill="#5a4530"/>
    <polygon points="45,80 85,50 125,80" fill="#7a2518"/>
    <rect x="70" y="100" width="20" height="30" fill="#2a1d10"/>
    <rect x="160" y="70" width="80" height="60" fill="#5a4530"/>
    <polygon points="155,70 200,40 245,70" fill="#7a2518"/>
    <rect x="190" y="95" width="22" height="35" fill="#2a1d10"/>
    <rect x="280" y="85" width="70" height="45" fill="#5a4530"/>
    <polygon points="275,85 315,55 355,85" fill="#7a2518"/>
    <circle cx="330" cy="40" r="18" fill="#D4A843" opacity="0.7"/>
    <text x="200" y="190" text-anchor="middle" fill="#8a7050" font-size="12" font-family="serif" font-style="italic">Le Village</text>
  </svg>`,
  taverne: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#2a1d12"/>
    <rect x="40" y="60" width="320" height="110" fill="#3a2818"/>
    <rect x="60" y="90" width="280" height="80" fill="#2a1d10"/>
    <rect x="80" y="110" width="240" height="14" fill="#4a3520"/>
    <ellipse cx="140" cy="105" rx="14" ry="18" fill="#6a4a28"/>
    <rect x="133" y="95" width="14" height="6" fill="#D4A843" opacity="0.6"/>
    <ellipse cx="260" cy="105" rx="14" ry="18" fill="#6a4a28"/>
    <circle cx="200" cy="50" r="16" fill="#8B6914"/>
    <circle cx="200" cy="50" r="10" fill="#D4A843" opacity="0.7"/>
    <text x="200" y="80" text-anchor="middle" fill="#7a5a30" font-size="11" font-family="serif" font-style="italic">Le Sanglier Triste</text>
    <text x="200" y="190" text-anchor="middle" fill="#7a6035" font-size="12" font-family="serif" font-style="italic">La Taverne</text>
  </svg>`,
  montagne: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#2a3344"/>
    <polygon points="0,200 120,60 240,200" fill="#3a4456"/>
    <polygon points="120,60 100,90 140,90" fill="#e8e8f0"/>
    <polygon points="160,200 280,40 400,200" fill="#2e3849"/>
    <polygon points="280,40 258,75 302,75" fill="#e8e8f0"/>
    <circle cx="340" cy="50" r="20" fill="#D4A843" opacity="0.6"/>
    <text x="200" y="190" text-anchor="middle" fill="#6a7488" font-size="12" font-family="serif" font-style="italic">La Montagne</text>
  </svg>`,
  sanctuaire: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#1a0a2a"/>
    <rect x="60" y="40" width="20" height="130" fill="#2a1d3a"/>
    <rect x="150" y="40" width="20" height="130" fill="#2a1d3a"/>
    <rect x="230" y="40" width="20" height="130" fill="#2a1d3a"/>
    <rect x="320" y="40" width="20" height="130" fill="#2a1d3a"/>
    <circle cx="200" cy="90" r="40" fill="#D4A843" opacity="0.15"/>
    <circle cx="200" cy="90" r="25" fill="#D4A843" opacity="0.3"/>
    <rect x="192" y="78" width="16" height="26" rx="3" fill="#FFD700"/>
    <ellipse cx="200" cy="74" rx="14" ry="6" fill="#FFD700"/>
    <text x="200" y="190" text-anchor="middle" fill="#7a5a9a" font-size="12" font-family="serif" font-style="italic">Le Sanctuaire</text>
  </svg>`,
  leodagan: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#1a1612"/>
    <rect x="80" y="60" width="240" height="110" fill="#2a2420"/>
    <rect x="80" y="50" width="40" height="120" fill="#3a3026"/>
    <rect x="280" y="50" width="40" height="120" fill="#3a3026"/>
    <polygon points="80,50 100,30 120,50" fill="#3a3026"/>
    <polygon points="280,50 300,30 320,50" fill="#3a3026"/>
    <rect x="180" y="90" width="40" height="80" fill="#1a1410"/>
    <rect x="100" y="80" width="16" height="24" fill="#1a1410"/>
    <rect x="284" y="80" width="16" height="24" fill="#1a1410"/>
    <text x="200" y="190" text-anchor="middle" fill="#6a5d4a" font-size="12" font-family="serif" font-style="italic">Les Terres de Léodagan</text>
  </svg>`,
  village_hante: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#0a0a14"/>
    <rect x="60" y="80" width="70" height="60" fill="#1a1a24" transform="skewX(-3)"/>
    <polygon points="55,80 95,55 135,80" fill="#14141c"/>
    <rect x="260" y="75" width="70" height="65" fill="#1a1a24" transform="skewX(2)"/>
    <polygon points="255,75 295,48 335,75" fill="#14141c"/>
    <rect x="85" y="105" width="18" height="35" fill="#000"/>
    <rect x="285" y="100" width="18" height="40" fill="#000"/>
    <circle cx="200" cy="90" r="22" fill="#88aacc" opacity="0.25"/>
    <ellipse cx="200" cy="90" rx="12" ry="20" fill="#aaccee" opacity="0.4"/>
    <circle cx="195" cy="82" r="2.5" fill="#000"/><circle cx="205" cy="82" r="2.5" fill="#000"/>
    <text x="200" y="190" text-anchor="middle" fill="#4a4a6a" font-size="12" font-family="serif" font-style="italic">Le Village Hanté</text>
  </svg>`,
  arene: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="130" fill="#3a4a2a"/>
    <rect y="130" width="400" height="70" fill="#5a4a28"/>
    <ellipse cx="200" cy="150" rx="160" ry="35" fill="#6a5530"/>
    <ellipse cx="200" cy="148" rx="130" ry="26" fill="#7a6538"/>
    <rect x="70" y="70" width="8" height="60" fill="#4a3520"/>
    <polygon points="74,70 74,55 95,62" fill="#C0392B"/>
    <rect x="322" y="70" width="8" height="60" fill="#4a3520"/>
    <polygon points="326,70 326,55 305,62" fill="#1a6b8a"/>
    <text x="200" y="190" text-anchor="middle" fill="#8a7548" font-size="12" font-family="serif" font-style="italic">L'Arène du Tournoi</text>
  </svg>`,
  sav: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#1a1d24"/>
    <rect x="60" y="50" width="280" height="120" fill="#2a2d36"/>
    <rect x="80" y="70" width="240" height="50" fill="#1a1d24"/>
    <rect x="90" y="80" width="60" height="32" fill="#3a3d48"/>
    <text x="120" y="100" text-anchor="middle" fill="#D4A843" font-size="10" font-family="monospace">N°847</text>
    <rect x="170" y="80" width="140" height="32" fill="#2a2d36"/>
    <text x="240" y="100" text-anchor="middle" fill="#7a8090" font-size="9" font-family="serif">GUICHET 7</text>
    <circle cx="280" cy="55" r="10" fill="#D4A843" opacity="0.5"/>
    <polygon points="280,48 282,53 287,53 283,56 285,61 280,58 275,61 277,56 273,53 278,53" fill="#FFD700" opacity="0.7"/>
    <text x="200" y="155" text-anchor="middle" fill="#5a6070" font-size="11" font-family="serif" font-style="italic">Service Après-Vente des Objets Sacrés</text>
  </svg>`,
  caverne_rouge: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#2a0a08"/>
    <ellipse cx="200" cy="100" rx="140" ry="95" fill="#3a1210"/>
    <ellipse cx="200" cy="105" rx="100" ry="68" fill="#1a0806"/>
    <ellipse cx="200" cy="140" rx="90" ry="20" fill="#D4A843" opacity="0.3"/>
    <circle cx="160" cy="140" r="6" fill="#FFD700" opacity="0.7"/>
    <circle cx="190" cy="148" r="5" fill="#FFD700" opacity="0.6"/>
    <circle cx="225" cy="142" r="7" fill="#FFD700" opacity="0.8"/>
    <circle cx="250" cy="150" r="4" fill="#FFD700" opacity="0.5"/>
    <ellipse cx="240" cy="90" rx="28" ry="20" fill="#2a4a1a"/>
    <circle cx="230" cy="85" r="4" fill="#F0C040"/><circle cx="250" cy="85" r="4" fill="#F0C040"/>
    <circle cx="230" cy="85" r="1.5" fill="#000"/><circle cx="250" cy="85" r="1.5" fill="#000"/>
    <polygon points="225,75 230,68 235,75" fill="#2a4a1a"/>
    <polygon points="245,75 250,68 255,75" fill="#2a4a1a"/>
    <text x="200" y="190" text-anchor="middle" fill="#8a4a3a" font-size="11" font-family="serif" font-style="italic">La Caverne Rouge</text>
  </svg>`,
  default: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#1a1208"/>
    <circle cx="200" cy="90" r="40" fill="#D4A843" opacity="0.15"/>
    <polygon points="200,55 210,80 237,80 215,97 223,123 200,108 177,123 185,97 163,80 190,80" fill="#D4A843" opacity="0.5"/>
    <text x="200" y="190" text-anchor="middle" fill="#5a4028" font-size="12" font-family="serif" font-style="italic">Camelot</text>
  </svg>`,
};

// Mappe un sceneId/lieu vers une illustration
export function getSceneArt(sceneId, lieu = "") {
  const s = (sceneId + " " + lieu).toLowerCase();
  if (s.includes("table ronde") || sceneId === "intro" || sceneId.includes("graal_quoi") || sceneId.includes("dors") || sceneId.includes("lancelot") || sceneId.includes("guen") || sceneId.includes("blaise") || sceneId.includes("conseils") || sceneId === "retour_kaamelott") return ART.table_ronde;
  if (s.includes("route") || sceneId === "depart") return ART.route;
  if (s.includes("forêt") || s.includes("foret") || s.includes("druide")) return ART.foret;
  if (s.includes("lac") || s.includes("dame")) return ART.lac;
  if (s.includes("sanctuaire") || sceneId.includes("boss") || sceneId.includes("graal_final")) return ART.sanctuaire;
  if (s.includes("grotte") || s.includes("gardien") || s.includes("merlin")) return ART.grotte;
  if (s.includes("taverne") || s.includes("demetra") || s.includes("cervoise") || s.includes("bourre") || s.includes("homme_cape") || s.includes("ennuis")) return ART.taverne;
  if (s.includes("arène") || s.includes("arene") || s.includes("tournoi")) return ART.arene;
  if (s.includes("village abandonné") || s.includes("hanté") || s.includes("spectre") || s.includes("gloomsbury")) return ART.village_hante;
  if (s.includes("village") || s.includes("vieille") || s.includes("forge") || s.includes("marchand") || s.includes("bohort")) return ART.village;
  if (s.includes("montagne") || s.includes("ermite") || s.includes("sommet")) return ART.montagne;
  if (s.includes("sav") || s.includes("guichet") || s.includes("vallée des échos") || s.includes("écho") || sceneId.includes("ch2_sav") || sceneId.includes("ch2_guichet") || sceneId.includes("ch2_attente") || sceneId.includes("ch2_negocier") || sceneId.includes("ch2_charme") || sceneId.includes("ch2_diagnostic") || sceneId.includes("ch2_retour")) return ART.sav;
  if (s.includes("caverne rouge") || s.includes("dragon") || sceneId.includes("ch2_dragon")) return ART.caverne_rouge;
  if (s.includes("léodagan") || s.includes("leodagan")) return ART.leodagan;
  return ART.default;
}
