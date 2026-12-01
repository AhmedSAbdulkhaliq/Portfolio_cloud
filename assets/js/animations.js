/**
 * Animations, Three.js 3D Cloud Core & Interactive Motion Effects
 * Respects prefers-reduced-motion and software-WebGL (SwiftShader) budgets.
 */
(function () {
  'use strict';

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function detectSoftwareGl() {
    try {
      var probeCanvas = document.createElement('canvas');
      var gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (!gl) return true;
      var ext = gl.getExtension('WEBGL_debug_renderer_info');
      var param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      var gpu = String(gl.getParameter(param) || '');
      var lose = gl.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch (_e) {
      return true;
    }
  }

  function initHeroThreeScene() {
    var mount = document.getElementById('hero3dMount');
    var fallback = document.getElementById('hero3dFallback');
    if (!mount || !window.ThreeCloudVendor || !window.ThreeCloudVendor.THREE) {
      if (fallback) fallback.classList.add('is-active');
      return;
    }

    var THREE = window.ThreeCloudVendor.THREE;
    var RoomEnvironment = window.ThreeCloudVendor.RoomEnvironment;
    var isSoftwareGl = detectSoftwareGl();
    var reduced = prefersReducedMotion();

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch (_err) {
      if (fallback) fallback.classList.add('is-active');
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = false;

    var width = mount.clientWidth || 520;
    var height = mount.clientHeight || 460;
    renderer.setSize(width, height);
    renderer.domElement.setAttribute('data-testid', 'hero-3d-canvas');
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D Cloud Infrastructure Core');
    mount.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.7, 7.2);
    camera.lookAt(0, 0, 0);

    // Studio IBL reflections so metallic/anodized surfaces gleam cleanly
    var pmremGenerator = new THREE.PMREMGenerator(renderer);
    var envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Warm/cool 3-point lighting rig
    var hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0b1220, 0.9);
    scene.add(hemiLight);

    var keyLight = new THREE.DirectionalLight(0xfff4e6, 2.2);
    keyLight.position.set(4.5, 6, 5);
    scene.add(keyLight);

    var rimLight = new THREE.DirectionalLight(0x22d3ee, 1.4);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    // Composite 3D Cloud & Security Group (12 distinct parts)
    var cloudRoot = new THREE.Group();
    scene.add(cloudRoot);

    // Part 1: Central encrypted compute core (faceted icosahedron)
    var coreGeo = new THREE.IcosahedronGeometry(0.88, 1);
    var coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.25,
      metalness: 0.75,
      roughness: 0.18,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    });
    var coreMesh = new THREE.Mesh(coreGeo, coreMat);
    cloudRoot.add(coreMesh);

    // Part 2: Inner wireframe security cage
    var cageGeo = new THREE.IcosahedronGeometry(1.18, 1);
    var cageMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    var cageMesh = new THREE.Mesh(cageGeo, cageMat);
    cloudRoot.add(cageMesh);

    // Parts 3-7: Sculpted cloud-cluster lobes (varied roughness/metalness)
    var lobeMatLight = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      metalness: 0.28,
      roughness: 0.52,
    });
    var lobeMatSlate = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      metalness: 0.58,
      roughness: 0.28,
    });
    var lobeSpecs = [
      { r: 0.64, pos: [-0.95, 0.12, 0.18], mat: lobeMatLight },
      { r: 0.54, pos: [0.98, 0.08, 0.15], mat: lobeMatLight },
      { r: 0.72, pos: [0.05, 0.58, -0.15], mat: lobeMatSlate },
      { r: 0.48, pos: [-0.55, -0.38, 0.42], mat: lobeMatSlate },
      { r: 0.5, pos: [0.6, -0.35, -0.35], mat: lobeMatLight },
    ];
    var lobeGeoCache = [];
    for (var i = 0; i < lobeSpecs.length; i += 1) {
      var spec = lobeSpecs[i];
      var lGeo = new THREE.DodecahedronGeometry(spec.r, 1);
      lobeGeoCache.push(lGeo);
      var lobe = new THREE.Mesh(lGeo, spec.mat);
      lobe.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      cloudRoot.add(lobe);
    }

    // Parts 8-9: Dual concentric security perimeter rings
    var ring1Geo = new THREE.TorusGeometry(2.05, 0.032, 14, 72);
    var ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.35,
      metalness: 0.85,
      roughness: 0.2,
    });
    var ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.12, 0);
    cloudRoot.add(ring1);

    var ring2Geo = new THREE.TorusGeometry(2.45, 0.026, 14, 72);
    var ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 0.3,
      metalness: 0.82,
      roughness: 0.22,
    });
    var ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.25, 0.2);
    cloudRoot.add(ring2);

    // Parts 10-15: 6 Orbiting AWS-inspired service satellite nodes
    var satGroup = new THREE.Group();
    cloudRoot.add(satGroup);
    var satGeo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
    var satColors = [0x3b82f6, 0x22d3ee, 0x10b981, 0x8b5cf6, 0x3b82f6, 0x22d3ee];
    var satMats = [];
    var satellites = [];
    for (var s = 0; s < 6; s += 1) {
      var sMat = new THREE.MeshStandardMaterial({
        color: satColors[s],
        emissive: satColors[s],
        emissiveIntensity: 0.22,
        metalness: 0.7,
        roughness: 0.25,
      });
      satMats.push(sMat);
      var sat = new THREE.Mesh(satGeo, sMat);
      var angle = (s / 6) * Math.PI * 2;
      sat.position.set(
        Math.cos(angle) * 2.25,
        Math.sin(angle * 2) * 0.55,
        Math.sin(angle) * 2.25
      );
      satGroup.add(sat);
      satellites.push(sat);
    }

    // Subtle 3D data particle field around cloud
    var pCount = 90;
    var pPositions = new Float32Array(pCount * 3);
    for (var p = 0; p < pCount; p += 1) {
      var theta = (p / pCount) * Math.PI * 2 * 3;
      var radius = 2.4 + (p % 5) * 0.35;
      pPositions[p * 3] = Math.cos(theta) * radius;
      pPositions[p * 3 + 1] = ((p % 9) - 4) * 0.42;
      pPositions[p * 3 + 2] = Math.sin(theta) * radius;
    }
    var pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    var pMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.05,
      transparent: true,
      opacity: 0.7,
    });
    var particleField = new THREE.Points(pGeo, pMat);
    scene.add(particleField);

    // Pre-allocated state for mouse parallax & zero-GC animation
    var targetPointerX = 0;
    var targetPointerY = 0;
    var currentPointerX = 0;
    var currentPointerY = 0;
    var stage = document.getElementById('heroVisualStage');
    var heroSection = document.getElementById('home');
    var parallaxSource = heroSection || stage;
    if (parallaxSource && !reduced) {
      parallaxSource.addEventListener(
        'pointermove',
        function (ev) {
          var inStage = stage && stage.contains(ev.target);
          var refEl = inStage ? stage : parallaxSource;
          var rect = refEl.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var scaleX = inStage ? 0.9 : 0.45;
          var scaleY = inStage ? 0.65 : 0.32;
          targetPointerX = ((ev.clientX - rect.left) / rect.width - 0.5) * scaleX;
          targetPointerY = ((ev.clientY - rect.top) / rect.height - 0.5) * scaleY;
        },
        { passive: true }
      );
      parallaxSource.addEventListener('pointerleave', function () {
        targetPointerX = 0;
        targetPointerY = 0;
      });
    }

    // ResizeObserver keeps viewport crisp without scrollbars
    function handleResize() {
      var w = mount.clientWidth;
      var h = mount.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reduced) renderer.render(scene, camera);
    }

    if (typeof ResizeObserver !== 'undefined') {
      var ro = new ResizeObserver(handleResize);
      ro.observe(mount);
    } else {
      window.addEventListener('resize', handleResize);
    }

    renderer.domElement.addEventListener('webglcontextlost', function (ev) {
      ev.preventDefault();
      if (fallback) fallback.classList.add('is-active');
    });

    // Software-WebGL fence pacing helper (prevents Chromium screenshot stall)
    var frameId = 0;
    var isDestroyed = false;

    function afterDraw(cb) {
      var gl = renderer.getContext();
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      var sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      var poll = function () {
        if (isDestroyed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        var state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    var lastTime = performance.now();
    var elapsed = 0;

    function tick(now) {
      if (isDestroyed) return;
      var cur = typeof now === 'number' ? now : performance.now();
      var dt = Math.min((cur - lastTime) / 1000, 0.1);
      lastTime = cur;
      elapsed += dt;

      var damp = 1 - Math.exp(-5 * dt);
      currentPointerX += (targetPointerX - currentPointerX) * damp;
      currentPointerY += (targetPointerY - currentPointerY) * damp;

      cloudRoot.rotation.y = elapsed * 0.28 + currentPointerX;
      cloudRoot.rotation.x = Math.sin(elapsed * 0.5) * 0.08 + currentPointerY;
      cloudRoot.position.y = Math.sin(elapsed * 1.1) * 0.11;

      camera.position.x = currentPointerX * 0.45;
      camera.position.y = 0.7 - currentPointerY * 0.35;
      camera.lookAt(0, 0, 0);

      cageMesh.rotation.y = -elapsed * 0.18;
      ring1.rotation.z = elapsed * 0.35;
      ring2.rotation.z = -elapsed * 0.25;
      satGroup.rotation.y = elapsed * 0.42;
      particleField.rotation.y = -elapsed * 0.08;

      for (var j = 0; j < satellites.length; j += 1) {
        satellites[j].rotation.x += dt * 0.9;
        satellites[j].rotation.y += dt * 0.7;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    // Initial render
    renderer.render(scene, camera);
    if (!reduced) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    window.addEventListener('beforeunload', function () {
      isDestroyed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      lobeMatLight.dispose();
      lobeMatSlate.dispose();
      for (var k = 0; k < lobeGeoCache.length; k += 1) lobeGeoCache[k].dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      satGeo.dispose();
      for (var m = 0; m < satMats.length; m += 1) satMats[m].dispose();
      pGeo.dispose();
      pMat.dispose();
      envTexture.dispose();
      renderer.dispose();
    });
  }

  function initHeroParticles() {
    var canvas = document.getElementById('heroParticlesCanvas');
    if (!canvas || prefersReducedMotion()) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var particles = [];
    var count = 34;

    function resize() {
      canvas.width = canvas.offsetWidth || window.innerWidth;
      canvas.height = canvas.offsetHeight || 640;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    for (var i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: 1.2 + Math.random() * 1.6,
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var isLight = document.documentElement.getAttribute('data-theme') === 'light';
      ctx.fillStyle = isLight ? 'rgba(37, 99, 235, 0.28)' : 'rgba(34, 211, 238, 0.35)';
      ctx.strokeStyle = isLight ? 'rgba(37, 99, 235, 0.09)' : 'rgba(59, 130, 246, 0.12)';
      ctx.lineWidth = 1;

      for (var i = 0; i < particles.length; i += 1) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (var j = i + 1; j < particles.length; j += 1) {
          var p2 = particles[j];
          var dx = p.x - p2.x;
          var dy = p.y - p2.y;
          var distSq = dx * dx + dy * dy;
          if (distSq < 15000) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      window.requestAnimationFrame(draw);
    }

    if (!detectSoftwareGl()) {
      window.requestAnimationFrame(draw);
    } else {
      // Static single draw on software WebGL to avoid CPU overhead
      draw();
    }
  }

  function initScrollProgress() {
    var bar = document.getElementById('scrollProgressBar');
    if (!bar) return;

    function update() {
      var doc = document.documentElement;
      var maxScroll = doc.scrollHeight - window.innerHeight;
      var progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initScrollRevealAndCounters() {
    var reveals = document.querySelectorAll('.reveal-on-scroll');
    var counters = document.querySelectorAll('[data-count-target]');

    function animateCounter(el) {
      if (el.getAttribute('data-counted') === '1') return;
      el.setAttribute('data-counted', '1');
      var target = parseInt(el.getAttribute('data-count-target') || '0', 10);
      var suffix = el.getAttribute('data-count-suffix') || '';
      var pad = parseInt(el.getAttribute('data-count-pad') || '0', 10);
      if (prefersReducedMotion()) {
        el.textContent = String(target).padStart(pad, '0') + suffix;
        return;
      }
      var start = performance.now();
      var duration = 650;
      function step(now) {
        var t = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - t, 3);
        var val = Math.round(target * eased);
        el.textContent = String(val).padStart(pad, '0') + suffix;
        if (t < 1) window.requestAnimationFrame(step);
      }
      window.requestAnimationFrame(step);
    }

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      for (var i = 0; i < reveals.length; i += 1) reveals[i].classList.add('is-visible');
      for (var j = 0; j < counters.length; j += 1) animateCounter(counters[j]);
      return;
    }

    document.documentElement.classList.add('js-motion-ready');

    var observer = new IntersectionObserver(
      function (entries) {
        for (var k = 0; k < entries.length; k += 1) {
          if (entries[k].isIntersecting) {
            entries[k].target.classList.add('is-visible');
            var innerCounters = entries[k].target.querySelectorAll('[data-count-target]');
            for (var c = 0; c < innerCounters.length; c += 1) {
              animateCounter(innerCounters[c]);
            }
            observer.unobserve(entries[k].target);
          }
        }
      },
      { threshold: 0.12 }
    );

    for (var r = 0; r < reveals.length; r += 1) {
      observer.observe(reveals[r]);
    }
  }

  function initDesktopPointerEffects() {
    if (prefersReducedMotion()) return;
    if (typeof window.matchMedia === 'function' && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    var glow = document.getElementById('mouseGlow');
    var cursor = document.getElementById('customCursorRing');
    var rafPending = false;
    var pointerX = -500;
    var pointerY = -500;
    var pointerInside = false;

    var activeTiltCard = null;
    var activeSpotCard = null;
    var activeMagneticBtn = null;

    function resetTiltCard() {
      if (!activeTiltCard) return;
      activeTiltCard.classList.remove('is-tilting');
      activeTiltCard.style.transform = '';
      activeTiltCard = null;
    }

    function resetMagneticBtn() {
      if (!activeMagneticBtn) return;
      activeMagneticBtn.classList.remove('is-magnetizing');
      activeMagneticBtn.style.transform = '';
      activeMagneticBtn = null;
    }

    function updatePosition() {
      rafPending = false;
      if (!pointerInside) return;
      if (glow) {
        glow.style.transform = 'translate3d(' + (pointerX - 210) + 'px, ' + (pointerY - 210) + 'px, 0)';
        glow.classList.add('is-visible');
      }
      if (cursor) {
        cursor.style.transform = 'translate3d(' + pointerX + 'px, ' + pointerY + 'px, 0)';
        cursor.classList.add('is-visible');
      }
    }

    document.addEventListener(
      'pointermove',
      function (ev) {
        if (ev.pointerType && ev.pointerType !== 'mouse' && ev.pointerType !== 'pen') return;
        pointerInside = true;
        pointerX = ev.clientX;
        pointerY = ev.clientY;
        if (!rafPending) {
          rafPending = true;
          window.requestAnimationFrame(updatePosition);
        }

        var targetEl = ev.target && ev.target.nodeType === 1 ? ev.target : null;

        // Delegated card spotlight tracking (survives dynamic filtering & language toggles)
        var spotCard = targetEl ? targetEl.closest('.cloud-card, .skill-item-card') : null;
        if (activeSpotCard && activeSpotCard !== spotCard) {
          activeSpotCard = null;
        }
        if (spotCard) {
          activeSpotCard = spotCard;
          var sRect = spotCard.getBoundingClientRect();
          if (sRect.width && sRect.height) {
            spotCard.style.setProperty('--mx', ((ev.clientX - sRect.left) / sRect.width * 100).toFixed(1) + '%');
            spotCard.style.setProperty('--my', ((ev.clientY - sRect.top) / sRect.height * 100).toFixed(1) + '%');
          }
        }

        // Delegated 3D tilt cards (compositor transform only)
        var tiltCard = targetEl ? targetEl.closest('.tilt-card') : null;
        if (activeTiltCard && activeTiltCard !== tiltCard) {
          resetTiltCard();
        }
        if (tiltCard) {
          activeTiltCard = tiltCard;
          tiltCard.classList.add('is-tilting');
          var tRect = tiltCard.getBoundingClientRect();
          if (tRect.width && tRect.height) {
            var rx = ((ev.clientY - tRect.top) / tRect.height - 0.5) * -6;
            var ry = ((ev.clientX - tRect.left) / tRect.width - 0.5) * 6;
            tiltCard.style.transform =
              'perspective(800px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-3px)';
          }
        }

        // Delegated magnetic CTA buttons
        var magBtn = targetEl ? targetEl.closest('.magnetic-btn') : null;
        if (activeMagneticBtn && activeMagneticBtn !== magBtn) {
          resetMagneticBtn();
        }
        if (magBtn) {
          activeMagneticBtn = magBtn;
          magBtn.classList.add('is-magnetizing');
          var bRect = magBtn.getBoundingClientRect();
          if (bRect.width && bRect.height) {
            var dx = ((ev.clientX - bRect.left) / bRect.width - 0.5) * 9;
            var dy = ((ev.clientY - bRect.top) / bRect.height - 0.5) * 6 - 2;
            magBtn.style.transform = 'translate3d(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px, 0)';
          }
        }
      },
      { passive: true }
    );

    document.addEventListener(
      'pointerover',
      function (ev) {
        if (!cursor) return;
        var targetEl = ev.target && ev.target.nodeType === 1 ? ev.target : null;
        var interactive = targetEl
          ? targetEl.closest('a, button, input, textarea, select, [role="button"], .arch-node-btn, .floating-service-node, .tilt-card')
          : null;
        cursor.classList.toggle('is-active', Boolean(interactive));
      },
      { passive: true }
    );

    function hidePointerOverlays() {
      pointerInside = false;
      if (glow) glow.classList.remove('is-visible');
      if (cursor) {
        cursor.classList.remove('is-visible');
        cursor.classList.remove('is-active');
      }
      resetTiltCard();
      resetMagneticBtn();
      activeSpotCard = null;
    }

    document.documentElement.addEventListener('pointerleave', hidePointerOverlays);
    window.addEventListener('blur', hidePointerOverlays);
  }

  window.PortfolioAnimations = {
    initHeroThreeScene: initHeroThreeScene,
    initHeroParticles: initHeroParticles,
    initScrollProgress: initScrollProgress,
    initScrollRevealAndCounters: initScrollRevealAndCounters,
    initDesktopPointerEffects: initDesktopPointerEffects,
  };
})();
