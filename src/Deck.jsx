import { FiPause, FiPlay } from "react-icons/fi";
import { useState } from "react";
export default function Deck({ paused, onToggle }) {
  const [speed, setSpeed] = useState(1);
  function changeSpeed(e) {
    const next = Number(e.target.value);
    const wrap = e.target.closest("main");
    wrap
      .querySelectorAll(".disc,.meter span")
      .forEach((el) =>
        el.getAnimations().forEach((a) => a.updatePlaybackRate(next)),
      );
    setSpeed(next);
  }
  return (
    <div className="stage">
      <div className="deck">
        <div className="plate">
          <div className="disc" aria-hidden="true">
            <div className="label">
              <svg viewBox="0 0 200 200">
                <defs>
                  <path
                    id="track"
                    d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1 -160 0"
                  />
                </defs>
                <text>
                  <textPath href="#track" textLength="500">
                    MOHD HUSAMUDDIN ✦ SOFTWARE ENGINEER ✦{" "}
                  </textPath>
                </text>
                <ellipse cx="76" cy="79" rx="7" ry="16" />
                <ellipse cx="124" cy="79" rx="7" ry="16" />
                <path
                  d="M54 114 C68 161 132 161 146 114 M48 117L60 111M140 111L152 117"
                  stroke="currentColor"
                  strokeWidth="7"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
          <div className="pin" />
        </div>
        <div className="armBase" />
        <svg className="arm" viewBox="0 0 500 435" aria-hidden="true">
          <defs>
            <linearGradient
              id="chrome"
              x1="0"
              x2="1"
              y1="0"
              y2=".22"
              spreadMethod="reflect"
            >
              <stop stopColor="#535268" />
              <stop offset=".34" stopColor="white" />
              <stop offset=".65" stopColor="#bbc0d3" />
              <stop offset="1" stopColor="#505067" />
            </linearGradient>
          </defs>
          <path
            d="M448 33 L448 196 Q448 222 427 242 L365 303"
            stroke="#222132"
            strokeWidth="16"
            fill="none"
          />
          <path
            d="M448 33 L448 196 Q448 222 427 242 L365 303"
            stroke="url(#chrome)"
            strokeWidth="12"
            fill="none"
          />
          <rect x="433" y="22" width="30" height="48" rx="5" fill="#1a1929" />
          <rect
            x="433"
            y="27"
            width="30"
            height="29"
            rx="4"
            fill="url(#chrome)"
          />
          <circle
            cx="448"
            cy="86"
            r="21"
            fill="#191825"
            stroke="#AAAABA"
            strokeWidth="3"
          />
          <circle cx="448" cy="86" r="9" fill="url(#chrome)" />
          <g transform="translate(367 301) rotate(45)">
            <rect
              x="-14"
              y="-24"
              width="28"
              height="52"
              rx="4"
              fill="#181826"
            />
            <rect x="-12" y="12" width="24" height="16" rx="2" fill="#ffef63" />
            <path stroke="white" strokeWidth="2" d="M-6 -10h12M-6 -5h12" />
          </g>
        </svg>
        <div className="meter" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              style={{
                animationDelay: -(i * 1.63) + "s",
                animationDuration: 1 + (i % 5) * 0.17 + "s",
              }}
            />
          ))}
        </div>
        <button
          className="transport"
          onClick={onToggle}
          aria-label={paused ? "Play animation" : "Pause animation"}
        >
          {paused ? <FiPlay /> : <FiPause />}
          {paused ? "Play" : "Pause"}
        </button>
        <div className="serial">MH–01 &nbsp; / &nbsp; STEREO</div>
        <label className="pitch">
          SPEED
          <input
            type="range"
            min=".5"
            max="1.5"
            step=".25"
            value={speed}
            onChange={changeSpeed}
            aria-label="Animation speed"
          />
        </label>
      </div>
    </div>
  );
}
