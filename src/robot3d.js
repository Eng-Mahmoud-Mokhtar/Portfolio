// ========================================
// Hero 3D robot (Three.js)
// Source file: bundled to assets/js/robot3d.js by `npm run robot`
// ========================================

import {
    WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Points, Sprite,
    MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial, PointsMaterial, SpriteMaterial,
    SphereGeometry, CylinderGeometry, CapsuleGeometry, TorusGeometry, BoxGeometry, RingGeometry,
    BufferGeometry, Float32BufferAttribute, CanvasTexture, Color, MathUtils,
    HemisphereLight, DirectionalLight, PointLight, PMREMGenerator,
    ACESFilmicToneMapping, AdditiveBlending, DoubleSide, SRGBColorSpace
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const stage = document.getElementById('robotStage');
const section = stage ? stage.closest('section') : null;

if (stage) init();

function init() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 880px)').matches;

    let renderer;
    try {
        renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
        stage.classList.add('no-webgl');
        return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    stage.appendChild(renderer.domElement);

    const scene = new Scene();
    const pmrem = new PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const camera = new PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0.35, 10.2);
    camera.lookAt(0, 0.15, 0);

    // ---------- Lights ----------
    scene.add(new HemisphereLight(0xc8d8ff, 0x0b0e1a, 0.7));
    const key = new DirectionalLight(0xffffff, 1.6);
    key.position.set(3, 5, 6);
    scene.add(key);
    const rimBlue = new PointLight(0x3b82f6, 40, 0, 2);
    rimBlue.position.set(-4, 1.5, 1.5);
    scene.add(rimBlue);
    const rimGold = new PointLight(0xc9a55b, 30, 0, 2);
    rimGold.position.set(4, -1, 2);
    scene.add(rimGold);

    // ---------- Materials ----------
    const shell = new MeshPhysicalMaterial({ color: 0xe9edf5, metalness: 0.3, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 });
    const dark = new MeshPhysicalMaterial({ color: 0x080c1a, metalness: 0.5, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 });
    const gold = new MeshStandardMaterial({ color: 0xd4b06a, metalness: 1, roughness: 0.26 });
    const joint = new MeshStandardMaterial({ color: 0x1a2238, metalness: 0.85, roughness: 0.35 });
    const eyeMat = new MeshBasicMaterial({ color: 0x6fe6ff, toneMapped: false });
    const coreMat = new MeshBasicMaterial({ color: 0xffd27a, toneMapped: false });
    const cyanLine = new MeshBasicMaterial({ color: 0x4fd8ff, toneMapped: false, transparent: true, opacity: 0.9 });

    const glowTex = makeGlowTexture();
    const glow = (color, size, opacity = 1) => {
        const s = new Sprite(new SpriteMaterial({ map: glowTex, color, transparent: true, opacity, blending: AdditiveBlending, depthWrite: false }));
        s.scale.setScalar(size);
        return s;
    };

    // ---------- Robot ----------
    const root = new Group();
    scene.add(root);

    const body = new Group();
    root.add(body);

    // Head
    const head = new Group();
    head.position.y = 1.6;
    body.add(head);

    head.add(new Mesh(new RoundedBoxGeometry(1.75, 1.38, 1.45, 6, 0.44), shell));

    const visor = new Mesh(new RoundedBoxGeometry(1.46, 0.8, 0.22, 5, 0.1), dark);
    visor.position.z = 0.66;
    head.add(visor);

    const eyes = [];
    for (const x of [-0.33, 0.33]) {
        const eye = new Mesh(new CapsuleGeometry(0.1, 0.16, 6, 16), eyeMat);
        eye.position.set(x, 0.03, 0.79);
        head.add(eye);
        eyes.push(eye);
        const g = glow(0x4fd8ff, 0.95, 0.9);
        g.position.set(x, 0.03, 0.82);
        head.add(g);
    }

    const mouth = new Mesh(new BoxGeometry(0.34, 0.035, 0.02), cyanLine);
    mouth.position.set(0, -0.25, 0.78);
    head.add(mouth);

    for (const s of [-1, 1]) {
        const ear = new Mesh(new CylinderGeometry(0.24, 0.24, 0.2, 40), gold);
        ear.rotation.z = Math.PI / 2;
        ear.position.x = s * 0.92;
        head.add(ear);
        const ring = new Mesh(new TorusGeometry(0.13, 0.025, 12, 40), cyanLine);
        ring.rotation.y = Math.PI / 2;
        ring.position.x = s * 1.03;
        head.add(ring);
    }

    const antenna = new Mesh(new CylinderGeometry(0.028, 0.028, 0.42, 16), gold);
    antenna.position.y = 0.88;
    head.add(antenna);
    const tip = new Mesh(new SphereGeometry(0.085, 24, 16), coreMat);
    tip.position.y = 1.12;
    head.add(tip);
    const tipGlow = glow(0xffc864, 0.75);
    tipGlow.position.y = 1.12;
    head.add(tipGlow);

    // Neck
    const neck = new Mesh(new CylinderGeometry(0.22, 0.27, 0.3, 32), joint);
    neck.position.y = 0.78;
    body.add(neck);

    // Torso
    body.add(new Mesh(new RoundedBoxGeometry(1.6, 1.3, 1.05, 6, 0.4), shell));

    const chest = new Mesh(new RoundedBoxGeometry(0.95, 0.6, 0.14, 4, 0.06), dark);
    chest.position.set(0, 0.08, 0.5);
    body.add(chest);

    const core = new Group();
    core.position.set(0, 0.1, 0.59);
    body.add(core);
    core.add(new Mesh(new TorusGeometry(0.15, 0.03, 16, 48), coreMat));
    core.add(new Mesh(new SphereGeometry(0.075, 24, 16), coreMat));
    const coreGlow = glow(0xffc864, 1.1, 0.9);
    core.add(coreGlow);

    for (let i = 0; i < 3; i++) {
        const bar = new Mesh(new BoxGeometry(0.08, 0.025, 0.02), cyanLine);
        bar.position.set(-0.32 + i * 0.12, -0.12, 0.58);
        body.add(bar);
    }

    // Hover thruster
    const thruster = new Mesh(new CylinderGeometry(0.42, 0.28, 0.28, 40), joint);
    thruster.position.y = -0.78;
    body.add(thruster);
    const thrustRing = new Mesh(new TorusGeometry(0.33, 0.03, 12, 48), cyanLine);
    thrustRing.rotation.x = Math.PI / 2;
    thrustRing.position.y = -0.93;
    body.add(thrustRing);
    const thrustGlow = glow(0x4fd8ff, 1.6, 0.8);
    thrustGlow.position.y = -1.05;
    body.add(thrustGlow);

    // Arms
    const arms = {};
    for (const s of [-1, 1]) {
        const shoulder = new Group();
        shoulder.position.set(s * 1.02, 0.38, 0);
        shoulder.rotation.z = s * 0.14;
        body.add(shoulder);

        shoulder.add(new Mesh(new SphereGeometry(0.25, 32, 20), gold));
        const upper = new Mesh(new CapsuleGeometry(0.16, 0.5, 8, 20), shell);
        upper.position.y = -0.42;
        shoulder.add(upper);

        const elbow = new Group();
        elbow.position.y = -0.8;
        shoulder.add(elbow);
        elbow.add(new Mesh(new SphereGeometry(0.14, 24, 16), joint));
        const fore = new Mesh(new CapsuleGeometry(0.145, 0.42, 8, 20), shell);
        fore.position.y = -0.33;
        elbow.add(fore);
        const hand = new Mesh(new SphereGeometry(0.18, 24, 16), dark);
        hand.position.y = -0.68;
        elbow.add(hand);

        arms[s] = { shoulder, elbow };
    }

    // ---------- Hologram platform ----------
    const platform = new Group();
    platform.position.y = -2.15;
    scene.add(platform);
    const discs = [
        [1.25, 1.29, 0x4fd8ff, 0.7],
        [1.65, 1.67, 0xc9a55b, 0.45],
        [2.1, 2.115, 0x4fd8ff, 0.25]
    ];
    for (const [r1, r2, c, o] of discs) {
        const ring = new Mesh(
            new RingGeometry(r1, r2, 96),
            new MeshBasicMaterial({ color: c, transparent: true, opacity: o, side: DoubleSide, blending: AdditiveBlending, depthWrite: false, toneMapped: false })
        );
        ring.rotation.x = -Math.PI / 2;
        platform.add(ring);
    }
    const floorGlow = glow(0x3b82f6, 4.2, 0.35);
    floorGlow.position.y = 0.02;
    floorGlow.scale.y = 1.2;
    platform.add(floorGlow);

    // ---------- Orbit rings with data nodes ----------
    const orbits = new Group();
    scene.add(orbits);
    const orbitDefs = [
        { r: 2.35, tilt: [1.2, 0, 0.25], color: 0x4fd8ff, speed: 0.35 },
        { r: 2.7, tilt: [1.35, 0, -0.45], color: 0xc9a55b, speed: -0.25 },
        { r: 3.0, tilt: [1.05, 0.3, 0.6], color: 0x7b68c8, speed: 0.18 }
    ];
    const orbitNodes = [];
    for (const d of orbitDefs) {
        const pivot = new Group();
        pivot.rotation.set(...d.tilt);
        orbits.add(pivot);
        pivot.add(new Mesh(
            new TorusGeometry(d.r, 0.006, 6, 160),
            new MeshBasicMaterial({ color: d.color, transparent: true, opacity: 0.35, blending: AdditiveBlending, depthWrite: false, toneMapped: false })
        ));
        const spin = new Group();
        pivot.add(spin);
        for (let i = 0; i < 2; i++) {
            const node = new Mesh(new SphereGeometry(0.06, 16, 12), new MeshBasicMaterial({ color: d.color, toneMapped: false }));
            const a = i * Math.PI;
            node.position.set(Math.cos(a) * d.r, Math.sin(a) * d.r, 0);
            const ng = glow(d.color, 0.5);
            ng.position.copy(node.position);
            spin.add(node, ng);
        }
        orbitNodes.push({ spin, speed: d.speed });
    }

    // ---------- Particles ----------
    const count = small ? 260 : 520;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cA = new Color(0x4fd8ff), cB = new Color(0xc9a55b), tmp = new Color();
    for (let i = 0; i < count; i++) {
        const r = 3.4 + Math.random() * 3.6;
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
        pos[i * 3 + 1] = r * Math.cos(ph) * 0.75;
        pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 1.5;
        tmp.copy(Math.random() > 0.35 ? cA : cB);
        col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
    }
    const pGeo = new BufferGeometry();
    pGeo.setAttribute('position', new Float32BufferAttribute(pos, 3));
    pGeo.setAttribute('color', new Float32BufferAttribute(col, 3));
    const particles = new Points(pGeo, new PointsMaterial({
        size: 0.06, map: glowTex, vertexColors: true, transparent: true, opacity: 0.85,
        blending: AdditiveBlending, depthWrite: false, sizeAttenuation: true
    }));
    scene.add(particles);

    // ---------- Interaction ----------
    const pointer = { x: 0, y: 0 };
    window.addEventListener('pointermove', (e) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });

    let wavePulse = 0; // seconds of waving remaining
    stage.addEventListener('pointerdown', () => { wavePulse = 2.2; });

    // ---------- Resize ----------
    function resize() {
        const w = stage.clientWidth, h = stage.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
    }
    new ResizeObserver(resize).observe(stage);
    resize();

    // ---------- Animation ----------
    let t = 0, last = performance.now(), running = false, inView = true;
    let nextBlink = 2, blink = 0, nextWave = 1.2;

    function update(dt) {
        t += dt;

        // Intro: rise and scale in
        const intro = MathUtils.smootherstep(Math.min(t / 1.6, 1), 0, 1);
        root.scale.setScalar(0.7 + 0.3 * intro);
        root.position.y = -0.6 * (1 - intro) + Math.sin(t * 1.3) * 0.1;

        // Body & head follow pointer
        body.rotation.y = MathUtils.lerp(body.rotation.y, pointer.x * 0.35, 0.05);
        body.rotation.x = MathUtils.lerp(body.rotation.x, pointer.y * 0.06, 0.05);
        head.rotation.y = MathUtils.lerp(head.rotation.y, pointer.x * 0.35, 0.08);
        head.rotation.x = MathUtils.lerp(head.rotation.x, pointer.y * 0.22, 0.08);
        head.rotation.z = Math.sin(t * 0.8) * 0.03;

        // Blink
        nextBlink -= dt;
        if (nextBlink <= 0) { blink = 0.16; nextBlink = 2.5 + Math.random() * 3; }
        if (blink > 0) blink -= dt;
        const eyeScale = blink > 0 ? 0.12 : 1;
        for (const e of eyes) e.scale.y = MathUtils.lerp(e.scale.y, eyeScale, 0.5);

        // Wave hello on start, then every ~9s or on click
        nextWave -= dt;
        if (nextWave <= 0) { wavePulse = 2.2; nextWave = 9; }
        const R = arms[1], L = arms[-1];
        if (wavePulse > 0) {
            wavePulse -= dt;
            R.shoulder.rotation.z = MathUtils.lerp(R.shoulder.rotation.z, 2.55, 0.12);
            R.elbow.rotation.z = Math.sin(t * 9) * 0.45;
        } else {
            R.shoulder.rotation.z = MathUtils.lerp(R.shoulder.rotation.z, 0.14 + Math.sin(t * 1.3) * 0.05, 0.08);
            R.elbow.rotation.z = MathUtils.lerp(R.elbow.rotation.z, 0.15, 0.08);
        }
        L.shoulder.rotation.z = -0.14 - Math.sin(t * 1.3 + 1) * 0.05;
        L.elbow.rotation.z = -0.15;

        // Glows
        const pulse = 0.85 + Math.sin(t * 3) * 0.15;
        coreGlow.material.opacity = pulse;
        core.rotation.z = t * 0.8;
        thrustGlow.scale.setScalar(1.5 + Math.sin(t * 12) * 0.08);
        tipGlow.material.opacity = 0.6 + Math.sin(t * 4) * 0.4;

        // Orbits & particles
        for (const o of orbitNodes) o.spin.rotation.z = t * o.speed;
        orbits.rotation.y = t * 0.05;
        platform.rotation.y = -t * 0.2;
        particles.rotation.y = t * 0.02;
    }

    function frame(now) {
        if (!running) return;
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        update(dt);
        renderer.render(scene, camera);
        requestAnimationFrame(frame);
    }

    function start() {
        if (running || reduceMotion || !inView || document.hidden) return;
        running = true;
        last = performance.now();
        requestAnimationFrame(frame);
    }
    function stop() { running = false; }

    // First frame immediately (also the only frame with reduced motion)
    if (reduceMotion) { t = 1.6; nextWave = Infinity; }
    update(0);
    renderer.render(scene, camera);
    stage.classList.add('ready');

    if (section) {
        new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            inView ? start() : stop();
        }).observe(section);
    }
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    start();
}

function makeGlowTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.2, 'rgba(255,255,255,0.65)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0.15)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    const tex = new CanvasTexture(c);
    tex.colorSpace = SRGBColorSpace;
    return tex;
}
