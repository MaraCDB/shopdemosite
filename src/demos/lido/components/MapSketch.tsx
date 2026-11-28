/** Hand-drawn inline map of the lido: coast line, seafront road and a pin, with no external service. */
export function MapSketch() {
  return (
    <svg
      className="lido-map"
      viewBox="0 0 480 360"
      role="img"
      aria-label="Mappa disegnata a mano: il Lido Maredolce si trova sul lungomare, tra la spiaggia e la strada, con il mare in alto."
    >
      <rect className="lido-map__land" width="480" height="360" />
      <path
        className="lido-map__sea"
        d="M0 0H480V120C430 138 390 108 330 124C270 140 230 112 170 128C110 144 60 118 0 134Z"
      />
      <path
        className="lido-map__sand"
        d="M0 134C60 118 110 144 170 128C230 112 270 140 330 124C390 108 430 138 480 120V176C420 192 380 166 320 180C260 194 220 170 160 184C100 198 50 176 0 190Z"
      />
      <path
        className="lido-map__shore"
        d="M0 134C60 118 110 144 170 128C230 112 270 140 330 124C390 108 430 138 480 120"
      />
      <path className="lido-map__road" d="M0 214C80 204 150 226 240 214C330 202 400 224 480 212" />
      <path className="lido-map__road-line" d="M0 214C80 204 150 226 240 214C330 202 400 224 480 212" />
      <path className="lido-map__street" d="M96 218V360M368 214V360" />
      <rect className="lido-map__block" x="116" y="250" width="50" height="56" rx="6" />
      <rect className="lido-map__block lido-map__block--edge" x="394" y="246" width="60" height="70" rx="6" />
      <rect className="lido-map__block" x="20" y="256" width="52" height="48" rx="6" />
      <g transform="translate(270 118)">
        <path
          className="lido-map__pin"
          d="M0 66C-6 52-26 36-26 14A26 26 0 0 1 26 14C26 36 6 52 0 66Z"
        />
        <circle className="lido-map__pin-dot" cx="0" cy="14" r="9" />
      </g>
      <text className="lido-map__label" x="270" y="286" textAnchor="middle">
        Lido Maredolce
      </text>
      <text className="lido-map__caption" x="24" y="64">
        Mare
      </text>
      <text className="lido-map__caption" x="24" y="162">
        Spiaggia
      </text>
      <text className="lido-map__caption" x="24" y="242">
        Lungomare
      </text>
    </svg>
  )
}
