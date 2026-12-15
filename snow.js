(function () {
  var stripeUrl = "https://buy.stripe.com/5kQ7sMcW4d2H3xNgqS9ws0a";
  var portalUrl = "https://instant-ai-agent.netlify.app";
  var phoneHref = "tel:+19059643760";
  var phoneText = "(905) 964-3760";

  var fontLink = document.createElement("link");
  fontLink.rel = "stylesheet";
  fontLink.href = "https://googleapis.com";
  document.head.appendChild(fontLink);

  document.body.innerHTML = [
    '<canvas id="gold-snow-canvas" aria-hidden="true"></canvas>',
    '<div class="ambient-orb orb-1" aria-hidden="true"></div>',
    '<div class="ambient-orb orb-2" aria-hidden="true"></div>',
    '<div class="page-wrap">',
      '<header>',
        '<a href="#" class="brand">',
          '<img src="IMG_5274.png" alt="Agent in a Box" class="brand-mascot" />',
          '<span>Agent in a Box <small>by Auroblade Systems</small></span>',
        '</a>',
        '<a href="' + portalUrl + '" class="btn btn-glass" style="padding: 9px 16px; font-size: 14px;">Client Sign in &rarr;</a>',
      '</header>',
      '<main class="hero-grid">',
        '<section>',
          '<div class="badge"><i aria-hidden="true"></i> 24/7 AI Receptionist &amp; Instant Quotes</div>',
          '<h1>Your front desk,<br /><em>always picking up.</em></h1>',
          '<p class="hero-sub">An AI receptionist answers your phone 24/7, reads your inbox, turns every inquiry into a priced quote, logs it in your live dashboard, and collects the Stripe deposit &mdash; before they\'ve hung up.</p>',
         <div class="hero-video-wrap"><video class="hero-video" src="ScreenRecording_12-14-2026%2021-49-54_1.mov" controls playsinline preload="metadata" poster="IMG_5274.png"></video></div>', '<div class="cta-row">',
            '<a href="' + stripeUrl + '" class="btn btn-gold">Get Started Now &rarr;</a>',
            '<a href="' + phoneHref + '" class="btn btn-glass">Call ' + phoneText + '</a>',
          '</div>',
          '<ol class="steps">',
            '<li><b>Call or email comes in</b><span>24/7 AI voice receptionist + instant inbox capture</span></li>',
            '<li><b>Quote is drafted</b><span>Matched automatically to your custom price list</span></li>',
            '<li><b>Logged &amp; sent</b><span>Saved to your live dashboard + emailed with spreadsheet</span></li>',
            '<li><b>Deposit collected</b><span>Client accepts and pays by card via Stripe on the spot</span></li>',
          '</ol>',
          '<p class="industries">Built in Ontario for groomers, salons, spas, gyms, clinics, contractors, law &amp; accounting offices, realtors and shops.</p>',
        '</section>',
        '<aside class="glass-card portal-card float-slow" data-tilt>',
          '<div class="card-mascot-wrap"><img src="IMG_5274.png" alt="Agent in a Box Mascot" class="card-mascot" /></div>',
          '<h2>Ready to go live?</h2>',
          '<p class="sub">Activate your Auroblade Systems workspace or call directly with questions.</p>',
          '<div class="feature-pills">',
            '<div class="feature-pill"><strong>1. Upload Your Price List</strong>Your AI only quotes exact rates from your custom service menu.</div>',
            '<div class="feature-pill"><strong>2. Connect Stripe &amp; Phone Line</strong>Collect deposits automatically before the caller even hangs up.</div>',
            '<div class="feature-pill"><strong>3. Live Spreadsheet &amp; Alerts</strong>Every call, transcript, and paid quote logged in real time.</div>',
          '</div>',
          '<a href="' + stripeUrl + '" class="btn btn-gold">Activate Your AI Receptionist &rarr;</a>',
          '<a href="' + phoneHref + '" class="btn btn-glass">Call ' + phoneText + '</a>',
          '<div class="card-links">',
            '<a href="' + portalUrl + '" class="text-link">Already a client? Sign in</a>',
            '<a href="mailto:support@auroblade.ca?subject=Custom%20AI%20Receptionist%20Setup" class="text-link">Book custom setup</a>',
          '</div>',
        '</aside>',
      '</main>',
      '<section class="agent-gallery-section">',
        '<div class="gallery-head">',
          '<h2>Meet Your 24/7 Front Desk Team</h2>',
          '<p>Every call, inbox enquiry, spreadsheet entry, and card deposit handled automatically.</p>',
        '</div>',
        '<div class="agent-grid">',
          '<div class="glass-card agent-tile" data-tilt data-preview="IMG_5275.png" data-title="24/7 Voice Receptionist">',
            '<img src="IMG_5275.png" alt="24/7 Voice Receptionist" />',
            '<strong>Always Answering</strong>',
            '<span>Picks up every call day or night with natural voice</span>',
          '</div>',
          '<div class="glass-card agent-tile" data-tilt data-preview="IMG_5277.webp" data-title="Instant Quote Drafting">',
            '<img src="IMG_5277.webp" alt="Instant Quote Drafting" />',
            '<strong>Precision Quoting</strong>',
            '<span>Matches requests directly to your custom price list</span>',
          '</div>',
          '<div class="glass-card agent-tile" data-tilt data-preview="IMG_5278.png" data-title="Live Spreadsheet & Alerts">',
            '<img src="IMG_5278.png" alt="Live Spreadsheet & Alerts" />',
            '<strong>Auto-Logged &amp; Sent</strong>',
            '<span>Updates your live log and emails .xlsx summaries</span>',
          '</div>',
          '<div class="glass-card agent-tile" data-tilt data-preview="IMG_5279.png" data-title="Instant Stripe Deposits">',
            '<img src="IMG_5279.png" alt="Instant Stripe Deposits" />',
            '<strong>Paid Before Hang-Up</strong>',
            '<span>Collects card deposits directly to your Stripe account</span>',
          '</div>',
        '</div>',
      '</section>',
      '<footer>',
        '<span>&copy; 2026 Auroblade Systems &middot; West Lincoln, Ontario</span>',
        '<div class="foot-links">',
          '<a href="mailto:support@auroblade.ca?subject=Privacy%20Policy%20Request" class="text-link">Privacy Policy</a>',
          '<span>&middot;</span>',
          '<a href="mailto:support@auroblade.ca?subject=Terms%20of%20Service%20Request" class="text-link">Terms of Service</a>',
          '<span>&middot;</span>',
          '<a href="mailto:support@auroblade.ca" class="text-link">Support</a>',
        '</div>',
      '</footer>',
    '</div>',
    '<div id="img-modal" class="modal-backdrop">',
      '<div class="glass-card modal-box" style="text-align:center;">',
        '<div class="modal-head">',
          '<h3 id="img-modal-title">Agent Preview</h3>',
          '<button type="button" id="img-modal-close" class="close-btn" aria-label="Close">&times;</button>',
        '</div>',
        '<img id="img-modal-src" src="" alt="Preview" style="width:100%; border-radius:14px; border:1px solid rgba(245,200,92,0.4);" />',
      '</div>',
    '</div>'
  ].join("");

  /* Image Lightbox Preview */
  var imgModal = document.getElementById("img-modal");
  var imgModalTitle = document.getElementById("img-modal-title");
  var imgModalSrc = document.getElementById("img-modal-src");
  document.querySelectorAll("[data-preview]").forEach(function (tile) {
    tile.addEventListener("click", function () {
      imgModalSrc.src = tile.getAttribute("data-preview");
      imgModalTitle.textContent = tile.getAttribute("data-title");
      imgModal.classList.add("open");
    });
  });
  document.getElementById("img-modal-close").addEventListener("click", function () {
    imgModal.classList.remove("open");
  });
  imgModal.addEventListener("click", function (e) {
    if (e.target === imgModal) imgModal.classList.remove("open");
  });

  /* Exploding Fine Gold-Flake Snow Engine */
  var canvas = document.getElementById("gold-snow-canvas");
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
