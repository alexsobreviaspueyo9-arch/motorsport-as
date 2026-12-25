// Perfil del Lotus 79 (1978), el F1 que popularizó el efecto suelo con pontones-ala y faldones. Dibujado para la portada del curso.
export const F1_CAR_SVG = `<svg class="f1car" role="img" aria-label="Perfil del Lotus 79 de 1978, el coche de efecto suelo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 260" fill="none" stroke="#0b0c0e" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round">
  <defs>
    <linearGradient id="lb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3d42"/><stop offset="0.35" stop-color="#16181b"/><stop offset="1" stop-color="#050506"/></linearGradient>
    <linearGradient id="lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3036"/><stop offset="1" stop-color="#0a0b0d"/></linearGradient>
    <radialGradient id="lg" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stop-color="#f3dc95"/><stop offset="0.6" stop-color="#c9a24a"/><stop offset="1" stop-color="#7d5f22"/></radialGradient>
  </defs>
  <path d="M10 232 H990" stroke="#9aa1ab" stroke-width="1"/>
  <ellipse cx="520" cy="233" rx="440" ry="5" fill="#000" opacity=".1" stroke="none"/>

  <!-- suspensión delantera (barras finas) -->
  <g stroke="#3b4048" stroke-width="1.8"><path d="M232 164 L330 158"/><path d="M232 176 L330 184"/><path d="M240 158 L320 140"/></g>
  <!-- suspensión trasera -->
  <g stroke="#3b4048" stroke-width="1.8"><path d="M826 152 L770 156"/><path d="M826 166 L776 186"/></g>

  <!-- pontón con faldón deslizante hasta el suelo (el efecto suelo) -->
  <path d="M318 168 C320 160 330 156 344 156 L760 148 C772 148 780 154 782 164 L784 228 L318 228 Z" fill="url(#lb)"/>
  <path d="M318 222 L784 222" stroke="#c9a24a" stroke-width="1"/>
  <path d="M330 226 H782" stroke="#5b636e" stroke-width="2"/>
  <!-- líneas doradas del pontón -->
  <path d="M340 172 L770 164" stroke="#c9a24a" stroke-width="2.2"/>
  <path d="M340 178 L770 170" stroke="#c9a24a" stroke-width="0.9"/>
  <path d="M344 156 L344 222" stroke="#2c3036" stroke-width="1"/>

  <!-- cubierta del motor -->
  <path d="M470 134 C500 128 560 128 620 132 C700 138 760 144 800 150 L806 160 L760 162 L470 164 Z" fill="url(#lb)"/>
  <path d="M480 140 C560 136 680 142 798 154" stroke="#c9a24a" stroke-width="1.2"/>
  <!-- motor y escapes asomando -->
  <path d="M790 150 C806 150 820 152 836 156 L846 166 L800 168 Z" fill="#5b636e"/>
  <path d="M812 158 C840 156 858 160 872 168" stroke="#8a929c" stroke-width="4"/>
  <!-- caja de cambios y enfriador -->
  <path d="M836 166 L900 168 L906 196 L846 200 Z" fill="#2c3036"/>

  <!-- monocasco y morro en cuña -->
  <path d="M34 204 C80 198 150 186 220 172 C270 162 320 154 372 146 L392 144 L470 140 L470 168 L380 170 C300 176 200 192 120 204 C90 208 60 210 36 210 Z" fill="url(#lb)"/>
  <path d="M60 204 C140 192 240 172 370 154" stroke="#c9a24a" stroke-width="2.2"/>
  <path d="M70 207 C150 196 250 178 372 160" stroke="#c9a24a" stroke-width="0.9"/>
  <!-- alerones delanteros a los lados del morro -->
  <path d="M28 214 L118 210 L122 200 L40 202 Z" fill="url(#lb)"/>
  <path d="M24 196 L44 194 L46 218 L26 220 Z" fill="#16181b"/>
  <path d="M30 199 L42 198" stroke="#c9a24a" stroke-width="1.4"/>

  <!-- parabrisas, piloto y arco antivuelco -->
  <path d="M372 146 L388 124 L402 124 L396 144" fill="#9fb4c7" fill-opacity=".45" stroke="#3b4048"/>
  <path d="M410 140 C412 120 424 108 440 108 C456 108 466 118 466 134 L466 140 Z" fill="#f2f2f0"/>
  <path d="M418 122 C430 116 448 116 464 122" stroke="#0b0c0e" stroke-width="5"/>
  <path d="M414 132 H466" stroke="#c9a24a" stroke-width="2"/>
  <path d="M470 140 L476 110 L490 110 L496 136" fill="url(#lb)"/>
  <!-- retrovisor -->
  <path d="M376 140 L372 130 L356 130 L356 138 Z" fill="#16181b"/>

  <!-- alerón trasero sobre pilar central -->
  <path d="M884 168 L888 112 L898 112 L898 168" fill="#16181b"/>
  <path d="M846 84 L962 80 L964 146 L852 150 Z" fill="url(#lb)"/>
  <path d="M852 98 C890 92 930 90 962 92 L962 106 C930 104 892 106 854 112 Z" fill="#0b0c0e" stroke="#c9a24a"/>
  <path d="M856 118 C892 114 930 112 962 114 L962 120 C930 120 894 122 858 126 Z" fill="#16181b" stroke="#3b4048"/>
  <path d="M852 90 L962 86" stroke="#c9a24a" stroke-width="1.4"/>

  <!-- ruedas: delanteras pequeñas, traseras grandes; llantas doradas -->
  <g>
    <circle cx="232" cy="170" r="60" fill="url(#lt)" stroke="#050506"/>
    <circle cx="232" cy="170" r="55" stroke="#3b4048" stroke-width="1"/>
    <circle cx="232" cy="170" r="34" fill="url(#lg)" stroke="#5c4415"/>
    <circle cx="232" cy="170" r="22" stroke="#8a6a28" stroke-width="1"/>
    <circle cx="232" cy="170" r="7" fill="#3b2c0e" stroke="none"/>
  </g>
  <g>
    <circle cx="826" cy="160" r="70" fill="url(#lt)" stroke="#050506"/>
    <circle cx="826" cy="160" r="64" stroke="#3b4048" stroke-width="1"/>
    <circle cx="826" cy="160" r="38" fill="url(#lg)" stroke="#5c4415"/>
    <circle cx="826" cy="160" r="25" stroke="#8a6a28" stroke-width="1"/>
    <circle cx="826" cy="160" r="8" fill="#3b2c0e" stroke="none"/>
  </g>

  <!-- cotas -->
  <g stroke="#68707b" stroke-width="1" stroke-dasharray="4 4"><path d="M232 238 V254 M826 238 V254"/><path d="M232 248 H826"/></g>
  <text x="529" y="244" font-family="Barlow Condensed" font-size="19" fill="#68707b" stroke="none" text-anchor="middle">Lotus 79 (1978) · batalla 2718 mm · faldones hasta el suelo</text>
</svg>
`;
