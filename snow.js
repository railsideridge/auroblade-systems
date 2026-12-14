(function () {
  var canvas = document.getElementById("gold-snow-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var w = (canvas.width = window.innerWidth);
  var h = (canvas.height = window.innerHeight);
  var palette = ["#ffe699", "#f5c85c", "#e6b03c", "#fff3cc", "#c99224"];
  var flakes = [];
  var bursts = [];

  window.addEventListener("resize", function () {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  function createFlake(x, y, burst) {
    var angle = Math.random() * Math.PI * 2;
    var speed = burst ? Math.random() * 4.8 + 1.2 : Math.random() * 0.45 + 0.15;
    return {
      x: x !== undefined ? x : Math.random() * w,
      y: y !== undefined ? y : Math.random() * h,
      vx: burst ? Math.cos(angle) * speed : (Math.random() - 0.5) * 0.55,
      vy: burst ? Math.sin(angle) * speed : speed,
      size: burst ? Math.random() * 2.8 + 0.8 : Math.random() * 2.2 + 0.6,
      alpha: burst ? 1 : Math.random() * 0.75 + 0.25,
      decay: burst ? Math.random() * 0.016 + 0.011 : 0,
      color: palette[Math.floor(Math.random() * palette.length)],
      spin: Math.random() * Math.PI * 2,
      spinSpeed: (Math.random() - 0.5) * 0.12
    };
  }

  var count = Math.min(115, Math.floor((w * h) / 11000));
  for (var i = 0; i < count; i++) {
    flakes.push(createFlake(undefined, undefined, false));
  }

  function explodeGold(x, y, amount) {
    for (var i = 0; i < amount; i++) {
      bursts.push(createFlake(x, y, true));
    }
  }

  setTimeout(function () { explodeGold(w * 0.35, h * 0.3, 48); }, 350);
  setInterval(function () {
    explodeGold(w * (0.2 + Math.random() * 0.6), h * (0.18 + Math.random() * 0.45), 28);
  }, 4000);
  window.addEventListener("pointerdown", function (e) { explodeGold(e.clientX, e.clientY, 26); });

  function drawDiamond(f) {
    if (f.alpha <= 0) return;
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.spin);
    ctx.globalAlpha = Math.max(0, f.alpha);
    ctx.fillStyle = f.color;
    ctx.shadowBlur = 9;
    ctx.shadowColor = "#f5c85c";
    ctx.beginPath();
    ctx.moveTo(0, -f.size * 1.4);
    ctx.lineTo(f.size, 0);
    ctx.lineTo(0, f.size * 1.4);
    ctx.lineTo(-f.size, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.x += f.vx + Math.sin(f.spin * 0.5) * 0.25;
      f.y += f.vy;
      f.spin += f.spinSpeed;
      if (f.y > h + 10) { f.y = -10; f.x = Math.random() * w; }
      if (f.x > w + 10) f.x = -10;
      if (f.x < -10) f.x = w + 10;
      drawDiamond(f);
    }
    for (var j = bursts.length - 1; j >= 0; j--) {
      var b = bursts[j];
      b.x += b.vx;
      b.y += b.vy;
      b.vx *= 0.96;
      b.vy = b.vy * 0.96 + 0.04;
      b.spin += b.spinSpeed;
      b.alpha -= b.decay;
      drawDiamond(b);
      if (b.alpha <= 0) bursts.splice(j, 1);
    }
    requestAnimationFrame(animate);
  }
  animate();

  document.querySelectorAll("[data-tilt]").forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = "perspective(900px) rotateY(" + (x * 8) + "deg) rotateX(" + (-y * 8) + "deg) translateY(-4px)";
    });
    card.addEventListener("mouseleave", function () {
      card.style.transform = "";
    });
  });
})();
