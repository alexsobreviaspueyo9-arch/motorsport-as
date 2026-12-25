// Perfil del Lotus 79 (1978), el F1 que popularizó el efecto suelo con pontones-ala y faldones. Dibujado para la portada del curso (sin logos).
export const F1_CAR_SVG = `<svg class="f1car" role="img" aria-label="Perfil del Lotus 79 de 1978, el coche de efecto suelo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 362" fill="none" stroke-linejoin="round" stroke-linecap="round">
  <defs>
    <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4b4f57"/><stop offset="0.12" stop-color="#23262b"/><stop offset="0.55" stop-color="#0e0f11"/><stop offset="1" stop-color="#050506"/>
    </linearGradient>
    <linearGradient id="bdside" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2a2d33"/><stop offset="0.2" stop-color="#121316"/><stop offset="0.85" stop-color="#08090a"/><stop offset="1" stop-color="#1c1e22"/>
    </linearGradient>
    <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="tyr" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0.62" stop-color="#2b2e33"/><stop offset="0.8" stop-color="#1a1c20"/><stop offset="0.93" stop-color="#101114"/><stop offset="1" stop-color="#050506"/>
    </radialGradient>
    <radialGradient id="gold" cx="0.4" cy="0.35" r="0.75">
      <stop offset="0" stop-color="#f6e2a2"/><stop offset="0.45" stop-color="#d1aa52"/><stop offset="0.8" stop-color="#9a7530"/><stop offset="1" stop-color="#6b4f1c"/>
    </radialGradient>
    <radialGradient id="dish" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#3b2c0e"/><stop offset="0.5" stop-color="#7d5f22"/><stop offset="1" stop-color="#b89140"/>
    </radialGradient>
    <linearGradient id="visor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe0ee"/><stop offset="1" stop-color="#6d8396"/></linearGradient>
    <g id="wheel">
      <circle r="1" fill="url(#tyr)"/>
      <circle r="0.93" stroke="#000" stroke-width="0.012"/>
      <circle r="0.78" stroke="#3d4148" stroke-width="0.02"/>
      <circle r="0.6" fill="url(#gold)" stroke="#4a3610" stroke-width="0.02"/>
      <circle r="0.46" fill="url(#dish)"/>
      <circle r="0.46" stroke="#e9cf86" stroke-width="0.015" stroke-opacity=".7"/>
      <circle r="0.14" fill="#c9a24a" stroke="#3b2c0e" stroke-width="0.02"/>
      <circle r="0.06" fill="#2b2010"/>
      <path d="M-0.7 -0.62 A0.94 0.94 0 0 1 0.55 -0.78" stroke="#fff" stroke-opacity=".12" stroke-width="0.05"/>
    </g>
  </defs>

  <!-- suelo y sombra -->
  <path d="M20 322 H1180" stroke="#aab1bb" stroke-width="1"/>
  <ellipse cx="610" cy="322" rx="540" ry="7" fill="#000" opacity=".16"/>

  <!-- alerón trasero: pilar y placas -->
  <path d="M204 286 L196 162 L214 160 L226 284 Z" fill="#141518"/>
  <path d="M66 112 L212 108 L216 214 L76 220 Z" fill="url(#bdside)" stroke="#000" stroke-width="1.2"/>
  <path d="M76 118 L210 114" stroke="#c9a24a" stroke-width="2"/>
  <path d="M80 206 L212 200" stroke="#c9a24a" stroke-width="1"/>
  <path d="M72 138 C110 128 160 124 214 126 L214 146 C164 146 116 150 74 160 Z" fill="#08090a" stroke="#c9a24a" stroke-width="1.2"/>
  <path d="M76 168 C114 160 162 158 214 160 L214 172 C164 172 118 174 78 182 Z" fill="#131417" stroke="#3a3d43"/>

  <!-- caja de cambios, enfriadores, escapes del DFV -->
  <path d="M160 262 L250 254 L262 292 L170 300 Z" fill="#1c1e22" stroke="#000"/>
  <path d="M176 268 L246 262" stroke="#55595f" stroke-width="2"/>
  <path d="M250 246 C280 238 320 236 350 238" stroke="#8a8f96" stroke-width="7"/>
  <path d="M250 246 C280 238 320 236 350 238" stroke="#c4c8cd" stroke-width="2" stroke-opacity=".7"/>
  <path d="M262 258 C290 250 320 248 350 250" stroke="#6d7279" stroke-width="6"/>

  <!-- suspensión trasera -->
  <g stroke="#2b2e33" stroke-width="3"><path d="M250 236 L372 230"/><path d="M250 250 L372 276"/></g>

  <!-- rueda trasera -->
  <use href="#wheel" transform="translate(250 236) scale(86)"/>

  <!-- pontón ala, con faldón hasta el suelo -->
  <path d="M356 236 C356 226 362 222 374 222 L800 228 C812 228 820 232 828 242 L868 296 L870 312 L356 312 Z" fill="url(#bdside)" stroke="#000" stroke-width="1.2"/>
  <path d="M368 224 L800 230" stroke="#5c6067" stroke-width="1.5"/>
  <rect x="360" y="226" width="460" height="10" fill="url(#gloss)"/>
  <path d="M376 248 L812 254" stroke="#c9a24a" stroke-width="3"/>
  <path d="M376 256 L818 262" stroke="#c9a24a" stroke-width="1.2"/>
  <path d="M362 304 L866 304" stroke="#c9a24a" stroke-width="1.2"/>
  <!-- faldón deslizante -->
  <path d="M362 312 L868 312 L868 320 L362 320 Z" fill="#2b2e33" stroke="#000"/>
  <path d="M372 316 H860" stroke="#55595f" stroke-width="1"/>
  <!-- detalle: unión y tornillería -->
  <g fill="#3a3d43"><circle cx="400" cy="290" r="2"/><circle cx="520" cy="292" r="2"/><circle cx="640" cy="294" r="2"/><circle cx="760" cy="296" r="2"/></g>
  <text x="600" y="286" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="30" fill="#c9a24a" text-anchor="middle" letter-spacing="1">79</text>

  <!-- cubierta del motor -->
  <path d="M352 226 C380 214 440 200 520 194 C560 191 590 192 606 196 L612 214 L352 228 Z" fill="url(#bd)" stroke="#000" stroke-width="1.2"/>
  <path d="M372 220 C430 206 500 198 600 198" stroke="#c9a24a" stroke-width="1.6"/>
  <path d="M400 214 C460 202 520 198 590 198" stroke="#fff" stroke-opacity=".12" stroke-width="5"/>

  <!-- arco antivuelco -->
  <path d="M592 214 L600 166 L618 166 L622 210 Z" fill="#16181b" stroke="#000"/>
  <path d="M602 172 L614 172" stroke="#c9a24a" stroke-width="1.5"/>

  <!-- casco del piloto -->
  <path d="M628 208 C626 186 640 172 660 172 C682 172 694 186 692 206 Z" fill="#f4f3ef" stroke="#5b636e"/>
  <path d="M664 184 C676 182 688 186 692 196 L668 198 Z" fill="url(#visor)" stroke="#33373d"/>
  <path d="M630 198 C650 194 672 194 692 198" stroke="#c9a24a" stroke-width="3"/>
  <path d="M640 178 C652 172 668 172 680 176" stroke="#fff" stroke-width="2" stroke-opacity=".8"/>

  <!-- monocasco y morro en cuña -->
  <path d="M600 214 L700 208 C760 210 820 222 880 236 C960 254 1060 276 1172 296 L1174 304 L1060 306 L870 304 L830 296 L800 244 L600 236 Z" fill="url(#bd)" stroke="#000" stroke-width="1.2"/>
  <path d="M700 212 C800 222 900 244 1000 264 C1060 276 1120 288 1166 296" stroke="#fff" stroke-opacity=".14" stroke-width="5"/>
  <path d="M716 222 C820 236 940 262 1160 300" stroke="#c9a24a" stroke-width="3"/>
  <path d="M720 230 C824 244 944 270 1150 304" stroke="#c9a24a" stroke-width="1.2"/>
  <!-- parabrisas -->
  <path d="M700 208 L718 186 L736 186 L728 210 Z" fill="#a9c0d3" fill-opacity=".55" stroke="#2b2e33"/>
  <!-- retrovisor -->
  <path d="M742 204 L746 190 L770 190 L770 200 Z" fill="#16181b" stroke="#000"/>
  <path d="M746 204 L752 214" stroke="#16181b" stroke-width="3"/>

  <!-- suspensión delantera -->
  <g stroke="#2b2e33" stroke-width="2.6"><path d="M930 250 L820 240"/><path d="M930 262 L830 280"/><path d="M924 244 L840 222"/></g>

  <!-- rueda delantera -->
  <use href="#wheel" transform="translate(930 250) scale(70)"/>

  <!-- alerones delanteros a los lados del morro, con placa -->
  <path d="M1040 300 C1080 290 1120 284 1168 284 L1170 296 C1122 296 1082 300 1044 310 Z" fill="#0c0d0f" stroke="#c9a24a" stroke-width="1.2"/>
  <path d="M1092 266 L1146 264 L1150 312 L1094 314 Z" fill="url(#bdside)" stroke="#000"/>
  <path d="M1098 272 L1144 270" stroke="#c9a24a" stroke-width="1.6"/>

  <!-- cotas -->
  <g stroke="#68707b" stroke-width="1" stroke-dasharray="4 4"><path d="M250 326 V340 M930 326 V340"/><path d="M250 334 H930"/></g>
  <text x="590" y="356" font-family="Barlow Condensed" font-size="18" fill="#68707b" text-anchor="middle">Lotus 79 (1978) · batalla 2718 mm · pontones-ala con faldones</text>
</svg>
`;
