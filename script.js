// ========================================================
// ALWAYS SHOW HOME SECTION FIRST ON PAGE REFRESH / LOAD
// ========================================================
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

function resetToHomeTop() {
  if (window.location.hash) {
    try {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch (_) {}
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

resetToHomeTop();
window.addEventListener('load', () => {
  resetToHomeTop();
  setTimeout(resetToHomeTop, 0);
});

// ========================================================
// PAGE LOAD INTRO & HERO ENTRANCE TRIGGER
// ========================================================
(function initPageLoadAnimation() {
  const loader = document.getElementById('page-loader');
  let finished = false;

  function revealPage() {
    if (finished) return;
    finished = true;
    if (loader) {
      loader.classList.add('hidden');
    }
    document.body.classList.add('page-ready');
    setTimeout(() => {
      document.body.classList.add('intro-done');
    }, 1200);
  }

  window.addEventListener('load', () => {
    setTimeout(revealPage, 500);
  });

  // Safety fallback in case external resources take longer
  setTimeout(revealPage, 1100);
})();

// ========================================================
// DIRECT RESUME DOWNLOAD (NO REDIRECT, WORKS LOCALLY & LIVE)
// ========================================================
function triggerBlobDownload(blob, filename) {
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
}

async function downloadResume(event) {
  if (event) event.preventDefault();
  const filename = 'A.Aslam_current_cv.pdf';

  if (window.location.protocol !== 'file:') {
    try {
      const response = await fetch(filename);
      if (response.ok) {
        const buffer = await response.arrayBuffer();
        triggerBlobDownload(new Blob([buffer], { type: 'application/octet-stream' }), filename);
        return;
      }
    } catch (_) {}
  }

  if (window.RESUME_PDF_BASE64) {
    const binary = atob(window.RESUME_PDF_BASE64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    triggerBlobDownload(new Blob([bytes], { type: 'application/octet-stream' }), filename);
  }
}

// ========================================================
// MOBILE MENU TOGGLE
// ========================================================
function toggleMobileMenu() {
  document.getElementById('nav-links').classList.toggle('open');
}

function closeMobileMenu() {
  document.getElementById('nav-links').classList.remove('open');
}

// ========================================================
// WHATSAPP DIRECT FORM SUBMISSION (+91 9600335272)
// ========================================================
function sendToWhatsApp(event) {
  event.preventDefault();
  const name = document.getElementById('sender-name').value.trim();
  const email = document.getElementById('sender-email').value.trim();
  const subject = document.getElementById('sender-subject').value.trim();
  const message = document.getElementById('sender-message').value.trim();

  const whatsappNumber = "919600335272";
  const formattedText =
    `Hello Aslam! 👋%0A%0A` +
    `*Name:* ${encodeURIComponent(name)}%0A` +
    `*Email:* ${encodeURIComponent(email)}%0A` +
    `*Subject:* ${encodeURIComponent(subject)}%0A` +
    `*Message:* ${encodeURIComponent(message)}`;

  const waUrl = `https://wa.me/${whatsappNumber}?text=${formattedText}`;
  window.open(waUrl, '_blank');
}

// ========================================================
// LIVE AUTO-TYPING HERO TEXT
// ========================================================
const phrases = [
  "Full Stack Developer & Software Engineer",
  "Building Scalable MERN & Django Applications",
  "OpenAtlas & Neuro-Visualization Engineering",
  "Real-Time WebRTC & AI-Powered Solutions"
];

const typeTarget = document.getElementById('typewriter-text');
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function runTypewriter() {
  const currentPhrase = phrases[phraseIndex];
  typeTarget.textContent = isDeleting
    ? currentPhrase.substring(0, charIndex - 1)
    : currentPhrase.substring(0, charIndex + 1);

  charIndex += isDeleting ? -1 : 1;
  let speed = isDeleting ? 30 : 58;

  if (!isDeleting && charIndex === currentPhrase.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    speed = 350;
  }
  setTimeout(runTypewriter, speed);
}
runTypewriter();

// ========================================================
// SCROLL REVEAL & 3D CARD TILT
// ========================================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

document.querySelectorAll('.tilt-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 768) return;
    const rect = card.getBoundingClientRect();
    const rotateX = ((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -4.5;
    const rotateY = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 4.5;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  });
});

// ========================================================
// REAL 3D SCULPTED BRAIN BACKGROUND (THREE.JS)
// ========================================================
const bgCanvas = document.getElementById('real-brain-canvas');
const bgScene = new THREE.Scene();
const bgCamera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
bgCamera.position.z = 26;

const bgRenderer = new THREE.WebGLRenderer({ canvas: bgCanvas, alpha: true, antialias: true });
bgRenderer.setSize(window.innerWidth, window.innerHeight);
bgRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
const cyanLight = new THREE.PointLight(0x00f0ff, 2.2, 60);
cyanLight.position.set(14, 12, 16);
const purpleLight = new THREE.PointLight(0x8b5cf6, 2.0, 60);
purpleLight.position.set(-14, -10, 12);
bgScene.add(ambientLight, cyanLight, purpleLight);

const realBrainGroup = new THREE.Group();
bgScene.add(realBrainGroup);

function createHemisphere(sideSign) {
  const geo = new THREE.SphereGeometry(5.2, 56, 44);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    if (sideSign > 0 && x < 0) x *= 0.15;
    if (sideSign < 0 && x > 0) x *= 0.15;

    const gyri = 0.24 * Math.sin(x * 2.6 + z * 1.4) * Math.cos(y * 2.8) * Math.sin(z * 2.4);

    x = x * 0.72 + sideSign * 0.35 + gyri;
    y = (y > 0 ? y * 0.88 : y * 0.62) + gyri;
    z = z * 1.28 + gyri;

    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

const leftHemiGeo = createHemisphere(-1);
const rightHemiGeo = createHemisphere(1);

const brainTissueMat = new THREE.MeshPhongMaterial({
  color: 0x0f172a,
  emissive: 0x062038,
  specular: 0x00f0ff,
  shininess: 65,
  transparent: true,
  opacity: 0.34
});

const brainWireMat = new THREE.MeshBasicMaterial({
  color: 0x00f0ff,
  wireframe: true,
  transparent: true,
  opacity: 0.08
});

realBrainGroup.add(
  new THREE.Mesh(leftHemiGeo, brainTissueMat),
  new THREE.Mesh(rightHemiGeo, brainTissueMat),
  new THREE.Mesh(leftHemiGeo, brainWireMat),
  new THREE.Mesh(rightHemiGeo, brainWireMat)
);

const cerebellumGeo = new THREE.SphereGeometry(2.3, 32, 24);
const cPos = cerebellumGeo.attributes.position;
for (let i = 0; i < cPos.count; i++) {
  let x = cPos.getX(i) * 1.35;
  let y = cPos.getY(i) * 0.68 + 0.08 * Math.sin(cPos.getY(i) * 14);
  let z = cPos.getZ(i) * 0.85;
  cPos.setXYZ(i, x, y, z);
}
cerebellumGeo.computeVertexNormals();
const cerebellumMesh = new THREE.Mesh(cerebellumGeo, brainTissueMat);
cerebellumMesh.position.set(0, -2.9, -3.4);
const cerebellumWire = new THREE.Mesh(cerebellumGeo, brainWireMat);
cerebellumWire.position.copy(cerebellumMesh.position);
realBrainGroup.add(cerebellumMesh, cerebellumWire);

const synapseNodes = [];
const synapseGeo = new THREE.SphereGeometry(0.11, 8, 8);
for (let i = 0; i < 85; i++) {
  const u = Math.random() * Math.PI * 2;
  const v = Math.acos(2 * Math.random() - 1);
  const r = 2.0 + Math.random() * 2.8;
  const mesh = new THREE.Mesh(
    synapseGeo,
    new THREE.MeshBasicMaterial({ color: Math.random() > 0.4 ? 0x00f0ff : 0xa855f7 })
  );
  mesh.position.set(
    r * Math.sin(v) * Math.cos(u) * 0.85,
    r * Math.sin(v) * Math.sin(u) * 0.72,
    r * Math.cos(v) * 1.15
  );
  realBrainGroup.add(mesh);
  synapseNodes.push({ mesh, phase: Math.random() * Math.PI * 2 });
}

realBrainGroup.rotation.y = -0.45;
realBrainGroup.rotation.x = 0.15;

let mouseY = 0;
document.addEventListener('mousemove', (e) => {
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

function animateRealBrain() {
  requestAnimationFrame(animateRealBrain);
  const t = Date.now() * 0.003;

  realBrainGroup.rotation.y += 0.0025;
  realBrainGroup.rotation.x += (mouseY * 0.25 + 0.15 - realBrainGroup.rotation.x) * 0.04;

  synapseNodes.forEach(s => {
    const scale = 0.75 + 0.55 * Math.sin(t * 1.6 + s.phase);
    s.mesh.scale.set(scale, scale, scale);
  });

  bgRenderer.render(bgScene, bgCamera);
}
animateRealBrain();

window.addEventListener('resize', () => {
  bgCamera.aspect = window.innerWidth / window.innerHeight;
  bgCamera.updateProjectionMatrix();
  bgRenderer.setSize(window.innerWidth, window.innerHeight);
});