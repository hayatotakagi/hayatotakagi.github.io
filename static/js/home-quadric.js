(() => {
  "use strict";

  const settings = {
  lines: 12,
  height: 1.15,
  scale: 40,
  waist: 0.70,
  horizontalScale: 0.90,
  elevation: 0.23,
  duration: 2300,

  // 以下は変更不要

    firstOpacity: 0.80,
    secondOpacity: 0.52,

    lineWidth: 0.95,
    movingLineWidth: 1.25,

    rimStart: 0.60,

    rimFrontOpacity: 0.35,
    rimBackOpacity: 0.12,

    lowerRimFrontOpacity: 0.18,
    lowerRimBackOpacity: 0.08
  };

  const clamp = x => Math.max(0, Math.min(1, x));
  const smooth = x => x * x * (3 - 2 * x);

  const {
    lines: N,
    height: T,
    scale: S,
    elevation: E
  } = settings;
  const A = settings.waist;
  const B = Math.sqrt(1 + T * T - A * A) / T;

  /* Orthographic projection */

  function project(x, y, z) {
  return [
    100 + S * settings.horizontalScale * x,
    72.5 + S * (y * Math.sin(E) - z * Math.cos(E))
  ];
}

  /* The two families of rulings */

  function lineEndpoints(theta, s) {
  return [-T, T].map(t => {
    const x = A * Math.cos(theta)
      - s * B * t * Math.sin(theta);

    const y = A * Math.sin(theta)
      + s * B * t * Math.cos(theta);

    return project(x, y, t);
  });
}

  function ruling(theta, s, opacity, width) {
    const [a, b] = lineEndpoints(theta, s);

    return `<line
      x1="${a[0].toFixed(3)}"
      y1="${a[1].toFixed(3)}"
      x2="${b[0].toFixed(3)}"
      y2="${b[1].toFixed(3)}"
      stroke="currentColor"
      stroke-opacity="${opacity.toFixed(3)}"
      stroke-width="${width}"
      stroke-linecap="round"
    />`;
  }

  
  /* Circular sections */

  function circularRim(z, front, opacity) {
    const radius = Math.hypot(A, B * z);

    const rx = S * radius * settings.horizontalScale;
    const ry = S * radius * Math.sin(E);

    const cx = 100;
    const cy = 72.5 - S * z * Math.cos(E);

    const sweep = front ? 1 : 0;
    const width = front ? 1.05 : 0.85;

    return `<path
      d="M ${cx + rx} ${cy}
         A ${rx} ${ry} 0 0 ${sweep} ${cx - rx} ${cy}"
      fill="none"
      stroke="currentColor"
      stroke-opacity="${opacity.toFixed(3)}"
      stroke-width="${width}"
      stroke-linecap="round"
    />`;
  }


  /* Initialize each interactive diagram */

  function initialize(button) {
    const svg = button.querySelector("svg");
    const caption = button.querySelector(".quadric-caption");

    if (!svg || !caption) return;

    let progress = 0;
    let target = 0;
    let frame = 0;

    function draw() {
      const back = [];
      const rulings = [];
      const front = [];

      /* Reveal both rulings simultaneously */

      for (const s of [1, -1]) {
        const opacity = s === 1
          ? settings.firstOpacity
          : settings.secondOpacity;

        const amount = N * progress;

        /* The original two lines */

        rulings.push(
          ruling(
            Math.PI / 2,
            s,
            0.85 - (0.85 - opacity) * progress,
            1.15
          )
        );

        /* Lines left behind by the moving ruling */

        for (let i = 1; i < N; i++) {
          const visibility = clamp((amount - i) * 3);

          if (visibility > 0) {
            const theta =
              Math.PI / 2 + s * 2 * Math.PI * i / N;

            rulings.push(
              ruling(
                theta,
                s,
                opacity * visibility,
                settings.lineWidth
              )
            );
          }
        }

        /* The moving line */

        if (progress > 0 && progress < 1) {
          const theta =
            Math.PI / 2 + s * 2 * Math.PI * progress;

          const fade = Math.min(
            1,
            progress * N * 3,
            (1 - progress) * N * 3
          );

          rulings.push(
            ruling(
              theta,
              s,
              opacity * fade,
              settings.movingLineWidth
            )
          );
        }
      }

      
      /* Reveal both circular rims towards the end */

      const rimProgress = smooth(
        clamp(
          (progress - settings.rimStart) /
          (1 - settings.rimStart)
        )
      );

      if (rimProgress > 0) {
        /* Upper rim */

        back.push(
          circularRim(
            T,
            false,
            settings.rimBackOpacity * rimProgress
          )
        );

        front.push(
          circularRim(
            T,
            true,
            settings.rimFrontOpacity * rimProgress
          )
        );

        /* Lower rim */

        back.push(
          circularRim(
            -T,
            false,
            settings.lowerRimBackOpacity * rimProgress
          )
        );

        front.push(
          circularRim(
            -T,
            true,
            settings.lowerRimFrontOpacity * rimProgress
          )
        );
      }


      svg.innerHTML = [
        ...back,
        ...rulings,
        ...front
      ].join("");
    }

    /* Weave / Unweave */

    function updateCaption() {
      caption.textContent = target ? "Unweave" : "Weave";

      button.setAttribute(
        "aria-label",
        target ? "Unweave the quadric" : "Weave a quadric"
      );
    }

    function animate(next) {
      cancelAnimationFrame(frame);

      target = next;
      updateCaption();

      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        progress = target;
        draw();
        return;
      }

      const start = progress;
      const begin = performance.now();

      const duration = settings.duration *
        Math.max(0.15, Math.abs(target - start));

      function step(now) {
        const t = clamp((now - begin) / duration);

        progress =
          start + (target - start) * smooth(t);

        draw();

        if (t < 1) {
          frame = requestAnimationFrame(step);
        }
      }

      frame = requestAnimationFrame(step);
    }

    button.addEventListener("click", () => {
      animate(1 - target);
    });

    draw();
    updateCaption();
  }

  document
    .querySelectorAll(".home-quadric")
    .forEach(initialize);
})();
