import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const EVENTS = [
  {
    date: "2026-07-02",
    displayDate: "July 2",
    city: "Tampa",
    country: "United States",
    lat: 27.9506,
    lon: -82.4572,
    category: "travel",
    title: "Depart Tampa",
    copy: "Morning flight to San Francisco, with time set aside to see Charlie and Johnny before the international route begins.",
    meta: {
      Flight: "United, TPA to SFO, 06:30-09:00",
      Notes: "See Charlie and Johnny"
    }
  },
  {
    date: "2026-07-02",
    displayDate: "July 2",
    city: "San Francisco",
    country: "United States",
    lat: 37.7749,
    lon: -122.4194,
    category: "stay",
    title: "San Francisco Arrival",
    copy: "Check in at White Swan Hotel, then dinner with Johnny and Charlie at Serafina.",
    meta: {
      Hotel: "White Swan Hotel",
      Dinner: "Serafina Italian Restaurant"
    }
  },
  {
    date: "2026-07-03",
    displayDate: "July 3",
    city: "San Francisco",
    country: "United States",
    lat: 37.7749,
    lon: -122.4194,
    category: "experience",
    title: "Downtown Shopping",
    copy: "A relaxed San Francisco day with Lost Art Salon and downtown shopping before the long-haul flight.",
    meta: {
      Stop: "Lost Art Salon",
      Area: "Downtown San Francisco"
    }
  },
  {
    date: "2026-07-04",
    displayDate: "July 4",
    city: "San Francisco",
    country: "United States",
    lat: 37.6213,
    lon: -122.379,
    category: "travel",
    title: "Fly to Singapore",
    copy: "Depart San Francisco on United Polaris Business Class for the first overseas leg.",
    meta: {
      Flight: "United, SFO to Singapore",
      Departure: "11:10"
    }
  },
  {
    date: "2026-07-05",
    displayDate: "July 5",
    city: "Singapore",
    country: "Singapore",
    lat: 1.3521,
    lon: 103.8198,
    category: "stay",
    title: "Arrive in Singapore",
    copy: "Evening arrival at Changi, check in, then settle into the first Asian stop of the trip.",
    meta: {
      Arrival: "18:35",
      Hotel: "Crowne Plaza Changi"
    }
  },
  {
    date: "2026-07-05",
    displayDate: "July 5",
    city: "Singapore",
    country: "Singapore",
    lat: 1.3521,
    lon: 103.8198,
    category: "experience",
    title: "Old Airport Road Food Centre",
    copy: "Downtown dinner at one of Singapore's classic hawker food centers.",
    meta: {
      Meal: "Old Airport Road Food Centre"
    }
  },
  {
    date: "2026-07-06",
    displayDate: "July 6",
    city: "Mumbai",
    country: "India",
    lat: 19.076,
    lon: 72.8777,
    category: "stay",
    title: "Singapore to Mumbai",
    copy: "Fly into Mumbai, check in at Bandra House, and head out for dinner in the city.",
    meta: {
      Flight: "Singapore Airlines, SIN to BOM, 07:50-10:30",
      Hotel: "Bandra House, Mumbai - IHCL SeleQtions"
    }
  },
  {
    date: "2026-07-07",
    displayDate: "July 7",
    city: "Delhi",
    country: "India",
    lat: 28.6139,
    lon: 77.209,
    category: "stay",
    title: "Mumbai to Delhi",
    copy: "Fly north to Delhi, check in at The Leela Palace, then spend the afternoon in markets and city sights.",
    meta: {
      Flight: "Air India, Mumbai to Delhi, 11:25-13:35",
      Hotel: "The Leela Palace Delhi"
    }
  },
  {
    date: "2026-07-08",
    displayDate: "July 8",
    city: "Jaipur",
    country: "India",
    lat: 26.9124,
    lon: 75.7873,
    category: "travel",
    title: "Delhi to Jaipur",
    copy: "Private transfer with Old Delhi, the Red Fort, Chandni Chowk, India Gate, and Rashtrapati Bhawan woven into the day.",
    meta: {
      Transfer: "Private car to Jaipur",
      Hotel: "Rambagh Palace, Jaipur"
    }
  },
  {
    date: "2026-07-09",
    displayDate: "July 9",
    city: "Jaipur",
    country: "India",
    lat: 26.9124,
    lon: 75.7873,
    category: "experience",
    title: "Jaipur Sightseeing",
    copy: "Amer Fort, Palace of Mirrors, City Palace, Diwan-i-Khas, Jantar Mantar, and Hawa Mahal.",
    meta: {
      Highlights: "Amer Fort, City Palace, Hawa Mahal"
    }
  },
  {
    date: "2026-07-10",
    displayDate: "July 10",
    city: "Agra",
    country: "India",
    lat: 27.1767,
    lon: 78.0081,
    category: "stay",
    title: "Jaipur to Agra",
    copy: "Transfer by private car, stopping at UNESCO-listed Fatehpur Sikri before an evening near the Taj Mahal.",
    meta: {
      Transfer: "Private car to Agra",
      Hotel: "Oberoi Taj",
      Stop: "Fatehpur Sikri"
    }
  },
  {
    date: "2026-07-11",
    displayDate: "July 11",
    city: "Agra",
    country: "India",
    lat: 27.1767,
    lon: 78.0081,
    category: "experience",
    title: "Taj Mahal Sunrise",
    copy: "Sunrise at the Taj Mahal, Agra Fort in the afternoon, then return by private car to Delhi.",
    meta: {
      Morning: "Taj Mahal at sunrise",
      Afternoon: "Agra Fort"
    }
  },
  {
    date: "2026-07-12",
    displayDate: "July 12",
    city: "Mumbai",
    country: "India",
    lat: 19.076,
    lon: 72.8777,
    category: "stay",
    title: "Delhi to Mumbai",
    copy: "Return to Mumbai for three nights at the President, with Gateway of India, Marine Drive, and CSMT on the city list.",
    meta: {
      Flight: "Air India, Delhi to Mumbai, 13:30-15:50",
      Hotel: "President, Mumbai"
    }
  },
  {
    date: "2026-07-14",
    displayDate: "July 14",
    city: "Mumbai",
    country: "India",
    lat: 19.076,
    lon: 72.8777,
    category: "experience",
    title: "Elephanta Caves",
    copy: "A Mumbai day centered on the Elephanta Caves, with time for the waterfront and city landmarks.",
    meta: {
      Visit: "Elephanta Caves",
      City: "Gateway of India and Marine Drive"
    }
  },
  {
    date: "2026-07-15",
    displayDate: "July 15",
    city: "Mauritius",
    country: "Mauritius",
    lat: -20.162,
    lon: 57.752,
    category: "stay",
    title: "Mumbai to Mauritius",
    copy: "Fly from Mumbai to Mauritius, check in at One&Only Le Saint Geran, and begin the island beach stay.",
    meta: {
      Flight: "Air Mauritius, BOM to MRU, 08:35-13:15",
      Hotel: "One&Only Le Saint Geran"
    }
  },
  {
    date: "2026-07-17",
    displayDate: "July 17",
    city: "Mauritius",
    country: "Mauritius",
    lat: -20.162,
    lon: 57.752,
    category: "experience",
    title: "Underwater Waterfall Flight",
    copy: "Coral Helicopters tour over Mauritius' famous underwater waterfall illusion.",
    meta: {
      Tour: "Coral Helicopters"
    }
  },
  {
    date: "2026-07-18",
    displayDate: "July 18",
    city: "Mahe",
    country: "Seychelles",
    lat: -4.6191,
    lon: 55.4513,
    category: "stay",
    title: "Mauritius to Seychelles",
    copy: "Evening flight into Seychelles and overnight at Eden Bleu Hotel.",
    meta: {
      Flight: "Air Seychelles, Mauritius to Seychelles, 16:55-19:30",
      Hotel: "Eden Bleu Hotel"
    }
  },
  {
    date: "2026-07-19",
    displayDate: "July 19",
    city: "Praslin",
    country: "Seychelles",
    lat: -4.3295,
    lon: 55.7467,
    category: "travel",
    title: "Mahe to Praslin",
    copy: "Boat transfer to Praslin, then check in at Paradise Sun Hotel.",
    meta: {
      Ferry: "Mahe to Praslin, #002064",
      Hotel: "Paradise Sun Hotel"
    }
  },
  {
    date: "2026-07-20",
    displayDate: "July 20",
    city: "La Digue",
    country: "Seychelles",
    lat: -4.3591,
    lon: 55.8412,
    category: "experience",
    title: "La Digue by Bike",
    copy: "Ferry to La Digue and bike around island beaches from late morning through afternoon.",
    meta: {
      Ferry: "11:30-15:00",
      Activity: "Bike island beaches"
    }
  },
  {
    date: "2026-07-21",
    displayDate: "July 21",
    city: "Nairobi",
    country: "Kenya",
    lat: -1.2921,
    lon: 36.8219,
    category: "stay",
    title: "Seychelles to Nairobi",
    copy: "Morning ferry back to Mahe, then fly to Nairobi and settle at House of Waine.",
    meta: {
      Flight: "Kenya Airways, Seychelles to Nairobi, 13:35-15:45",
      Hotel: "House of Waine"
    }
  },
  {
    date: "2026-07-22",
    displayDate: "July 22",
    city: "Nairobi",
    country: "Kenya",
    lat: -1.2921,
    lon: 36.8219,
    category: "experience",
    title: "Nairobi Spa Day",
    copy: "A recovery day in Nairobi before the Uganda gorilla trekking segment.",
    meta: {
      Plan: "Spa day",
      Base: "House of Waine"
    }
  },
  {
    date: "2026-07-24",
    displayDate: "July 24",
    city: "Entebbe",
    country: "Uganda",
    lat: 0.0512,
    lon: 32.4637,
    category: "stay",
    title: "Nairobi to Entebbe",
    copy: "Fly to Uganda, check in at No. 5 Boutique Hotel, and begin the gorilla orientation day.",
    meta: {
      Flight: "Nairobi to Entebbe",
      Hotel: "No. 5 Boutique Hotel"
    }
  },
  {
    date: "2026-07-25",
    displayDate: "July 25",
    city: "Bwindi",
    country: "Uganda",
    lat: -0.984,
    lon: 29.616,
    category: "travel",
    title: "Transfer to Bwindi",
    copy: "Aerolink flight to Kihihi, then transfer to Buhoma Lodge for camp briefing.",
    meta: {
      Flight: "Aerolink to Kihihi",
      Hotel: "Buhoma Lodge"
    }
  },
  {
    date: "2026-07-26",
    displayDate: "July 26",
    city: "Bwindi",
    country: "Uganda",
    lat: -0.984,
    lon: 29.616,
    category: "experience",
    title: "Gorilla Trek",
    copy: "Uganda Safari Company gorilla trek in the Bwindi region.",
    meta: {
      Operator: "Uganda Safari Company",
      Activity: "Gorilla trek"
    }
  },
  {
    date: "2026-07-27",
    displayDate: "July 27",
    city: "Nairobi",
    country: "Kenya",
    lat: -1.2921,
    lon: 36.8219,
    category: "travel",
    title: "Return to Nairobi",
    copy: "Two-flight return from Kihihi through Entebbe to Nairobi, with a day room at Crowne Plaza.",
    meta: {
      Flights: "Kihihi to Entebbe, then Entebbe to Nairobi",
      Hotel: "Crowne Plaza day room"
    }
  },
  {
    date: "2026-07-28",
    displayDate: "July 28-29",
    city: "Sasaab",
    country: "Kenya",
    lat: 0.6243,
    lon: 37.5566,
    category: "stay",
    title: "Sasaab Safari",
    copy: "Wilson Air flight to Sasaab for two nights in a luxury suite.",
    meta: {
      Flight: "Wilson Air to Sasaab",
      Hotel: "Sasaab Luxury Suite"
    }
  },
  {
    date: "2026-07-30",
    displayDate: "July 30-31",
    city: "Solio",
    country: "Kenya",
    lat: -0.254,
    lon: 36.896,
    category: "stay",
    title: "Solio Lodge",
    copy: "Fly to Solio Airstrip for two nights at Solio Lodge cottages.",
    meta: {
      Flight: "Flight to Solio Airstrip",
      Hotel: "Solio Lodge Cottages"
    }
  },
  {
    date: "2026-08-01",
    displayDate: "August 1-2",
    city: "Masai Mara",
    country: "Kenya",
    lat: -1.4061,
    lon: 35.0081,
    category: "stay",
    title: "Masai Mara Camp",
    copy: "Transfer flight from Solio to Keekorok in the Masai Mara, then two nights at Sala's Camp.",
    meta: {
      Flight: "Solio to Keekorok",
      Hotel: "Sala's Camp"
    }
  },
  {
    date: "2026-08-03",
    displayDate: "August 3-4",
    city: "Nairobi",
    country: "Kenya",
    lat: -1.2921,
    lon: 36.8219,
    category: "stay",
    title: "Giraffe Manor",
    copy: "Safarilink flight from the Mara to Wilson Airport, then Giraffe Manor.",
    meta: {
      Flight: "Safarilink Mara to Wilson",
      Hotel: "Giraffe Manor"
    }
  },
  {
    date: "2026-08-04",
    displayDate: "August 4-7",
    city: "Lamu",
    country: "Kenya",
    lat: -2.2696,
    lon: 40.9006,
    category: "stay",
    title: "Lamu Island",
    copy: "Fly from Wilson Airport to Lamu Island for a stay at The Majlis Resort.",
    meta: {
      Flight: "Wilson Airport to Lamu Island",
      Hotel: "The Majlis Resort"
    }
  },
  {
    date: "2026-08-06",
    displayDate: "August 6",
    city: "Lamu",
    country: "Kenya",
    lat: -2.2696,
    lon: 40.9006,
    category: "experience",
    title: "Lamu Spa Day",
    copy: "Spa day during the Lamu island stay.",
    meta: {
      Plan: "Spa day",
      Base: "The Majlis Resort"
    }
  },
  {
    date: "2026-08-08",
    displayDate: "August 8",
    city: "Nairobi",
    country: "Kenya",
    lat: -1.2921,
    lon: 36.8219,
    category: "travel",
    title: "Lamu to Nairobi",
    copy: "Return from Lamu to Wilson Airport, with day rooms at Giraffe Manor and Crowne Plaza.",
    meta: {
      Flight: "Lamu to Wilson Airport",
      Dayroom: "Giraffe Manor and Crowne Plaza"
    }
  },
  {
    date: "2026-08-09",
    displayDate: "August 9",
    city: "Cape Town",
    country: "South Africa",
    lat: -33.9249,
    lon: 18.4241,
    category: "stay",
    title: "Nairobi to Cape Town",
    copy: "Fly south to Cape Town and check in at The Marly Hotel.",
    meta: {
      Flight: "Kenya Airways, Nairobi to Cape Town, 07:25-13:35",
      Hotel: "The Marly Hotel"
    }
  },
  {
    date: "2026-08-10",
    displayDate: "August 10",
    city: "Stellenbosch",
    country: "South Africa",
    lat: -33.9321,
    lon: 18.8602,
    category: "experience",
    title: "Stellenbosch Wine Tour",
    copy: "Full-day wine tour in the Stellenbosch region.",
    meta: {
      Tour: "Stellenbosch wine tour"
    }
  },
  {
    date: "2026-08-11",
    displayDate: "August 11",
    city: "Cape Peninsula",
    country: "South Africa",
    lat: -34.1978,
    lon: 18.451,
    category: "experience",
    title: "Penguins, Cape Point, Table Mountain",
    copy: "Boulders Beach, Cape Point, and Table Mountain in a full-day Cape Peninsula route.",
    meta: {
      Tour: "Boulders Beach, Cape Point, Table Mountain"
    }
  },
  {
    date: "2026-08-12",
    displayDate: "August 12",
    city: "Victoria Falls",
    country: "Zimbabwe",
    lat: -17.9243,
    lon: 25.8572,
    category: "stay",
    title: "Cape Town to Victoria Falls",
    copy: "Fly to Zimbabwe and check in at the Victoria Falls Hotel.",
    meta: {
      Flight: "Kenya Airways, Cape Town to Victoria Falls, 14:25-17:15",
      Hotel: "Victoria Falls Hotel"
    }
  },
  {
    date: "2026-08-13",
    displayDate: "August 13",
    city: "Victoria Falls",
    country: "Zimbabwe",
    lat: -17.9243,
    lon: 25.8572,
    category: "experience",
    title: "Victoria Falls by Air and River",
    copy: "Helicopter flight over Victoria Falls, followed by a sunset cruise on the Zambezi.",
    meta: {
      Flight: "Zambezi Helicopter Company"
    }
  },
  {
    date: "2026-08-14",
    displayDate: "August 14",
    city: "Cape Town",
    country: "South Africa",
    lat: -33.9249,
    lon: 18.4241,
    category: "travel",
    title: "Victoria Falls to Cape Town",
    copy: "Return to Cape Town, then board the overnight United flight to Washington, DC.",
    meta: {
      Flight: "Kenya Airways, VFA to Cape Town, 10:25-13:35",
      Connection: "United, Cape Town to Washington, 20:00-05:30"
    }
  },
  {
    date: "2026-08-15",
    displayDate: "August 15",
    city: "Washington, DC",
    country: "United States",
    lat: 38.9531,
    lon: -77.4565,
    category: "travel",
    title: "Washington Connection",
    copy: "Arrive at Washington Dulles in the morning and connect onward to Tampa.",
    meta: {
      Arrival: "05:30",
      Airport: "Washington Dulles"
    }
  },
  {
    date: "2026-08-15",
    displayDate: "August 15",
    city: "Tampa",
    country: "United States",
    lat: 27.9506,
    lon: -82.4572,
    category: "travel",
    title: "Arrive Home",
    copy: "Final United flight home to Tampa, closing the 45-day route.",
    meta: {
      Flight: "United, IAD to TPA, 12:40-15:10",
      Arrival: "15:10"
    }
  }
];

const COLORS = {
  travel: 0xe05d3f,
  stay: 0x157f72,
  experience: 0xc49325
};

const RADIUS = 1.55;
const MOBILE_QUERY = window.matchMedia("(max-width: 760px)");
const canvas = document.querySelector("#globeCanvas");
const dateEl = document.querySelector("#eventDate");
const titleEl = document.querySelector("#eventTitle");
const placeEl = document.querySelector("#eventPlace");
const copyEl = document.querySelector("#eventCopy");
const timelineEl = document.querySelector("#timelineList");
const prevEl = document.querySelector("#prevEvent");
const nextEl = document.querySelector("#nextEvent");
const counterEl = document.querySelector("#eventCounter");
const routeMilesEl = document.querySelector("#routeMiles");

let renderer;
let scene;
let camera;
let controls;
let globe;
let cloudLayer;
let routeGroup;
let markerGroup;
let activeIndex = 0;
let cameraFollow = true;
let targetCameraPosition = new THREE.Vector3(0, 0, 4.35);
let targetLookAt = new THREE.Vector3(0, 0, 0);
let routeSegments = [];
let stopMarkers = [];
const clock = new THREE.Clock();

routeMilesEl.textContent = `${formatNumber(Math.round(calculateRouteMiles()))}`;

initScene();
preventPageZoom();
buildTimeline();
setActiveEvent(0, { scroll: false, instantCamera: true });
animate();
window.lucide?.createIcons();

prevEl.addEventListener("click", () => setActiveEvent(activeIndex - 1));
nextEl.addEventListener("click", () => setActiveEvent(activeIndex + 1));

window.addEventListener("resize", resizeRenderer);

function preventPageZoom() {
  let lastTouchEnd = 0;

  document.addEventListener(
    "gesturestart",
    (event) => {
      event.preventDefault();
    },
    { passive: false }
  );
  document.addEventListener(
    "gesturechange",
    (event) => {
      event.preventDefault();
    },
    { passive: false }
  );
  document.addEventListener(
    "wheel",
    (event) => {
      if (event.ctrlKey) {
        event.preventDefault();
      }
    },
    { passive: false }
  );
  document.addEventListener(
    "touchend",
    (event) => {
      const now = Date.now();
      if (now - lastTouchEnd <= 300) {
        event.preventDefault();
      }
      lastTouchEnd = now;
    },
    { passive: false }
  );
}

function initScene() {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance"
  });
  renderer.setClearColor(0x11100e, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
  camera.position.copy(targetCameraPosition);

  controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.075;
controls.enablePan = false;
controls.enableZoom = false;
controls.minDistance = 2.65;
  controls.maxDistance = 7;
  controls.rotateSpeed = 0.55;
  controls.addEventListener("start", () => {
    cameraFollow = false;
  });

  const ambient = new THREE.AmbientLight(0xffffff, 1.85);
  const key = new THREE.DirectionalLight(0xffffff, 3.6);
  key.position.set(-3, 4, 4.5);
  const rim = new THREE.DirectionalLight(0xf2c572, 1.2);
  rim.position.set(4, -1.8, -3.5);
  scene.add(ambient, key, rim);

  createStarfield();
  createGlobe();
  createRoutes();
  createMarkers();
  resizeRenderer();
}

function createGlobe() {
  const geometry = new THREE.SphereGeometry(RADIUS, 96, 96);
  const material = new THREE.MeshStandardMaterial({
    map: createFallbackEarthTexture(),
    roughness: 0.88,
    metalness: 0.02
  });

  globe = new THREE.Mesh(geometry, material);
  scene.add(globe);

  const loader = new THREE.TextureLoader();
  loader.load(
    "./assets/earth_atmos_2048.jpg",
    (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      material.map = texture;
      material.needsUpdate = true;
    }
  );

  const cloudGeometry = new THREE.SphereGeometry(RADIUS + 0.012, 96, 96);
  const cloudMaterial = new THREE.MeshStandardMaterial({
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    map: createCloudTexture()
  });
  cloudLayer = new THREE.Mesh(cloudGeometry, cloudMaterial);
  scene.add(cloudLayer);

  loader.load(
    "./assets/earth_clouds_1024.png",
    (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      cloudMaterial.map = texture;
      cloudMaterial.needsUpdate = true;
    }
  );
}

function createRoutes() {
  routeGroup = new THREE.Group();
  scene.add(routeGroup);

  let previous = EVENTS[0];
  let previousIndex = 0;
  EVENTS.forEach((event, index) => {
    if (index === 0 || samePlace(previous, event)) {
      return;
    }

    const color = COLORS[event.category] ?? COLORS.travel;
    const curve = createArcCurve(previous, event);
    const geometry = new THREE.TubeGeometry(curve, 88, 0.0055, 8, false);
    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.24,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.renderOrder = 2;
    routeGroup.add(mesh);
    routeSegments.push({ fromIndex: previousIndex, toIndex: index, mesh, curve, color });

    previous = event;
    previousIndex = index;
  });
}

function createMarkers() {
  markerGroup = new THREE.Group();
  scene.add(markerGroup);

  const stops = new Map();
  EVENTS.forEach((event, index) => {
    const key = `${event.city}-${event.country}-${event.lat.toFixed(3)}-${event.lon.toFixed(3)}`;
    if (!stops.has(key)) {
      stops.set(key, {
        city: event.city,
        country: event.country,
        lat: event.lat,
        lon: event.lon,
        category: event.category,
        indices: []
      });
    }
    stops.get(key).indices.push(index);
  });

  stops.forEach((stop) => {
    const color = COLORS[stop.category] ?? COLORS.travel;
    const surface = latLonToVector(stop.lat, stop.lon, RADIUS + 0.035);
    const normal = surface.clone().normalize();
    const marker = createDotSprite(color);
    marker.position.copy(surface);
    marker.userData = { normal, indices: stop.indices, baseScale: marker.scale.x };
    markerGroup.add(marker);
    stopMarkers.push({ marker, indices: stop.indices, normal });
  });
}

function createStarfield() {
  const geometry = new THREE.BufferGeometry();
  const count = 1100;
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    const radius = 12 + Math.random() * 28;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: 0xfff3d1,
    size: 0.018,
    transparent: true,
    opacity: 0.72,
    sizeAttenuation: true
  });
  scene.add(new THREE.Points(geometry, material));
}

function buildTimeline() {
  timelineEl.replaceChildren();
  EVENTS.forEach((event, index) => {
    const item = document.createElement("div");
    item.className = "timeline-item";
    item.dataset.index = String(index);
    item.dataset.category = event.category;
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    item.setAttribute("aria-label", `${formatVisibleDate(event.displayDate)}, ${event.title}`);

    const date = document.createElement("span");
    date.className = "timeline-date";
    date.textContent = formatVisibleDate(event.displayDate);

    item.append(date);
    item.addEventListener("click", () => setActiveEvent(index));
    item.addEventListener("keydown", (keyEvent) => {
      if (keyEvent.key === "Enter" || keyEvent.key === " ") {
        keyEvent.preventDefault();
        setActiveEvent(index);
      }
    });
    timelineEl.append(item);
  });
}

function setActiveEvent(index, options = {}) {
  const next = Math.max(0, Math.min(EVENTS.length - 1, index));
  activeIndex = next;
  const event = EVENTS[activeIndex];

  dateEl.textContent = formatVisibleDate(event.displayDate);
  titleEl.textContent = event.title;
  placeEl.textContent = `${event.city}, ${event.country}`;
  copyEl.textContent = buildDescription(event);
  counterEl.textContent = `${activeIndex + 1} / ${EVENTS.length}`;

  prevEl.disabled = activeIndex === 0;
  nextEl.disabled = activeIndex === EVENTS.length - 1;
  updateMarkers();
  updateRouteFocus();
  focusCameraOn(event, options.instantCamera);
  highlightTimelineItem(options.scroll !== false);
}

function buildDescription(event) {
  const omittedLabels = new Set(["Confirmation", "Ticket", "Trip"]);
  const details = Object.entries(event.meta)
    .filter(([label]) => !omittedLabels.has(label))
    .map(([, value]) => value)
    .filter((value) => value && !event.copy.includes(value));

  return [event.copy, ...details.map(asSentence)].join(" ").trim();
}

function asSentence(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return "";
  }
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

function formatVisibleDate(value) {
  return value.replaceAll("August", "Aug");
}

function updateMarkers() {
  stopMarkers.forEach(({ marker, indices }) => {
    const isActive = indices.includes(activeIndex);
    const hasPassed = indices.some((index) => index <= activeIndex);
    const baseScale = marker.userData.baseScale;
    marker.scale.setScalar(baseScale * (isActive ? 1.7 : hasPassed ? 1.15 : 1));
    marker.material.opacity = isActive ? 1 : hasPassed ? 0.82 : 0.54;
  });
}

function updateRouteFocus() {
  const activeSegment = getActiveSegment();
  routeSegments.forEach((segment) => {
    const isActive = activeSegment === segment;
    const hasPassed = segment.toIndex <= activeIndex;
    segment.mesh.material.opacity = isActive ? 0.95 : hasPassed ? 0.46 : 0.16;
    segment.mesh.material.color.setHex(isActive ? 0xfffbec : segment.color);
  });
}

function highlightTimelineItem(scroll = true) {
  const items = Array.from(timelineEl.querySelectorAll(".timeline-item"));
  items.forEach((item) => {
    const isActive = Number(item.dataset.index) === activeIndex;
    item.classList.toggle("active", isActive);
    item.setAttribute("aria-current", isActive ? "true" : "false");
    if (isActive && scroll) {
      item.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  });
}

function focusCameraOn(event, instant = false) {
  const direction = latLonToVector(event.lat, event.lon, 1).normalize();
  const distance = MOBILE_QUERY.matches ? 4.7 : 4.05;
  const verticalLift = MOBILE_QUERY.matches ? 0.25 : 0.08;
  targetCameraPosition = direction.multiplyScalar(distance).add(new THREE.Vector3(0, verticalLift, 0));
  targetLookAt.set(0, 0, 0);
  cameraFollow = true;

  if (instant) {
    camera.position.copy(targetCameraPosition);
    controls.target.copy(targetLookAt);
  }
}

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  cloudLayer.rotation.y += delta * 0.012;

  if (cameraFollow) {
    camera.position.lerp(targetCameraPosition, 0.035);
    controls.target.lerp(targetLookAt, 0.06);
  }
  controls.update();

  renderer.render(scene, camera);
}

function resizeRenderer() {
  const width = canvas.clientWidth || window.innerWidth;
  const height = canvas.clientHeight || window.innerHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / Math.max(height, 1);
  camera.updateProjectionMatrix();
  focusCameraOn(EVENTS[activeIndex], true);
}

function createArcCurve(from, to) {
  const start = latLonToVector(from.lat, from.lon, 1).normalize();
  const end = latLonToVector(to.lat, to.lon, 1).normalize();
  const angle = Math.acos(THREE.MathUtils.clamp(start.dot(end), -1, 1));
  const height = 0.06 + Math.sin(angle / 2) * 0.58;
  const points = [];

  for (let i = 0; i <= 64; i += 1) {
    const t = i / 64;
    const direction = slerpVectors(start, end, t);
    const altitude = RADIUS + 0.035 + Math.sin(Math.PI * t) * height;
    points.push(direction.multiplyScalar(altitude));
  }

  return new THREE.CatmullRomCurve3(points);
}

function slerpVectors(start, end, t) {
  const dot = THREE.MathUtils.clamp(start.dot(end), -1, 1);
  const theta = Math.acos(dot);
  if (theta < 0.00001) {
    return start.clone();
  }
  const sinTheta = Math.sin(theta);
  const a = Math.sin((1 - t) * theta) / sinTheta;
  const b = Math.sin(t * theta) / sinTheta;
  return start.clone().multiplyScalar(a).add(end.clone().multiplyScalar(b)).normalize();
}

function latLonToVector(lat, lon, radius) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function createDotSprite(color) {
  const canvasEl = document.createElement("canvas");
  canvasEl.width = 96;
  canvasEl.height = 96;
  const context = canvasEl.getContext("2d");
  const hex = `#${color.toString(16).padStart(6, "0")}`;

  context.clearRect(0, 0, canvasEl.width, canvasEl.height);
  context.beginPath();
  context.arc(48, 48, 24, 0, Math.PI * 2);
  context.fillStyle = hex;
  context.fill();
  context.lineWidth = 9;
  context.strokeStyle = "rgba(255, 250, 240, 0.9)";
  context.stroke();

  const texture = new THREE.CanvasTexture(canvasEl);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    opacity: 0.64,
    depthWrite: false
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(0.09, 0.09, 1);
  sprite.renderOrder = 8;
  return sprite;
}

function createFallbackEarthTexture() {
  const canvasEl = document.createElement("canvas");
  canvasEl.width = 1024;
  canvasEl.height = 512;
  const context = canvasEl.getContext("2d");
  const ocean = context.createLinearGradient(0, 0, canvasEl.width, canvasEl.height);
  ocean.addColorStop(0, "#1f5f78");
  ocean.addColorStop(0.48, "#315f61");
  ocean.addColorStop(1, "#1d4c69");
  context.fillStyle = ocean;
  context.fillRect(0, 0, canvasEl.width, canvasEl.height);

  context.fillStyle = "rgba(205, 174, 104, 0.72)";
  roughLand(context, 510, 230, 240, 94, -0.1);
  roughLand(context, 580, 320, 150, 74, 0.2);
  roughLand(context, 735, 250, 130, 68, -0.2);
  roughLand(context, 300, 190, 160, 78, 0.1);
  roughLand(context, 255, 315, 90, 120, -0.3);
  roughLand(context, 860, 370, 90, 46, 0.4);

  context.strokeStyle = "rgba(255,255,255,0.18)";
  context.lineWidth = 1;
  for (let y = 64; y < canvasEl.height; y += 64) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(canvasEl.width, y);
    context.stroke();
  }
  for (let x = 64; x < canvasEl.width; x += 64) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, canvasEl.height);
    context.stroke();
  }

  const texture = new THREE.CanvasTexture(canvasEl);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createCloudTexture() {
  const canvasEl = document.createElement("canvas");
  canvasEl.width = 1024;
  canvasEl.height = 512;
  const context = canvasEl.getContext("2d");
  context.clearRect(0, 0, canvasEl.width, canvasEl.height);
  context.fillStyle = "rgba(255,255,255,0.18)";
  for (let i = 0; i < 120; i += 1) {
    const x = Math.random() * canvasEl.width;
    const y = Math.random() * canvasEl.height;
    const width = 40 + Math.random() * 160;
    const height = 8 + Math.random() * 24;
    context.beginPath();
    context.ellipse(x, y, width, height, Math.random() * Math.PI, 0, Math.PI * 2);
    context.fill();
  }
  const texture = new THREE.CanvasTexture(canvasEl);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function roughLand(context, cx, cy, rx, ry, rotation) {
  context.save();
  context.translate(cx, cy);
  context.rotate(rotation);
  context.beginPath();
  for (let i = 0; i <= 36; i += 1) {
    const angle = (i / 36) * Math.PI * 2;
    const wobble = 0.78 + Math.sin(angle * 3.1) * 0.12 + Math.cos(angle * 5.4) * 0.08;
    const x = Math.cos(angle) * rx * wobble;
    const y = Math.sin(angle) * ry * wobble;
    if (i === 0) {
      context.moveTo(x, y);
    } else {
      context.lineTo(x, y);
    }
  }
  context.closePath();
  context.fill();
  context.restore();
}

function getActiveSegment() {
  let activeSegment = null;
  for (const segment of routeSegments) {
    if (segment.toIndex <= activeIndex) {
      activeSegment = segment;
    }
  }
  return activeSegment;
}

function samePlace(a, b) {
  return Math.abs(a.lat - b.lat) < 0.01 && Math.abs(a.lon - b.lon) < 0.01;
}

function calculateRouteMiles() {
  let miles = 0;
  let previous = EVENTS[0];
  EVENTS.slice(1).forEach((event) => {
    if (!samePlace(previous, event)) {
      miles += haversineMiles(previous, event);
      previous = event;
    }
  });
  return miles;
}

function haversineMiles(a, b) {
  const earthRadiusMiles = 3958.8;
  const dLat = THREE.MathUtils.degToRad(b.lat - a.lat);
  const dLon = THREE.MathUtils.degToRad(b.lon - a.lon);
  const lat1 = THREE.MathUtils.degToRad(a.lat);
  const lat2 = THREE.MathUtils.degToRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * earthRadiusMiles * Math.asin(Math.min(1, Math.sqrt(h)));
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}
