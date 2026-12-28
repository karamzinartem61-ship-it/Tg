// Всё, что можно менять: надпись, слова в фигуре, цвет и сама фигура
const SCENE = {
  title: "для тебя:",
  word: "люблютебя",
  hue: 350, // 350 красный, 320 розовый, 270 фиолетовый, 210 синий
  // bloom: от 0 (бутон) до 1 (раскрыт); put(x, y, высота, яркость)
  draw(bloom, put) {
    const layers = [[3,.24,1.52],[4,.36,1.45],[5,.5,1.3],[5,.66,1.1],[6,.82,.85],[7,.97,.62]];
    layers.forEach(([n, len, open], l) => {
      const tilt = 1.55 + (open - 1.55) * bloom, R = len * (.45 + .55 * bloom);
      for (let k = 0; k < n; k++) {
        const phi = k * 2 * Math.PI / n + l * 1.1 + (1 - bloom) * l * .5;
        for (let i = 0; i <= 34; i++) {
          const u = i / 34, half = Math.PI / n * 1.35 * Math.pow(Math.sin(Math.PI * (u * .6 + .22)), .6);
          for (let j = -20; j <= 20; j++) {
            const v = j / 20, a = phi + v * half, t = tilt * (1 - .25 * u);
            const d = R * u * (1 - .22 * v * v * u), r = d * Math.cos(t) + .04 * u;
            const h = d * Math.sin(t) + .07 * v * v * u + (5 - l) * .035;
            let s = .18 + .5 * u + .12 * Math.cos(a + 2.3) + l * .015;
            if (u > .93 || Math.abs(v) > .92) s = u > .6 ? 1.05 : s * .5;
            put(r * Math.cos(a), r * Math.sin(a), h, s);
          }
        }
      }
    });
  }
};
