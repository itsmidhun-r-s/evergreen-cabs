import { useEffect, useState } from "react";

export default function Loader({ show }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (!show) {
      setPercent(100);
      return;
    }

    let raf;
    let value = 0;

    const tick = () => {
      const remaining = 90 - value;
      value += Math.max(remaining * 0.03, 0.15);
      if (value >= 90) value = 90;
      setPercent(Math.min(value, 90));
      if (value < 90) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [show]);

  const statusText =
    percent < 30
      ? "Starting the engine…"
      : percent < 65
      ? "Finding the best route…"
      : percent < 95
      ? "Almost at your destination…"
      : "Ready to go!";

  return (
    <div className={`egcCabLoader ${show ? "" : "egcCabLoader--hidden"}`}>
      <style>{`
        .egcCabLoader {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: linear-gradient(180deg, #06341f 0%, #0b4d2c 45%, #0e8f4f 100%);
          opacity: 1;
          visibility: visible;
          transition: opacity 0.6s ease, visibility 0.6s ease;
        }

        .egcCabLoader--hidden {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }

        .egcCabLoader-sky {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .egcCabLoader-cloud {
          position: absolute;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 999px;
          filter: blur(1px);
          animation: egcCabLoaderDrift linear infinite;
        }

        .egcCabLoader-cloud1 { width: 160px; height: 40px; top: 12%; left: -220px; animation-duration: 13s; }
        .egcCabLoader-cloud2 { width: 110px; height: 30px; top: 22%; left: -180px; animation-duration: 19s; animation-delay: -4s; }
        .egcCabLoader-cloud3 { width: 90px;  height: 26px; top: 6%;  left: -160px; animation-duration: 16s; animation-delay: -8s; }

        @keyframes egcCabLoaderDrift {
          from { transform: translateX(0); }
          to { transform: translateX(calc(100vw + 260px)); }
        }

        .egcCabLoader-content {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          width: min(560px, 94vw);
          text-align: center;
        }

        .egcCabLoader-brandName {
          display: block;
          font-size: clamp(24px, 6vw, 34px);
          font-weight: 800;
          color: #ffffff;
          letter-spacing: 0.3px;
          animation: egcCabLoaderFadeDown 0.8s ease both;
        }

        .egcCabLoader-tagline {
          display: block;
          font-size: clamp(11px, 2.4vw, 13px);
          color: #bdf2d4;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-top: 4px;
          margin-bottom: 36px;
          animation: egcCabLoaderFadeDown 0.8s ease 0.1s both;
        }

        @keyframes egcCabLoaderFadeDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .egcCabLoader-road {
          position: relative;
          width: 100%;
          height: 110px;
          overflow: visible;
        }

        .egcCabLoader-track {
          position: absolute;
          bottom: 18px;
          left: 0;
          right: 0;
          height: 6px;
          border-radius: 3px;
          background: rgba(0, 0, 0, 0.25);
          overflow: hidden;
        }

        .egcCabLoader-trackLine {
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.85) 0px,
            rgba(255, 255, 255, 0.85) 22px,
            transparent 22px,
            transparent 46px
          );
          animation: egcCabLoaderRoadMove 0.5s linear infinite;
        }

        @keyframes egcCabLoaderRoadMove {
          from { transform: translateX(0); }
          to { transform: translateX(-46px); }
        }

        .egcCabLoader-carWrap {
          position: absolute;
          bottom: 21px;
          left: -180px;
          width: 180px;
          animation: egcCabLoaderDrive 2.6s cubic-bezier(0.45, 0, 0.55, 1) infinite;
        }

        @keyframes egcCabLoaderDrive {
          0%   { left: -180px; }
          88%  { left: calc(100% + 20px); }
          100% { left: calc(100% + 20px); opacity: 0; }
        }

        .egcCabLoader-car {
          width: 100%;
          height: auto;
          display: block;
          overflow: visible;
          animation: egcCabLoaderBob 0.3s ease-in-out infinite;
          filter: drop-shadow(0 10px 12px rgba(0, 0, 0, 0.4));
        }

        @keyframes egcCabLoaderBob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2.5px); }
        }

        .egcCabLoader-shadow {
          fill: rgba(0, 0, 0, 0.32);
        }

        .egcCabLoader-tire { fill: #14201a; }
        .egcCabLoader-rim { fill: #eef3f0; }
        .egcCabLoader-rimSpoke { stroke: #9fb3aa; stroke-width: 1.2; }

        .egcCabLoader-body { fill: url(#egcCabGradient); }
        .egcCabLoader-bodyShade { fill: #c9840f; opacity: 0.45; }
        .egcCabLoader-windows { fill: #eafcf2; opacity: 0.95; }
        .egcCabLoader-windowSplit { stroke: #7a4a06; stroke-width: 1.6; }
        .egcCabLoader-taxiSign { fill: #1a1a1a; }
        .egcCabLoader-taxiCheck { fill: #ffffff; opacity: 0.9; }
        .egcCabLoader-headlight { fill: #fff7d6; }
        .egcCabLoader-headlightBeam { fill: #fff3c4; opacity: 0.5; }
        .egcCabLoader-taillight { fill: #ff5b5b; }
        .egcCabLoader-doorLine { stroke: #7a4a06; stroke-width: 1; opacity: 0.5; }
        .egcCabLoader-handle { fill: rgba(255,255,255,0.6); }

        .egcCabLoader-exhaust {
          position: absolute;
          bottom: 4px;
          right: -4px;
          display: flex;
          gap: 4px;
        }
        .egcCabLoader-puff {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.55);
          animation: egcCabLoaderPuff 0.6s ease-out infinite;
        }
        .egcCabLoader-puff:nth-child(2) { animation-delay: 0.12s; }
        .egcCabLoader-puff:nth-child(3) { animation-delay: 0.24s; }
        @keyframes egcCabLoaderPuff {
          0% { transform: translate(0, 0) scale(0.5); opacity: 0.6; }
          100% { transform: translate(12px, -6px) scale(1.5); opacity: 0; }
        }

        .egcCabLoader-percentRow {
          margin-top: 28px;
          display: flex;
          align-items: baseline;
          gap: 4px;
        }

        .egcCabLoader-percentNum {
          font-size: clamp(30px, 7vw, 42px);
          font-weight: 800;
          color: #ffffff;
          font-variant-numeric: tabular-nums;
          line-height: 1;
        }

        .egcCabLoader-percentSign {
          font-size: clamp(16px, 3.5vw, 20px);
          font-weight: 700;
          color: #bdf2d4;
        }

        .egcCabLoader-progress {
          margin-top: 10px;
          width: 100%;
          max-width: 300px;
          height: 6px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.15);
          overflow: hidden;
        }

        .egcCabLoader-progressBar {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, #2fbf71, #ffd23f);
          transition: width 0.15s linear;
        }

        .egcCabLoader-status {
          margin: 14px 0 0;
          font-size: 13px;
          color: #d7f5e3;
          letter-spacing: 0.4px;
          min-height: 18px;
        }
      `}</style>

      <div className="egcCabLoader-sky">
        <div className="egcCabLoader-cloud egcCabLoader-cloud1" />
        <div className="egcCabLoader-cloud egcCabLoader-cloud2" />
        <div className="egcCabLoader-cloud egcCabLoader-cloud3" />
      </div>

      <div className="egcCabLoader-content">
        <span className="egcCabLoader-brandName">Ever Green Cabs</span>
        <span className="egcCabLoader-tagline">Premium Taxi Service in Kanyakumari</span>

        <div className="egcCabLoader-road">
          <div className="egcCabLoader-track">
            <div className="egcCabLoader-trackLine" />
          </div>

          <div className="egcCabLoader-carWrap">
            <svg className="egcCabLoader-car" viewBox="0 0 240 120" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="120" cy="104" rx="86" ry="7" className="egcCabLoader-shadow" />

              <path
                d="M18 82
                   L26 82
                   L34 58
                   Q40 46 56 46
                   L92 46
                   L100 34
                   Q106 26 118 26
                   L152 26
                   Q164 26 170 36
                   L182 54
                   L206 58
                   Q222 60 222 74
                   L222 88
                   L18 88
                   Z"
                className="egcCabLoader-body"
              />

              <path
                d="M100 34 Q106 26 118 26 L152 26 Q164 26 170 36 L178 48 L96 48 Z"
                className="egcCabLoader-bodyShade"
              />

              <path
                d="M104 33 Q109 30 118 30 L150 30 Q159 30 164 37 L172 47 L98 47 Z"
                className="egcCabLoader-windows"
              />
              <line x1="133" y1="30" x2="128" y2="47" className="egcCabLoader-windowSplit" />

              <rect x="112" y="16" width="26" height="10" rx="2" className="egcCabLoader-taxiSign" />
              <rect x="121" y="18" width="8" height="6" className="egcCabLoader-taxiCheck" />

              <line x1="96" y1="48" x2="90" y2="82" className="egcCabLoader-doorLine" />
              <rect x="70" y="62" width="12" height="3" rx="1.5" className="egcCabLoader-handle" />
              <rect x="140" y="62" width="12" height="3" rx="1.5" className="egcCabLoader-handle" />

              <circle cx="216" cy="72" r="5" className="egcCabLoader-headlight" />
              <path d="M222 68 L240 64 L238 80 L222 76 Z" className="egcCabLoader-headlightBeam" />
              <rect x="16" y="70" width="5" height="8" rx="1.5" className="egcCabLoader-taillight" />

              {/* back wheel — rotation driven natively by SVG, immune to page CSS */}
              <g>
                <circle cx="66" cy="90" r="16" className="egcCabLoader-tire" />
                <g>
                  <circle cx="66" cy="90" r="7" className="egcCabLoader-rim" />
                  <line x1="66" y1="83" x2="66" y2="97" className="egcCabLoader-rimSpoke" />
                  <line x1="59" y1="90" x2="73" y2="90" className="egcCabLoader-rimSpoke" />
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 66 90"
                    to="360 66 90"
                    dur="0.35s"
                    repeatCount="indefinite"
                  />
                </g>
              </g>

              {/* front wheel */}
              <g>
                <circle cx="178" cy="90" r="16" className="egcCabLoader-tire" />
                <g>
                  <circle cx="178" cy="90" r="7" className="egcCabLoader-rim" />
                  <line x1="178" y1="83" x2="178" y2="97" className="egcCabLoader-rimSpoke" />
                  <line x1="171" y1="90" x2="185" y2="90" className="egcCabLoader-rimSpoke" />
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 178 90"
                    to="360 178 90"
                    dur="0.35s"
                    repeatCount="indefinite"
                  />
                </g>
              </g>

              <defs>
                <linearGradient id="egcCabGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffd23f" />
                  <stop offset="100%" stopColor="#f2a71b" />
                </linearGradient>
              </defs>
            </svg>

            <div className="egcCabLoader-exhaust">
              <div className="egcCabLoader-puff" />
              <div className="egcCabLoader-puff" />
              <div className="egcCabLoader-puff" />
            </div>
          </div>
        </div>

        <div className="egcCabLoader-percentRow">
          <span className="egcCabLoader-percentNum">{Math.round(percent)}</span>
          <span className="egcCabLoader-percentSign">%</span>
        </div>

        <div className="egcCabLoader-progress">
          <div className="egcCabLoader-progressBar" style={{ width: `${percent}%` }} />
        </div>

        <p className="egcCabLoader-status">{statusText}</p>
      </div>
    </div>
  );
}