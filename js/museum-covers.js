/* 예시 작품의 분야를 보여 주는 전시용 표지. 실제 작품 사진과 구분해 사용함. */
const sampleConceptCover = (() => {
  const cache = new Map();
  const width = 480;
  const height = 330;

  const themes = {
    home: ['#a59478', '#d8cbae', '#54646a'],
    carry: ['#b16f58', '#dfae91', '#734635'],
    desk: ['#8ea4a8', '#d3e0de', '#52636c'],
    travel: ['#7e9c9f', '#a9d2ce', '#445e68'],
    living: ['#899976', '#c5ce9e', '#4b6352'],
    care: ['#9f9d9c', '#e2d7cd', '#626a76'],
    food: ['#a9865f', '#edcf9c', '#74563d'],
    climate: ['#7992af', '#c3d8e2', '#435971'],
  };

  const round = (ctx, x, y, w, h, radius, fill, stroke) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  };

  const oval = (ctx, x, y, rx, ry, fill, stroke, angle = 0) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  };

  const polygon = (ctx, points, fill, stroke) => {
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (const point of points.slice(1)) ctx.lineTo(...point);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  };

  const gradient = (ctx, x1, y1, x2, y2, colors) => {
    const paint = ctx.createLinearGradient(x1, y1, x2, y2);
    colors.forEach((color, index) => paint.addColorStop(index / (colors.length - 1), color));
    return paint;
  };

  const glow = (ctx, x, y, radius, start, end = '#0000') => {
    const paint = ctx.createRadialGradient(x, y, 0, x, y, radius);
    paint.addColorStop(0, start);
    paint.addColorStop(1, end);
    return paint;
  };

  const jewel = (ctx, x, y, radius, metal) => {
    oval(ctx, x, y, radius + 4, radius + 4, '#17232b', '#e3d6af4c');
    oval(ctx, x, y, radius, radius, metal, '#eee8cb55');
    oval(ctx, x - radius * .32, y - radius * .35, radius * .21, radius * .17, '#f0ebd2b3');
  };

  const upright = (ctx, w, h, r, metal) => {
    round(ctx, w / -2 + 12, -h + 6, w, h, r, '#202b32', '#b0b2a341');
    round(ctx, w / -2, -h, w, h, r, metal, '#ebdfbd8c');
  };

  /* 분야마다 별도의 실루엣을 그리고, 작품별 치수와 재질을 조금씩 바꿈. */
  const objects = {
    home(ctx, metal, light, shade, variant) {
      const w = 104 + variant * 8;
      upright(ctx, w, 133, 11, metal);
      round(ctx, w / -2 + 10, -120, w - 21, 107, 7, '#141d236f', '#ebdfbd52');
      round(ctx, w / -2 + 18, -109, w - 37, 36, 5, shade, '#e0dac25e');
      for (let col = 0; col < 3; col++) {
        round(ctx, -27 + col * 19, -96, 13, 3, 1, light);
      }
      jewel(ctx, 19, -39, 8 + variant, metal);
      round(ctx, -30, -41, 24, 4, 2, '#18272d9e');
    },
    carry(ctx, metal, light, shade, variant) {
      const w = 144 + variant * 10;
      round(ctx, -36, -112, 72, 42, 10, null, '#ad9a7c8c');
      round(ctx, -32, -106, 64, 37, 8, null, '#e3d1a6a3');
      upright(ctx, w, 91, 14, metal);
      round(ctx, w / -2 + 9, -48, w - 18, 35, 8, '#231b1f4f', '#e4d6b859');
      for (const x of [-w * .30, w * .25]) {
        round(ctx, x, -94, 14, 82, 4, shade, '#e1d1ad44');
      }
      round(ctx, -9, -56, 27, 17, 3, light, '#f1dbad8c');
    },
    desk(ctx, metal, light, shade, variant) {
      const w = 140 + variant * 7;
      oval(ctx, 13, -4, 66, 16, metal, '#e3d6bc85');
      round(ctx, 1, -106, 20, 105, 6, metal, '#e3d6bc77');
      polygon(ctx, [[w / -2, -144], [w / 2 - 11, -144], [w / 2 + 11, -101], [w / -2 - 13, -101]], metal, '#e6ddc792');
      oval(ctx, -1, -102, w / 2 + 12, 8, '#455252', '#e6ddc775');
      oval(ctx, -2, -103, w / 2 - 3, 4, light);
      round(ctx, -70, -21, 37, 13, 4, shade, '#e5e1c45e');
    },
    travel(ctx, metal, light, shade, variant) {
      const r = 58 + variant * 3;
      round(ctx, -37, -145, 78, 145, 10, metal, '#dbcb9b6a');
      oval(ctx, 7, -66, r, r, shade, '#d9d3b58a');
      oval(ctx, 0, -70, r, r, metal, '#eee0c498');
      oval(ctx, 0, -70, r - 10, r - 10, '#15292d', '#d7e1d973');
      for (let spoke = 0; spoke < 12; spoke++) {
        const angle = spoke * Math.PI / 6;
        const x = Math.cos(angle) * (r - 18);
        const y = Math.sin(angle) * (r - 18);
        oval(ctx, x, y - 70, spoke % 3 === 0 ? 2 : 1, 1.6, '#d3d3ab9e');
      }
      polygon(ctx, [[-13, -54], [-6, -79], [29, -97], [12, -63]], light);
      jewel(ctx, 0, -70, 5, metal);
    },
    living(ctx, metal, light, shade, variant) {
      const lean = variant * 4;
      ctx.strokeStyle = '#98a680';
      ctx.beginPath();
      ctx.moveTo(0, -57);
      ctx.quadraticCurveTo(-20, -92, lean, -137);
      ctx.moveTo(-7, -84);
      ctx.lineTo(-58, -109);
      ctx.moveTo(0, -77);
      ctx.lineTo(58, -120);
      ctx.stroke();
      oval(ctx, -46, -110, 31, 12, metal, '#b4b7958a', .39);
      oval(ctx, lean, -138, 25, 12, light, '#d8d6aa73', -1.18);
      oval(ctx, 45, -115, 37, 14, metal, '#b4b7958a', -.49);
      polygon(ctx, [[-60, -63], [61, -63], [44, -4], [31, 0], [-33, 0], [-46, -4]], metal, '#c7c7a47a');
      oval(ctx, 0, -62, 60, 9, shade, '#c8cc9b9a');
      oval(ctx, 0, -63, 45, 4, '#4b5042');
      round(ctx, -18, -31, 36, 13, 5, '#222d306e', '#e9d7a764');
      oval(ctx, 1, -24, 4, 2, light);
    },
    care(ctx, metal, light, shade, variant) {
      const w = 112 + variant * 4;
      round(ctx, -19, -143, 39, 41, 6, shade, '#e3d8c87a');
      round(ctx, -13, -150, 70, 15, 5, metal, '#f0dfc194');
      upright(ctx, w, 110, 24, metal);
      round(ctx, -w / 2 + 13, -74, w - 26, 36, 13, '#364751d3', '#f3e6d37a');
      round(ctx, -27, -62, 53, 4, 2, light);
      for (let dot = 0; dot < 3; dot++) oval(ctx, -15 + dot * 15, -48, 2, 2, '#e8e4c5ae');
    },
    food(ctx, metal, light, shade, variant) {
      const w = 75 + variant * 5;
      oval(ctx, 0, -2, w + 9, 14, shade, '#e3cb9a7a');
      oval(ctx, 0, -16, w + 4, 17, metal, '#e3cb9a8c');
      ctx.beginPath();
      ctx.moveTo(-w, -18);
      ctx.bezierCurveTo(-w + 6, -105, w - 9, -108, w, -18);
      ctx.ellipse(0, -18, w, 12, 0, 0, Math.PI);
      ctx.closePath();
      ctx.fillStyle = metal;
      ctx.strokeStyle = '#edd6a88f';
      ctx.fill();
      ctx.stroke();
      round(ctx, -10, -96, 21, 19, 6, shade, '#f1d7a394');
      oval(ctx, 1, -97, 18, 6, light, '#f4e5b878');
      jewel(ctx, 30, -32, 9, metal);
    },
    climate(ctx, metal, light, shade, variant) {
      const r = 57 + variant * 4;
      round(ctx, -42, -31, 84, 31, 8, shade, '#c7d2dd69');
      oval(ctx, 12, -70, r, r, shade, '#e1e5e0a2');
      oval(ctx, 0, -68, r, r, metal, '#e1e5e0a2');
      oval(ctx, 0, -68, r - 9, r - 9, '#18272e', '#e1e5e077');
      for (let fin = 0; fin < 5; fin++) {
        ctx.save();
        ctx.translate(0, -68);
        ctx.rotate((fin + variant * .25) * Math.PI * 2 / 5);
        oval(ctx, 0, (r - 9) * -.52, 13, 22, metal, '#d2ddd466', -.43);
        ctx.restore();
      }
      jewel(ctx, 0, -68, 11, metal);
      round(ctx, -6, -17, 34, 3, 2, light);
    },
  };

  const randomSource = text => {
    let state = 2166136261;
    for (const character of text) state = Math.imul(state ^ character.codePointAt(0), 16777619);
    return () => {
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      return state / 4294967296;
    };
  };

  function backdrop(ctx, random) {
    ctx.fillStyle = '#101920';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = glow(ctx, 220, 63, 302, '#425765', '#0a111b');
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 2400; i++) {
      ctx.fillStyle = i % 3 ? '#b8cad40c' : '#01080e35';
      ctx.fillRect(random() * width, random() * height, 1 + random() * 2.5, 1);
    }
    ctx.fillStyle = gradient(ctx, 0, 220, 0, 326, ['#23313a', '#151e26', '#0d141c']);
    ctx.fillRect(0, 220, width, 110);
    ctx.fillStyle = gradient(ctx, 0, 0, width, 0, ['#212e371a', '#9aadb052', '#212e371a']);
    ctx.fillRect(0, 220, width, 1);
    ctx.save();
    ctx.translate(242, 281);
    ctx.scale(1, .18);
    oval(ctx, 0, 0, 158, 128, glow(ctx, 0, 0, 157, '#020609dc'));
    ctx.restore();
    polygon(ctx, [[70, 251], [412, 251], [412, 276], [70, 276]], gradient(ctx, 96, 248, 410, 272, ['#2f3a42', '#1c262d', '#10171d']), '#a4aaa24f');
    polygon(ctx, [[70, 251], [104, 222], [384, 222], [412, 251]], gradient(ctx, 85, 239, 394, 224, ['#47545c', '#35414a', '#212b34']), '#a4aaa272');
  }

  return work => {
    if (!work?.t) return '';
    const theme = Object.hasOwn(themes, work.visual) ? work.visual : 'home';
    const key = [theme, work.t, work.id].join('|');
    if (cache.has(key)) return cache.get(key);

    try {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx || typeof ctx.roundRect !== 'function') return '';

      const random = randomSource(key);
      const variant = Math.floor(random() * 4);
      backdrop(ctx, random);
      const [mid, light, shade] = themes[theme];
      const scale = 1.1 + random() * .16;
      const center = 237 + random() * 9;
      ctx.save();
      ctx.translate(center + 16, 237);
      ctx.scale(1, .17);
      oval(ctx, 0, 0, 122, 113, glow(ctx, 0, 0, 114, '#010608c2'));
      ctx.restore();
      ctx.save();
      ctx.translate(center, 236);
      ctx.scale(scale, scale);
      ctx.lineWidth = .9;
      const metal = gradient(ctx, -87, -125, 88, 4, [shade, mid, light, mid, shade]);
      objects[theme](ctx, metal, light, shade, variant);
      ctx.restore();
      ctx.fillStyle = glow(ctx, 244, 145, 302, '#14222c00', '#090f18b0');
      ctx.fillRect(0, 0, width, height);

      const url = canvas.toDataURL('image/jpeg', .86);
      cache.set(key, url);
      return url;
    } catch {
      return '';
    }
  };
})();
