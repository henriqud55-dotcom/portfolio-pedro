/* asterisco-3d.js — estrela 3D do hero (three.js r128)
   Extruda a forma REAL do seu SVG (2 camadas: laranja na frente, off-white atrás),
   com bisel arredondado, luz de estúdio e animação líquida. */
(function () {
  'use strict';

  var CAMADA_BRANCA = ["M18.8795 9.37576C19.1513 8.17284 20.8652 8.17284 21.137 9.37576L21.9306 12.8894C22.1067 13.669 23.0014 14.0396 23.6772 13.6128L26.7229 11.6895C27.7656 11.0311 28.9776 12.243 28.3191 13.2858L26.3958 16.3315C25.9691 17.0073 26.3397 17.9019 27.1193 18.078L30.6329 18.8717C31.8358 19.1434 31.8358 20.8574 30.6329 21.1291L27.1193 21.9228C26.3397 22.0989 25.9691 22.9936 26.3958 23.6694L28.3191 26.7151C28.9776 27.7578 27.7656 28.9698 26.7229 28.3113L23.6772 26.388C23.0014 25.9613 22.1067 26.3319 21.9306 27.1115L21.137 30.6251C20.8652 31.828 19.1513 31.828 18.8795 30.6251L18.0859 27.1115C17.9098 26.3319 17.0151 25.9613 16.3393 26.388L13.2936 28.3113C12.2509 28.9698 11.0389 27.7578 11.6973 26.7151L13.6206 23.6694C14.0474 22.9936 13.6768 22.0989 12.8972 21.9228L9.38357 21.1291C8.18065 20.8574 8.18065 19.1434 9.38357 18.8717L12.8972 18.078C13.6768 17.9019 14.0474 17.0073 13.6206 16.3315L11.6973 13.2858C11.0389 12.243 12.2509 11.0311 13.2936 11.6895L16.3393 13.6128C17.0151 14.0396 17.9098 13.669 18.0859 12.8894L18.8795 9.37576Z", "M15.6689 13.1063C15.433 11.2308 17.9032 10.3366 18.9224 11.9286V11.9286C19.5829 12.9603 21.0657 13.0276 21.817 12.06V12.06C22.9763 10.5671 25.3553 11.6815 24.9503 13.5278V13.5278C24.6878 14.7245 25.6887 15.8205 26.9042 15.6676V15.6676C28.7796 15.4317 29.6738 17.9019 28.0819 18.9211V18.9211C27.0501 19.5816 26.9828 21.0644 27.9504 21.8157V21.8157C29.4434 22.975 28.3289 25.354 26.4826 24.949V24.949C25.286 24.6865 24.1899 25.6874 24.3428 26.9029V26.9029C24.5788 28.7783 22.1085 29.6725 21.0893 28.0806V28.0806C20.4288 27.0488 18.9461 26.9815 18.1947 27.9491V27.9491C17.0354 29.4421 14.6564 28.3276 15.0614 26.4813V26.4813C15.3239 25.2847 14.323 24.1886 13.1076 24.3415V24.3415C11.2321 24.5774 10.3379 22.1072 11.9299 21.088V21.088C12.9616 20.4275 13.0289 18.9447 12.0613 18.1934V18.1934C10.5684 17.0341 11.6828 14.6551 13.5291 15.0601V15.0601C14.7258 15.3226 15.8218 14.3217 15.6689 13.1063V13.1063Z"];
  var CAMADA_LARANJA = ["M19.3136 11.1034C19.5485 10.0638 21.0297 10.0638 21.2645 11.1034L21.9504 14.1398C22.1026 14.8136 22.8757 15.1338 23.4597 14.765L26.0918 13.1029C26.9929 12.5339 28.0403 13.5813 27.4713 14.4824L25.8092 17.1145C25.4404 17.6985 25.7606 18.4717 26.4344 18.6238L29.4708 19.3097C30.5104 19.5446 30.5104 21.0258 29.4708 21.2606L26.4344 21.9465C25.7606 22.0987 25.4404 22.8718 25.8092 23.4558L27.4713 26.0879C28.0403 26.989 26.9929 28.0364 26.0918 27.4674L23.4597 25.8053C22.8757 25.4365 22.1026 25.7567 21.9504 26.4305L21.2645 29.4669C21.0297 30.5065 19.5485 30.5065 19.3136 29.4669L18.6278 26.4305C18.4756 25.7567 17.7024 25.4365 17.1184 25.8053L14.4863 27.4674C13.5852 28.0364 12.5378 26.989 13.1069 26.0879L14.7689 23.4558C15.1377 22.8718 14.8175 22.0987 14.1438 21.9465L11.1073 21.2606C10.0678 21.0258 10.0677 19.5446 11.1073 19.3097L14.1438 18.6238C14.8175 18.4717 15.1377 17.6985 14.7689 17.1145L13.1069 14.4824C12.5378 13.5813 13.5852 12.5339 14.4863 13.1029L17.1184 14.765C17.7024 15.1338 18.4756 14.8136 18.6278 14.1398L19.3136 11.1034Z", "M16.541 14.325C16.3371 12.7043 18.4718 11.9315 19.3526 13.3073V13.3073C19.9234 14.1989 21.2048 14.2571 21.8541 13.4209V13.4209C22.856 12.1307 24.9119 13.0938 24.5619 14.6894V14.6894C24.335 15.7235 25.2 16.6707 26.2504 16.5385V16.5385C27.8711 16.3346 28.6439 18.4694 27.2681 19.3502V19.3502C26.3765 19.921 26.3183 21.2024 27.1545 21.8517V21.8517C28.4447 22.8535 27.4816 24.9095 25.886 24.5595V24.5595C24.8519 24.3326 23.9047 25.1975 24.0369 26.2479V26.2479C24.2408 27.8687 22.106 28.6414 21.2252 27.2657V27.2657C20.6544 26.3741 19.373 26.3159 18.7237 27.1521V27.1521C17.7219 28.4423 15.6659 27.4792 16.0159 25.8836V25.8836C16.2428 24.8495 15.3779 23.9023 14.3275 24.0344V24.0344C12.7067 24.2383 11.934 22.1036 13.3097 21.2228V21.2228C14.2013 20.652 14.2595 19.3706 13.4233 18.7213V18.7213C12.1331 17.7194 13.0962 15.6635 14.6918 16.0135V16.0135C15.7259 16.2403 16.6731 15.3754 16.541 14.325V14.325Z"];
  var CENTRO = 20, RAIO = 11.83;          // centro e raio do SVG original (viewBox 41)
  var OPC = { depth: 0.14, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.055,
              bevelOffset: -0.055, bevelSegments: 7, steps: 1 };  // offset negativo = mantém a silhueta

  /* Lê o path (M, L, H, V, C, Z) e devolve um THREE.Shape normalizado (raio ~1, y para cima) */
  function contorno(d) {
    var t = d.match(/[MCLVHZ]|-?\d*\.?\d+/g), i = 0, x = 0, y = 0, cmd = null, pts = [];
    function num() { return parseFloat(t[i++]); }
    function add(px, py) {
      var X = (px - CENTRO) / RAIO, Y = -(py - CENTRO) / RAIO, u = pts[pts.length - 1];
      if (!u || Math.hypot(u.x - X, u.y - Y) > 1e-5) pts.push(new THREE.Vector2(X, Y));  // sem pontos repetidos (evita NaN)
    }
    while (i < t.length) {
      if (/[A-Z]/.test(t[i])) cmd = t[i++];
      if (cmd === 'M') { x = num(); y = num(); add(x, y); cmd = 'L'; }
      else if (cmd === 'L') { x = num(); y = num(); add(x, y); }
      else if (cmd === 'H') { x = num(); add(x, y); }
      else if (cmd === 'V') { y = num(); add(x, y); }
      else if (cmd === 'C') {
        var a = num(), b = num(), c = num(), e = num(), f = num(), g = num();
        for (var k = 1; k <= 14; k++) {
          var s = k / 14, m = 1 - s;
          add(m*m*m*x + 3*m*m*s*a + 3*m*s*s*c + s*s*s*f, m*m*m*y + 3*m*m*s*b + 3*m*s*s*e + s*s*s*g);
        }
        x = f; y = g;
      } else { if (cmd !== 'Z') i++; cmd = null; }
    }
    if (pts.length > 2 && Math.hypot(pts[0].x - pts[pts.length-1].x, pts[0].y - pts[pts.length-1].y) < 1e-5) pts.pop();
    return new THREE.Shape(pts);
  }

  /* Normais suaves no bisel (por ângulo), mantendo as faces planas da frente e do fundo retas */
  function suavizar(geo, graus) {
    var p = geo.attributes.position.array, n = p.length / 3, lim = Math.cos(graus * Math.PI / 180);
    var fn = new Float32Array(p.length), mapa = {}, saida = new Float32Array(p.length), v, w, k;
    for (v = 0; v < n; v += 3) {
      var ax = p[v*3], ay = p[v*3+1], az = p[v*3+2];
      var ux = p[v*3+3]-ax, uy = p[v*3+4]-ay, uz = p[v*3+5]-az, vx = p[v*3+6]-ax, vy = p[v*3+7]-ay, vz = p[v*3+8]-az;
      var nx = uy*vz - uz*vy, ny = uz*vx - ux*vz, nz = ux*vy - uy*vx, l = Math.hypot(nx, ny, nz) || 1;
      for (k = 0; k < 3; k++) { fn[(v+k)*3] = nx/l; fn[(v+k)*3+1] = ny/l; fn[(v+k)*3+2] = nz/l; }
    }
    function chave(i) { return Math.round(p[i*3]*1e4) + ',' + Math.round(p[i*3+1]*1e4) + ',' + Math.round(p[i*3+2]*1e4); }
    for (v = 0; v < n; v++) { k = chave(v); (mapa[k] = mapa[k] || []).push(v); }
    for (v = 0; v < n; v++) {
      var fx = fn[v*3], fy = fn[v*3+1], fz = fn[v*3+2], sx = fx, sy = fy, sz = fz;
      if (Math.abs(fz) <= 0.999) {
        sx = sy = sz = 0;
        var grupo = mapa[chave(v)];
        for (k = 0; k < grupo.length; k++) {
          w = grupo[k];
          if (Math.abs(fn[w*3+2]) > 0.999) continue;
          if (fx*fn[w*3] + fy*fn[w*3+1] + fz*fn[w*3+2] > lim) { sx += fn[w*3]; sy += fn[w*3+1]; sz += fn[w*3+2]; }
        }
      }
      var m = Math.hypot(sx, sy, sz) || 1;
      saida[v*3] = sx/m; saida[v*3+1] = sy/m; saida[v*3+2] = sz/m;
    }
    geo.setAttribute('normal', new THREE.BufferAttribute(saida, 3));
  }

  /* Ondulação líquida no vértice: a borda sobe e desce, o centro fica estável */
  function ondular(mat, fase, tempo, amp) {
    mat.onBeforeCompile = function (sh) {
      sh.uniforms.uTempo = tempo;
      sh.uniforms.uFase = { value: fase };
      sh.uniforms.uAmp = { value: amp };
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uTempo;\nuniform float uFase;\nuniform float uAmp;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          float r = length(position.xy);
          vec2 dir = position.xy / max(r, 0.0001);
          float borda = smoothstep(0.25, 1.0, r);
          float radial = sin(r * 5.0 - uTempo * 1.7 + uFase);
          float angular = sin(atan(position.y, position.x) * 4.0 + uTempo * 0.9 + uFase * 2.0);
          transformed.xy += dir * borda * uAmp * (radial * 0.6 + angular * 0.4);
          transformed.z += uAmp * 0.8 * sin(position.x * 3.0 + uTempo * 1.2 + uFase) * sin(position.y * 3.0 - uTempo * 0.9);`);
    };
    mat.customProgramCacheKey = function () { return 'asterisco-' + fase; };  // 1 programa por material
  }

  function camada(ds, cor, rugosidade, fase, tempo) {
    var grupo = new THREE.Group();
    var mat = new THREE.MeshStandardMaterial({ color: cor, roughness: rugosidade, metalness: 0.05 });
    ds.forEach(function (d) {
      var geo = new THREE.ExtrudeGeometry(contorno(d), OPC);
      geo.translate(0, 0, -OPC.depth / 2);
      suavizar(geo, 50);
      grupo.add(new THREE.Mesh(geo, mat));
    });
    ondular(mat, fase, tempo, 0.035);
    return grupo;
  }

  function _iniciar() {
    var caixa = document.querySelector('[data-asterisco-3d]');
    if (!caixa) { console.warn('[asterisco-3d] elemento [data-asterisco-3d] não encontrado'); return; }
    if (!window.THREE) { console.warn('[asterisco-3d] three.js não carregou (confira o <script> e a internet)'); return; }
    var reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); }
    catch (e) { console.warn('[asterisco-3d] WebGL indisponível, mantendo o SVG', e); return; }
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    var cena = new THREE.Scene(), tempo = { value: 0 };
    var camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
    camera.position.set(0, 0, 5.4);

    var branco = camada(CAMADA_BRANCA, 0xEFEFEF, 0.35, 1.7, tempo);   // acabamento acetinado
    var laranja = camada(CAMADA_LARANJA, 0xDE4301, 0.6, 0, tempo);    // fosco-acetinado
    branco.position.z = -0.2;
    var raiz = new THREE.Group();
    raiz.add(branco, laranja);
    cena.add(raiz);

    cena.add(new THREE.AmbientLight(0xffffff, 0.38));
    var chave = new THREE.DirectionalLight(0xffffff, 0.62); chave.position.set(-2, 3, 4);
    var preench = new THREE.DirectionalLight(0xffe3d6, 0.22); preench.position.set(2.5, -2, 3);
    var contra = new THREE.DirectionalLight(0xdff0ff, 1.2); contra.position.set(3, 2, -1.5);   // luz de contorno fria
    cena.add(chave, preench, contra);

    function ajustar() {
      var w = caixa.clientWidth || 160;
      renderer.setSize(w, w, false);
    }
    caixa.appendChild(renderer.domElement);
    ajustar();
    if (window.ResizeObserver) new ResizeObserver(ajustar).observe(caixa);

    var alvo = { x: 0, y: 0 }, suave = { x: 0, y: 0 }, t = 0, ultimo = 0, rodando = false, visivel = true;
    window.addEventListener('pointermove', function (e) {
      alvo.x = (e.clientX / window.innerWidth - 0.5) * 2;
      alvo.y = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    function desenhar() {
      tempo.value = t;
      laranja.scale.setScalar(1 + 0.035 * Math.sin(t * 1.3));          // "respira" fora de fase,
      branco.scale.setScalar(1 + 0.05 * Math.sin(t * 1.3 - 1.6));      // como o líquido subindo e descendo
      raiz.rotation.y = Math.sin(t * 0.5) * 0.22 + suave.x * 0.3;
      raiz.rotation.x = Math.cos(t * 0.42) * 0.15 + suave.y * 0.25;
      renderer.render(cena, camera);
    }
    function quadro(agora) {
      if (!rodando) return;
      var dt = Math.min((agora - ultimo) / 1000, 0.05); ultimo = agora; t += dt;
      suave.x += (alvo.x - suave.x) * 0.05; suave.y += (alvo.y - suave.y) * 0.05;
      desenhar();
      requestAnimationFrame(quadro);
    }
    function ligar() { if (rodando || reduzir || !visivel || document.hidden) return; rodando = true; ultimo = performance.now(); requestAnimationFrame(quadro); }
    function desligar() { rodando = false; }

    desenhar();                                  // 1º quadro (também serve para "reduzir movimento")
    caixa.classList.add('pronto');               // esconde o SVG de reserva
    if (reduzir) return;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visivel = en[0].isIntersecting; visivel ? ligar() : desligar(); }).observe(caixa);
    }
    document.addEventListener('visibilitychange', function () { document.hidden ? desligar() : ligar(); });
    ligar();
  }

  function iniciar() { try { _iniciar(); } catch (e) { console.error('[asterisco-3d] falhou:', e); } }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();