const SCENE = {
  title: "для тебя:",
  // слова, цвет (hue) и насыщенность каждого цветка
  flowers: [
    { word: "ятебялюблю♥", hue: 350, sat: 75 }, // роза
    { word: "тылучшая♥",   hue: 48,  sat: 80 }, // ромашка
    { word: "обожаютебя♥", hue: 275, sat: 60 }, // тюльпан
    { word: "навсегдастобой♥", hue: 325, sat: 70 }, // сакура
    { word: "любимаямоя♥", hue: 20,  sat: 85 }  // лилия
  ],
  draw(T, put) {
    const TAU = Math.PI * 2;
    const open = (delay) => { const x = Math.max(0, Math.min(1, (T - delay) / 3.5)); return x * x * (3 - 2 * x); };
    // круг из лепестков, вид сверху
    const ring = (f, cx, cy, R, n, turn, width, lift, z, shape) => {
      for (let k = 0; k < n; k++) {
        const phi = k * TAU / n + turn;
        for (let i = 0; i <= 30; i++) {
          const u = i / 30;
          for (let j = -12; j <= 12; j++) {
            const v = j / 12, p = shape(u, v);
            const a = phi + v * width * p.w, r = R * p.len * Math.cos(lift), h = R * p.len * Math.sin(lift) + z;
            const edge = Math.abs(v) > .9 || u > .94;
            put(cx + r * Math.cos(a), cy + r * Math.sin(a) * .93 - h * .36, h + r * Math.sin(a) * .36,
                edge ? (u > .5 ? 1.05 : .25) : p.light, f);
          }
        }
      }
    };

    // 0: роза в центре
    let b = open(.4);
    [[3,.24,1.52],[4,.36,1.45],[5,.5,1.3],[5,.66,1.1],[6,.82,.85],[7,.97,.62]].forEach(([n, len, o], l) =>
      ring(0, 0, 0, .52 * (.45 + .55 * b), n, l * 1.1 + T * .2, Math.PI / n * 1.35, 1.55 + (o - 1.55) * b, (5 - l) * .02,
        (u, v) => ({ w: Math.pow(Math.sin(Math.PI * (u * .6 + .22)), .6), len: len * u * (1 - .22 * v * v * u), light: .18 + .5 * u + l * .015 })));

    // 1: ромашка, слева сверху
    b = open(1);
    const R1 = .38 * (.35 + .65 * b);
    for (let l = 0; l < 2; l++)
      ring(1, -.6, -.82, R1, 14, l * TAU / 28 - T * .12, .19, 1.35 - 1.15 * b + l * .12, l * .02,
        (u) => ({ w: Math.sin(Math.PI * (u * .85 + .1)), len: u, light: .55 + .4 * u }));
    ring(1, -.6, -.82, R1 * .3, 8, 0, .42, .3, .12, (u) => ({ w: 1, len: u, light: (u * 9 | 0) % 2 ? .25 : .5 }));

    // 2: тюльпан, справа сверху, вид сбоку со стеблем
    b = open(1.5);
    const tx = .6, ty = -.82, sway = Math.sin(T * 1.2) * .02;
    [[-1, 0], [1, 0], [0, 1]].forEach(([side, front]) => {
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        for (let j = -16; j <= 16; j++) {
          const v = j / 16, w = Math.sin(Math.PI * Math.min(1, u * .8 + .12)) * (1 - u * u * u * .8);
          const x = tx + side * (.04 + .15 * b) * Math.sin(u * 2.2) + v * .17 * w + sway * u;
          const y = ty + .24 - u * (front ? .4 : .46);
          const edge = Math.abs(v) > .9 || u > .96;
          put(x, y, front, edge ? 1.05 : .2 + .5 * u + (front ? .1 : 0) - .1 * v, 2);
        }
      }
    });
    for (let i = 0; i <= 60; i++) {
      const u = i / 60;
      for (let j = -2; j <= 2; j++) put(tx + j * .007, ty + .22 + u * .26, -1, .35, 2);
      for (let j = -5; j <= 5; j++) put(tx + u * .17 + j * .008 * Math.sin(Math.PI * u), ty + .46 - u * .2, -.5, .45, 2);
    }

    // 3: сакура, слева снизу: пять лепестков с вырезом
    b = open(2);
    const R3 = .38 * (.3 + .7 * b);
    ring(3, -.6, .82, R3, 5, T * .18, .66, 1.3 - 1.1 * b, 0,
      (u, v) => ({ w: Math.pow(Math.sin(Math.PI * (u * .7 + .08)), .5), len: u * (1 - .28 * Math.max(0, 1 - Math.abs(v) * 2.5) * u), light: .8 - .35 * (1 - u) }));
    ring(3, -.6, .82, R3 * .45, 10, T * .18, .05, .5, .1, (u) => ({ w: 1, len: u, light: u > .8 ? 1.05 : .3 }));

    // 4: лилия, справа снизу: острая шестиконечная звезда
    b = open(2.5);
    const R4 = .44 * (.3 + .7 * b);
    for (let l = 0; l < 2; l++)
      ring(4, .6, .82, R4, 3, l * TAU / 6 - T * .15, .5, 1.4 - 1.1 * b + l * .15, l * .03,
        (u, v) => ({ w: Math.pow(Math.sin(Math.PI * u), 1.3), len: u, light: Math.abs(v) < .1 ? 1 : .3 + .45 * u }));
    ring(4, .6, .82, R4 * .55, 6, .5, .04, .8, .15, (u) => ({ w: 1, len: u, light: u > .82 ? 1.05 : .15 }));
  }
};
