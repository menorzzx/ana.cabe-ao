var c = document.getElementById('alx');

  var b = document.body;
  var a = c.getContext('2d');


  e = [];
  h = [];
  WIDTH = c.width = innerWidth;
  HEIGHT = c.height = innerHeight;
  v = 32 + 16 + 8;
  R = Math.random;
  C = Math.cos;
  Y = 6.3;

  for (i = 0; i < Y ; i += 0.2) 
    h.push([WIDTH / 2  + 210 * Math.pow(Math.sin(i), 3), 
      HEIGHT / 2  + 13 * -(15 * C(i) - 5 * C(2 * i) - 2 * C(3 * i) - C(4 * i))]);

  for (i = 0; i < Y  ; i += 0.4) 
    h.push([WIDTH / 2  + 150 * Math.pow(Math.sin(i), 3), 
      HEIGHT / 2  + 9 * -(15 * C(i) - 5 * C(2 * i) - 2 * C(3 * i) - C(4 * i))]);

  for (i = 0; i < Y  ; i += 0.8) 
    h.push([WIDTH / 2  + 90 * Math.pow(Math.sin(i), 3), 
      HEIGHT / 2  + 5 * -(15 * C(i) - 5 * C(2 * i) - 2 * C(3 * i) - C(4 * i))]);

  // calcula o centro aproximado do coração para posicionar o texto e emissão
  heartCenter = (function(){
    var sx = 0, sy = 0;
    for (var ii = 0; ii < h.length; ii++) { sx += h[ii][0]; sy += h[ii][1]; }
    return [sx / h.length, sy / h.length];
  })();

  // partículas que saem de dentro do coração
  pops = [];
  function spawnPop(count) {
    count = count || 3;
    for (var j = 0; j < count; j++) {
      var ang = R() * Math.PI * 2;
      var speed = 1 + R() * 5;
      var hue = 330 + R() * 40;
      pops.push({
        x: heartCenter[0] + (R() - 0.5) * 20,
        y: heartCenter[1] + (R() - 0.5) * 10,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed * 0.7 - (1 + R() * 2),
        r: 1 + R() * 3,
        life: 60 + R() * 80,
        maxLife: 60 + R() * 80,
        color: 'hsla(' + ~~hue + ',90%,' + (45 + R() * 10 | 0) + '%,1)'
      });
    }
  }

  for (i = 0; i < v;) {
      x = R() * WIDTH;
      y = R() * HEIGHT;
      H = 80 * (i / v) + Math.random * 100;
      S = 40 * R() + 60;
      B = 60 * R() + 20;
      f = [];
      for (k = 0; k < v;) f[k++] = {
          x: x,
          y: y,
          X: 0,
          Y: 0,
          R: 1 - k / v + 1,
          S: R() + 1,
          q: ~~(R() * v),
          D: 2 * (i % 2) - 1,
          F: 0.2 * R() + 0.7,
          f: "hsla(" + ~~H + "," + ~~S + "%," + ~~B + "%,.1)"
      };
      e[i++] = f
  }

  function path(d) {
      a.fillStyle = d.f;
      a.beginPath();
      a.arc(d.x, d.y, d.R, 0, Y, 1);
      a.closePath();
      a.fill()
  }
  setInterval(function () {
      a.fillStyle = "rgba(0,0,0,.2)";
      a.fillRect(0, 0, WIDTH, HEIGHT);
      for (i = v; i--;) {
          f = e[i];
          u = f[0];
          q = h[u.q];
          D = u.x - q[0];
          E = u.y - q[1];
          G = Math.sqrt(D * D + E * E);
          10 > G && (0.95 < R() ? u.q = ~~ (R() * v) : (0.99 < R() && (u.D *= -1), u.q += u.D, u.q %= v, 0 > u.q && (u.q += v)));
          u.X += -D / G * u.S;
          u.Y += -E / G * u.S;
          u.x += u.X;
          u.y += u.Y;
          path(u);
          u.X *= u.F;
          u.Y *= u.F;
          for (k = 0; k < v - 1;) T = f[k], N = f[++k], N.x -= 0.7 * (N.x - T.x), N.y -= 0.7 * (N.y - T.y), path(N)
      }

      // ocasionalmente gera partículas saindo do centro do coração
      if (R() > 0.92) spawnPop(3);
      if (R() > 0.995) spawnPop(10);

      // desenha as partículas de "explosão" com brilho (composite 'lighter')
      a.save();
      a.globalCompositeOperation = 'lighter';
      for (var pi = pops.length - 1; pi >= 0; pi--) {
        var p = pops[pi];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05; // gravidade leve
        p.life--;
        var alpha = Math.max(0, p.life / p.maxLife);
        a.globalAlpha = alpha;
        a.beginPath();
        var grad = a.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        grad.addColorStop(0, p.color);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        a.fillStyle = grad;
        a.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
        a.fill();
        a.globalAlpha = 1;
        if (p.life <= 0) pops.splice(pi, 1);
      }
      a.restore();

      // animação de pulso para o texto
      var t = Date.now();
      var pulse = 1 + 0.06 * Math.sin(t / 400);

      // ciclo de texto com fade: '𝓐𝓷𝓪' desaparece e então aparece 'banana'
      if (typeof textState === 'undefined') {
        textState = {
          texts: ['𝖆𝖓𝖆', '𝖇𝖆𝖓𝖆𝖓𝖆'],
          index: 0,
          alpha: 1,
          phase: 'visible', // 'visible' | 'fadingOut' | 'fadingIn'
          holdTime: 1200, // ms que permanece visível antes de sumir
          timer: 0
        };
      }
      var dt = 25; // intervalo em ms (mesmo do setInterval)
      textState.timer += dt;

      if (textState.phase === 'visible' && textState.timer >= textState.holdTime) {
        textState.phase = 'fadingOut';
        textState.timer = 0;
      } else if (textState.phase === 'fadingOut') {
        // fade out em 500ms
        textState.alpha = Math.max(0, 1 - textState.timer / 500);
        if (textState.alpha <= 0) {
          // troca para próximo texto e inicia fade in
          textState.index = (textState.index + 1) % textState.texts.length;
          textState.phase = 'fadingIn';
          textState.timer = 0;
        }
      } else if (textState.phase === 'fadingIn') {
        // fade in em 500ms
        textState.alpha = Math.min(1, textState.timer / 500);
        if (textState.alpha >= 1) {
          textState.phase = 'visible';
          textState.timer = 0;
        }
      }

      // desenha o texto atual com alpha aplicado
      a.save();
      a.globalAlpha = textState.alpha;
      a.font = "bold " + Math.floor(64 * pulse) + "px serif";
      a.textAlign = "center";
      a.textBaseline = "middle";
      a.fillStyle = "#ff0000"; // vermelho
      a.fillText(textState.texts[textState.index], heartCenter[0], heartCenter[1] + 6);
      a.globalAlpha = 1;
      a.restore();

  }, 25);
