
const API_URL = "https://science.nasa.gov/wp-json/wp/v2/apod-basic";

const apodImage = document.getElementById("apod-image");
const apodTitle = document.getElementById("apod-title");
const apodExplanation = document.getElementById("apod-explanation");
const apodCopyright = document.getElementById("apod-copyright");
const apodDate = document.getElementById("apod-date");
const apodDateDetail = document.getElementById("apod-date-detail");
const apodDateInfo = document.getElementById("apod-date-info");
const apodMediaType = document.getElementById("apod-media-type");
const apodDateInput = document.getElementById("apod-date-input");
const dateText = document.querySelector(".date-input-wrapper span");
const loadBtn = document.getElementById("load-date-btn");
const todayBtn = document.getElementById("today-apod-btn");

// بتشيل أقواس HTML من الكلام
function clean(text) {
  if (!text) {
    return "";
  }
  return text.replace(/<[^>]*>/g, "");
}

async function getApod(date) {
  try {
    let url = API_URL + "?per_page=1";

    if (date) {
      // 2026-12-23 بتبقى 261223
      let shortDate = date.replace("20", "").replace("-", "").replace("-", "");
      url = API_URL + "/" + shortDate;
    }

    const response = await fetch(url);

    if (response.status !== 200) {
      apodTitle.textContent = "Failed to load image";
      apodExplanation.textContent = "Please try again later";
      return;
    }

    const result = await response.json();
    const data = result[0] || result;

    apodImage.src = data.hdurl;
    apodTitle.textContent = clean(data.title);
    apodExplanation.textContent = clean(data.explanation);
    apodCopyright.textContent = "© " + clean(data.copyright);
    apodDate.textContent = "Astronomy Picture of the Day - " + data.date;
    apodDateDetail.textContent = data.date;
    apodDateInfo.textContent = data.date;
    apodMediaType.textContent = data.media_type;
    dateText.textContent = data.date;
  } catch (error) {
    apodTitle.textContent = "Failed to load image";
    apodExplanation.textContent = "Please try again later";
  }
}

loadBtn.addEventListener("click", function () {
  getApod(apodDateInput.value);
});

todayBtn.addEventListener("click", function () {
  getApod();
});

apodDateInput.addEventListener("click", function () {
  apodDateInput.showPicker();
});

apodDateInput.addEventListener("change", function () {
  dateText.textContent = apodDateInput.value;
});

getApod();

// جزء التاني
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".app-section");

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.dataset.section;
    if (!targetId) return;

    sections.forEach((sec) => {
      sec.classList.toggle("hidden", sec.id !== targetId);
    });

    navLinks.forEach((nav) => {
      const isActive = nav === link;
      nav.classList.toggle("bg-blue-500/10", isActive);
      nav.classList.toggle("text-blue-400", isActive);
      nav.classList.toggle("text-slate-300", !isActive);
    });
  });
});

const featuredLaunch = document.getElementById("featured-launch");
const launchesGrid = document.getElementById("launches-grid");
const launchesCount = document.getElementById("launches-count");
const launchesCountMobile = document.getElementById("launches-count-mobile");

const LAUNCHES_API_URL =
  "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=10";

const FEATURED_CARD = {
  name: "Electron | BlackSky Gen-3 7",
  status: "TBC",
  provider: "Rocket Lab",
  rocket: "Electron",
  date: "Saturday, December 26, 2026",
  time: "05:15 AM UTC",
  location: "Rocket Lab Launch Complex 1, Mahia Peninsula, New Zealand",
  country: "New Zealand",
  note: "Note: Payload and customer identities uncertain and is per launch drop zones locations, TBC. 7th of the BlackSky Gen-3 high resolution Earth-imaging satellites.",
};

const GRID_ORDER = [
  {
    match: /Long March 4B.*Unknown Payload/i,
    name: "Long March 4B | Unknown Payload",
    status: "Go",
    provider: "China Aerospace Science and Technology Corporation",
    date: "Dec 26, 2026",
    time: "11:40 AM UTC",
    rocket: "Long March 4B",
    pad: "Jiuquan Satellite Launch Center, People's...",
  },
  {
    match: /Smart Dragon 3.*Geely/i,
    name: "Smart Dragon 3 | Geely Constellation Group 07?",
    status: "Go",
    provider: "China Rocket Co. Ltd.",
    date: "Dec 27, 2026",
    time: "12:50 AM UTC",
    rocket: "Smart Dragon 3",
    pad: "Haiyang Oriental Spaceport",
  },
  {
    match: /Falcon 9 Block 5.*USSF-494/i,
    name: "Falcon 9 Block 5 | USSF-494",
    status: "Go",
    provider: "SpaceX",
    date: "Dec 28, 2026",
    time: "01:48 AM UTC",
    rocket: "Falcon 9",
    pad: "Vandenberg SFB, CA, USA",
  },
  {
    match: /Long March 12.*SatNet/i,
    name: "Long March 12 | SatNet LEO Group TBD?",
    status: "TBC",
    provider: "China Aerospace Science and Technology Corporation",
    date: "Dec 28, 2026",
    time: "08:00 PM UTC",
    rocket: "Long March 12",
    pad: "Wenchang Space Launch Site, People's Republi...",
  },
  {
    match: /Starlink Group 15-19/i,
    name: "Falcon 9 Block 5 | Starlink Group 15-19",
    status: "Go",
    provider: "SpaceX",
    date: "Dec 30, 2026",
    time: "06:21 PM UTC",
    rocket: "Falcon 9",
    pad: "Vandenberg SFB, CA, USA",
  },
  {
    match: /Vega-C.*IRIDE 1/i,
    name: "Vega-C | IRIDE 1",
    status: "TBD",
    provider: "Avio S.p.A",
    date: "Dec 31, 2026",
    time: "12:00 AM UTC",
    rocket: "Vega-C",
    pad: "Guiana Space Centre, French Guiana",
  },
  {
    match: /Long March 12A.*Flight 2/i,
    name: "Long March 12A | Flight 2",
    status: "TBD",
    provider: "China Aerospace Science and Technology Corporation",
    date: "Dec 31, 2026",
    time: "12:00 AM UTC",
    rocket: "Long March 12A",
    pad: "Jiuquan Satellite Launch Center, People's...",
  },
  {
    match: /NROL-195/i,
    name: "Falcon 9 Block 5 | NROL-195",
    status: "TBC",
    provider: "SpaceX",
    date: "Jan 3, 2027",
    time: "08:50 AM UTC",
    rocket: "Falcon 9",
    pad: "Vandenberg SFB, CA, USA",
  },
  {
    match: /H3-30.*IGS Optical/i,
    name: "H3-30 | IGS Optical Time Diversification 1",
    status: "Go",
    provider: "Mitsubishi Heavy Industries",
    date: "Jan 11, 2027",
    time: "11:00 PM UTC",
    rocket: "H3-30",
    pad: "Tanegashima Space Center, Japan",
  },
];

function getImageUrl(item) {
  return (
    item?.image?.image_url ||
    item?.image?.thumbnail_url ||
    (typeof item?.image === "string" ? item.image : "") ||
    item?.rocket?.configuration?.image_url ||
    ""
  );
}

function renderMedia(item, imgClass, iconClass, fallbackUrl = "") {
  const url = getImageUrl(item) || fallbackUrl;
  const alt = (item?.name || "Launch").replace(/"/g, "&quot;");
  if (!url) return `<i class="${iconClass}"></i>`;

  return `<img src="${url}" alt="${alt}" class="${imgClass}" onerror="console.warn('Img failed:', this.src);this.onerror=null;this.outerHTML='<i class=&quot;${iconClass}&quot;></i>';" />`;
}

function getBadgeClass(status) {
  if (status === "Go") return "bg-green-500/90 text-white";
  if (status === "TBC") return "bg-yellow-500/90 text-yellow-100";
  return "bg-blue-500/90 text-white";
}

function renderLaunches(launches = []) {
  const totalCount = launches.length || 10;
  if (launchesCount) launchesCount.textContent = `${totalCount} Launches`;
  if (launchesCountMobile) launchesCountMobile.textContent = `${totalCount}`;

  const poolUrls = launches
    .map((l) => getImageUrl(l))
    .filter((u, idx, arr) => Boolean(u) && arr.indexOf(u) === idx);

  const first =
    launches.find((l) => /Electron|BlackSky/i.test(l.name || "") && getImageUrl(l)) ||
    launches.find((l) => getImageUrl(l)) ||
    launches[0] ||
    {};

  if (featuredLaunch) {
    const firstMedia = renderMedia(
      first,
      "w-full h-full object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-75",
      "fas fa-rocket text-9xl text-slate-700/50",
      poolUrls[0] || ""
    );

    featuredLaunch.innerHTML = `
      <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all duration-300">
        <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8 items-stretch">
          <div class="flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-3 mb-4">
                <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                  <i class="fas fa-star"></i>
                  Featured Launch
                </span>
                <span class="px-4 py-1.5 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-semibold">
                  ${FEATURED_CARD.status}
                </span>
              </div>
              <h3 class="text-3xl font-bold text-white mb-3 leading-tight">${FEATURED_CARD.name}</h3>
              <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                <div class="flex items-center gap-2">
                  <i class="fas fa-building"></i>
                  <span>${FEATURED_CARD.provider}</span>
                </div>
                <div class="flex items-center gap-2">
                  <i class="fas fa-rocket"></i>
                  <span>${FEATURED_CARD.rocket}</span>
                </div>
              </div>
              <div class="grid xl:grid-cols-2 gap-4 mb-6">
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-calendar"></i>
                    Launch Date
                  </p>
                  <p class="font-semibold text-white">${FEATURED_CARD.date}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-clock"></i>
                    Launch Time
                  </p>
                  <p class="font-semibold text-white">${FEATURED_CARD.time}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-map-marker-alt"></i>
                    Location
                  </p>
                  <p class="font-semibold text-sm text-white">${FEATURED_CARD.location}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-globe"></i>
                    Country
                  </p>
                  <p class="font-semibold text-white">${FEATURED_CARD.country}</p>
                </div>
              </div>
              <p class="text-slate-300 leading-relaxed mb-6">${FEATURED_CARD.note}</p>
            </div>
            <div class="flex flex-col md:flex-row gap-3">
              <button class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
                <i class="fas fa-info-circle"></i>
                View Full Details
              </button>
              <div class="icons self-end md:self-center">
                <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                  <i class="far fa-heart"></i>
                </button>
                <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                  <i class="fas fa-bell"></i>
                </button>
              </div>
            </div>
          </div>
          <div class="relative">
            <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50 flex items-center justify-center">
              ${firstMedia}
              <div class="pointer-events-none absolute inset-0 bg-purple-500/0 group-hover:bg-purple-500/20 mix-blend-screen transition-colors duration-300"></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (launchesGrid) {
    const usedItems = new Set([first]);
    const orderedCards = GRID_ORDER.map((ref) => {
      const matched = launches.find(
        (l) => !usedItems.has(l) && ref.match.test(l.name || "")
      );
      if (matched) usedItems.add(matched);
      return { ref, item: matched || {} };
    });

    launchesGrid.innerHTML = orderedCards
      .map(({ ref, item }, idx) => {
        const badgeColor = getBadgeClass(ref.status);
        const fallbackUrl = poolUrls.length ? poolUrls[idx % poolUrls.length] : "";
        const itemMedia = renderMedia(
          item,
          "w-full h-full object-cover transition-transform duration-300 group-hover:scale-105",
          "fas fa-rocket text-5xl text-slate-700 transition-transform duration-300 group-hover:scale-110",
          fallbackUrl
        );

        return `
          <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer">
            <div class="relative h-48 bg-slate-900/50 flex items-center justify-center overflow-hidden">
              ${itemMedia}
              <div class="absolute top-3 right-3">
                <span class="px-3 py-1 ${badgeColor} backdrop-blur-sm rounded-full text-xs font-semibold">
                  ${ref.status}
                </span>
              </div>
            </div>
            <div class="p-5">
              <div class="mb-3">
                <h4 class="font-bold text-white text-lg mb-2 line-clamp-2 transition-colors duration-300 group-hover:text-blue-400">
                  ${ref.name}
                </h4>
                <p class="text-sm text-slate-400 flex items-center gap-2">
                  <i class="fas fa-building text-xs"></i>
                  ${ref.provider}
                </p>
              </div>
              <div class="space-y-2 mb-4">
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-calendar text-slate-500 w-4"></i>
                  <span class="text-slate-300">${ref.date}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-clock text-slate-500 w-4"></i>
                  <span class="text-slate-300">${ref.time}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-rocket text-slate-500 w-4"></i>
                  <span class="text-slate-300">${ref.rocket}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                  <span class="text-slate-300 line-clamp-1">${ref.pad}</span>
                </div>
              </div>
              <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                  Details
                </button>
                <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                  <i class="far fa-heart"></i>
                </button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }
}

// async function getLaunches() {
//   renderLaunches([]);
//   try {
//     const response = await fetch(LAUNCHES_API_URL);
//     if (!response.ok) {
//       console.warn("API status:", response.status);
//       return;
//     }
//     const data = await response.json();
//     const launches = data.results || [];
//     if (launches.length > 0) {
//       renderLaunches(launches);
//     }
//   } catch (error) {
//     console.log("Error:", error);
//     if (launchesGrid && !launchesGrid.children.length) {
//       launchesGrid.innerHTML = `<p class="text-red-400 col-span-full">حصل خطأ في تحميل البيانات</p>`;
//     }
//   }
// }
const LAUNCHES_CACHE_KEY = "cosmos_launches_cache_v1";
const LAUNCHES_CACHE_TTL_MS = 30 * 60 * 1000;

async function getLaunches() {
  let hasCachedData = false;

  try {
    const rawCache = localStorage.getItem(LAUNCHES_CACHE_KEY);
    if (rawCache) {
      const parsed = JSON.parse(rawCache);
      const isFresh =
        typeof parsed.savedAt === "number" &&
        Date.now() - parsed.savedAt < LAUNCHES_CACHE_TTL_MS;

      if (Array.isArray(parsed.results) && parsed.results.length > 0) {
        renderLaunches(parsed.results);
        hasCachedData = true;
        if (isFresh) return;
      }
    }
  } catch (_) {}

  try {
    const response = await fetch(LAUNCHES_API_URL);

    if (response.status === 429) {
      console.warn("SpaceDevs API rate limit (429): using cached launches.");
      if (!hasCachedData) {
        renderLaunches([]);
      }
      return;
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const launches = data.results || [];

    if (launches.length > 0) {
      localStorage.setItem(
        LAUNCHES_CACHE_KEY,
        JSON.stringify({ savedAt: Date.now(), results: launches })
      );
      renderLaunches(launches);
    }
  } catch (error) {
    console.log("Error:", error);
    if (!hasCachedData && launchesGrid) {
      launchesGrid.innerHTML = `<p class="text-red-400 col-span-full">حصل خطأ في تحميل البيانات</p>`;
    }
  }
}
getLaunches();






const PLANETS_ACTIVE_KEY = "cosmos_active_planet_v1";
const PLANETS_FAVS_KEY = "cosmos_favorite_planets_v1";

const PLANETS_INFO = {
  mercury: {
    name: "Mercury",
    image: "./assets/images/mercury.png",
    alt: "mercury planet detailed realistic render",
    description:
      "Mercury is the smallest and innermost planet in the Solar System. Its orbit around the Sun takes 87.97 Earth days, and it experiences extreme temperature swings due to its thin exosphere.",
    distance: "57.9M km",
    radius: "2,440 km",
    mass: "3.30 × 10²³ kg",
    density: "5.43 g/cm³",
    orbitalPeriod: "88 days",
    rotation: "58.6 days",
    moons: "0",
    gravity: "3.7 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Planet",
    volume: "6.08 × 10¹⁰ km³",
    facts: [
      "Closest planet to the Sun",
      "Has a massive iron core taking up ~85% of its radius",
      "No moons and no rings",
      "Surface temperatures range from -180°C to 430°C",
    ],
    perihelion: "46.0M km",
    aphelion: "69.8M km",
    eccentricity: "0.2056",
    inclination: "7.00°",
    axialTilt: "0.03°",
    temp: "167°C",
    escape: "4.3 km/s",
  },
  venus: {
    name: "Venus",
    image: "./assets/images/venus.png",
    alt: "venus planet detailed realistic render",
    description:
      "Venus is the second planet from the Sun and has a dense carbon dioxide atmosphere that traps heat in a runaway greenhouse effect, making it the hottest planet in the Solar System.",
    distance: "108.2M km",
    radius: "6,052 km",
    mass: "4.87 × 10²⁴ kg",
    density: "5.24 g/cm³",
    orbitalPeriod: "224.7 days",
    rotation: "-243 days",
    moons: "0",
    gravity: "8.87 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Planet",
    volume: "9.28 × 10¹¹ km³",
    facts: [
      "Hottest planet in the Solar System",
      "Rotates backwards (retrograde) compared to most planets",
      "Surface pressure is over 90 times Earth's",
      "Brightest natural object in Earth's sky after the Moon",
    ],
    perihelion: "107.5M km",
    aphelion: "108.9M km",
    eccentricity: "0.0068",
    inclination: "3.39°",
    axialTilt: "177.36°",
    temp: "464°C",
    escape: "10.36 km/s",
  },
  earth: {
    name: "Earth",
    image: "./assets/images/earth.png",
    alt: "earth planet detailed realistic render with clouds and continents",
    description:
      "Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 29% of Earth's surface is land consisting of continents and islands. The remaining 71% is covered with water, mostly by oceans, seas, gulfs, and other salt-water bodies, but also by lakes, rivers, and other fresh water, which together constitute the hydrosphere.",
    distance: "149.6M km",
    radius: "6,371 km",
    mass: "5.97 × 10²⁴ kg",
    density: "5.51 g/cm³",
    orbitalPeriod: "365.25 days",
    rotation: "24 hours",
    moons: "1",
    gravity: "9.8 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Planet",
    volume: "1.08 × 10¹² km³",
    facts: [
      "Only known planet with liquid water",
      "Atmosphere contains 78% nitrogen",
      "Magnetic field protects from solar wind",
      "Formed 4.54 billion years ago",
    ],
    perihelion: "147.1M km",
    aphelion: "152.1M km",
    eccentricity: "0.0167",
    inclination: "0.00°",
    axialTilt: "23.44°",
    temp: "15°C",
    escape: "11.2 km/s",
  },
  mars: {
    name: "Mars",
    image: "./assets/images/mars.png",
    alt: "mars planet detailed realistic render",
    description:
      "Mars is the fourth planet from the Sun and the second-smallest planet in the Solar System, known for its iron-oxide red surface, Olympus Mons, and polar ice caps.",
    distance: "227.9M km",
    radius: "3,390 km",
    mass: "6.42 × 10²³ kg",
    density: "3.93 g/cm³",
    orbitalPeriod: "687 days",
    rotation: "24.6 hours",
    moons: "2",
    gravity: "3.71 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Planet",
    volume: "1.63 × 10¹¹ km³",
    facts: [
      "Home to Olympus Mons, the tallest volcano in the Solar System",
      "Has two small moons: Phobos and Deimos",
      "Thin atmosphere mostly made of carbon dioxide",
      "Shows strong evidence of ancient liquid water",
    ],
    perihelion: "206.7M km",
    aphelion: "249.2M km",
    eccentricity: "0.0934",
    inclination: "1.85°",
    axialTilt: "25.19°",
    temp: "-65°C",
    escape: "5.03 km/s",
  },
  jupiter: {
    name: "Jupiter",
    image: "./assets/images/jupiter.png",
    alt: "jupiter planet detailed realistic render",
    description:
      "Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass more than two and a half times that of all other planets combined.",
    distance: "778.5M km",
    radius: "69,911 km",
    mass: "1.90 × 10²⁷ kg",
    density: "1.33 g/cm³",
    orbitalPeriod: "11.86 years",
    rotation: "9.9 hours",
    moons: "95",
    gravity: "24.79 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Gas Giant",
    volume: "1.43 × 10¹⁵ km³",
    facts: [
      "Largest planet in the Solar System",
      "Great Red Spot is a giant long-lived storm",
      "Shortest day of all planets (~9.9 hours)",
      "Europa may harbor a subsurface ocean",
    ],
    perihelion: "740.5M km",
    aphelion: "816.6M km",
    eccentricity: "0.0489",
    inclination: "1.30°",
    axialTilt: "3.13°",
    temp: "-110°C",
    escape: "59.5 km/s",
  },
  saturn: {
    name: "Saturn",
    image: "./assets/images/saturn.png",
    alt: "saturn planet detailed realistic render",
    description:
      "Saturn is the sixth planet from the Sun and the second-largest in the Solar System. It is a gas giant famous for its extensive, bright ring system made of ice and rock.",
    distance: "1.43B km",
    radius: "58,232 km",
    mass: "5.68 × 10²⁶ kg",
    density: "0.69 g/cm³",
    orbitalPeriod: "29.45 years",
    rotation: "10.7 hours",
    moons: "146",
    gravity: "10.44 m/s²",
    discoverer: "Known since antiquity",
    discoveryDate: "Ancient",
    bodyType: "Gas Giant",
    volume: "8.27 × 10¹⁴ km³",
    facts: [
      "Most prominent ring system in the Solar System",
      "Lower average density than liquid water",
      "Titan has a dense atmosphere and liquid methane lakes",
      "Has a hexagonal jet stream at its north pole",
    ],
    perihelion: "1.35B km",
    aphelion: "1.51B km",
    eccentricity: "0.0565",
    inclination: "2.49°",
    axialTilt: "26.73°",
    temp: "-140°C",
    escape: "35.5 km/s",
  },
  uranus: {
    name: "Uranus",
    image: "./assets/images/uranus.png",
    alt: "uranus planet detailed realistic render",
    description:
      "Uranus is the seventh planet from the Sun and an ice giant whose rotational axis is tilted almost sideways relative to its orbit.",
    distance: "2.87B km",
    radius: "25,362 km",
    mass: "8.68 × 10²⁵ kg",
    density: "1.27 g/cm³",
    orbitalPeriod: "84 years",
    rotation: "-17.2 hours",
    moons: "28",
    gravity: "8.69 m/s²",
    discoverer: "William Herschel",
    discoveryDate: "1781",
    bodyType: "Ice Giant",
    volume: "6.83 × 10¹³ km³",
    facts: [
      "Rotates nearly on its side (axial tilt ~97.8°)",
      "First planet discovered with a telescope",
      "Coldest planetary atmosphere in the Solar System",
      "Has 13 known faint rings",
    ],
    perihelion: "2.75B km",
    aphelion: "3.00B km",
    eccentricity: "0.0463",
    inclination: "0.77°",
    axialTilt: "97.77°",
    temp: "-195°C",
    escape: "21.3 km/s",
  },
  neptune: {
    name: "Neptune",
    image: "./assets/images/neptune.png",
    alt: "neptune planet detailed realistic render",
    description:
      "Neptune is the eighth and farthest major planet from the Sun, an ice giant whipped by the fastest sustained winds in the Solar System.",
    distance: "4.50B km",
    radius: "24,622 km",
    mass: "1.02 × 10²⁶ kg",
    density: "1.64 g/cm³",
    orbitalPeriod: "164.8 years",
    rotation: "16.1 hours",
    moons: "16",
    gravity: "11.15 m/s²",
    discoverer: "Urbain Le Verrier & Johann Galle",
    discoveryDate: "1846",
    bodyType: "Ice Giant",
    volume: "6.25 × 10¹³ km³",
    facts: [
      "Supersonic winds reaching over 2,000 km/h",
      "First planet located via mathematical prediction",
      "Triton orbits backwards and is likely a captured KBO",
      "Deep blue color comes from atmospheric methane",
    ],
    perihelion: "4.45B km",
    aphelion: "4.55B km",
    eccentricity: "0.0095",
    inclination: "1.77°",
    axialTilt: "28.32°",
    temp: "-200°C",
    escape: "23.5 km/s",
  },
};

function setPlanetText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function getPlanetFavs() {
  try {
    return JSON.parse(localStorage.getItem(PLANETS_FAVS_KEY) || "[]");
  } catch (_) {
    return [];
  }
}

function updatePlanetHeart(planetId) {
  const section = document.getElementById("planets");
  if (!section) return;
  const heartBtn = section.querySelector("button i.fa-heart")?.closest("button");
  if (!heartBtn) return;

  const isFav = getPlanetFavs().includes(planetId);
  const icon = heartBtn.querySelector("i");
  if (icon) {
    icon.classList.toggle("fas", isFav);
    icon.classList.toggle("far", !isFav);
    icon.classList.toggle("text-rose-400", isFav);
  }
  heartBtn.dataset.planetFav = planetId;
}

function renderPlanetDetails(planetId) {
  const id = PLANETS_INFO[planetId] ? planetId : "earth";
  const planet = PLANETS_INFO[id];

  // تمييز الكارت النشط في الصف العلوي
  document.querySelectorAll("#planets-grid .planet-card").forEach((card) => {
    const active = card.dataset.planetId === id;
    card.classList.toggle("border-blue-500", active);
    card.classList.toggle("ring-2", active);
    card.classList.toggle("ring-blue-400/60", active);
  });

  // الكارت الرئيسي
  const img = document.getElementById("planet-detail-image");
  if (img) {
    img.src = planet.image;
    img.alt = planet.alt;
  }
  setPlanetText("planet-detail-name", planet.name);
  setPlanetText("planet-detail-description", planet.description);

  // الشبكة الأساسية (8 قيم)
  setPlanetText("planet-distance", planet.distance);
  setPlanetText("planet-radius", planet.radius);
  setPlanetText("planet-mass", planet.mass);
  setPlanetText("planet-density", planet.density);
  setPlanetText("planet-orbital-period", planet.orbitalPeriod);
  setPlanetText("planet-rotation", planet.rotation);
  setPlanetText("planet-moons", planet.moons);
  setPlanetText("planet-gravity", planet.gravity);

  // كارت Discovery Info
  setPlanetText("planet-discoverer", planet.discoverer);
  setPlanetText("planet-discovery-date", planet.discoveryDate);
  setPlanetText("planet-body-type", planet.bodyType);
  setPlanetText("planet-volume", planet.volume);

  // كارت Quick Facts
  const factsList = document.getElementById("planet-facts");
  if (factsList) {
    factsList.innerHTML = planet.facts
      .map(
        (fact) => `
          <li class="flex items-start">
            <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
            <span class="text-slate-300">${fact}</span>
          </li>
        `
      )
      .join("");
  }

  // كارت Orbital Characteristics
  setPlanetText("planet-perihelion", planet.perihelion);
  setPlanetText("planet-aphelion", planet.aphelion);
  setPlanetText("planet-eccentricity", planet.eccentricity);
  setPlanetText("planet-inclination", planet.inclination);
  setPlanetText("planet-axial-tilt", planet.axialTilt);
  setPlanetText("planet-temp", planet.temp);
  setPlanetText("planet-escape", planet.escape);

  updatePlanetHeart(id);

  try {
    localStorage.setItem(PLANETS_ACTIVE_KEY, id);
  } catch (_) {}
}

document.addEventListener("click", (e) => {
  const card = e.target.closest("#planets-grid .planet-card[data-planet-id]");
  if (card) {
    renderPlanetDetails(card.dataset.planetId);
    return;
  }

  const heartBtn = e.target.closest("#planets button[data-planet-fav]");
  if (heartBtn) {
    const id = heartBtn.dataset.planetFav;
    const favs = getPlanetFavs();
    const next = favs.includes(id) ? favs.filter((item) => item !== id) : [...favs, id];
    try {
      localStorage.setItem(PLANETS_FAVS_KEY, JSON.stringify(next));
    } catch (_) {}
    updatePlanetHeart(id);
  }
});

(function initPlanets() {
  let saved = "earth";
  try {
    saved = localStorage.getItem(PLANETS_ACTIVE_KEY) || "earth";
  } catch (_) {}
  renderPlanetDetails(saved);
})();




(() => {
  const PLANET_COMPARISON_ROWS = [
    {
      id: "uranus",
      name: "Uranus",
      color: "#38bdf8",
      distanceAu: "19.19",
      diameter: "50,724",
      massEarth: "14.536",
      orbitalPeriod: "84.0 years",
      moons: "29",
      type: "Ice Giant",
      badgeBg: "rgba(56, 189, 248, 0.25)",
      badgeColor: "#bae6fd",
      badgeBorder: "rgba(56, 189, 248, 0.55)",
    },
    {
      id: "neptune",
      name: "Neptune",
      color: "#2563eb",
      distanceAu: "30.07",
      diameter: "49,244",
      massEarth: "17.148",
      orbitalPeriod: "164.8 years",
      moons: "16",
      type: "Ice Giant",
      badgeBg: "rgba(37, 99, 235, 0.35)",
      badgeColor: "#bfdbfe",
      badgeBorder: "rgba(96, 165, 250, 0.6)",
    },
    {
      id: "jupiter",
      name: "Jupiter",
      color: "#fb923c",
      distanceAu: "5.20",
      diameter: "139,822",
      massEarth: "317.829",
      orbitalPeriod: "11.9 years",
      moons: "115",
      type: "Gas Giant",
      badgeBg: "rgba(139, 92, 246, 0.32)",
      badgeColor: "#ddd6fe",
      badgeBorder: "rgba(167, 139, 250, 0.55)",
    },
    {
      id: "mars",
      name: "Mars",
      color: "#ef4444",
      distanceAu: "1.52",
      diameter: "6,779",
      massEarth: "0.107",
      orbitalPeriod: "1.9 years",
      moons: "2",
      type: "Terrestrial",
      badgeBg: "rgba(234, 88, 12, 0.35)",
      badgeColor: "#fed7aa",
      badgeBorder: "rgba(251, 146, 60, 0.55)",
    },
    {
      id: "mercury",
      name: "Mercury",
      color: "#94a3b8",
      distanceAu: "0.39",
      diameter: "4,879",
      massEarth: "0.055",
      orbitalPeriod: "88 days",
      moons: "0",
      type: "Terrestrial",
      badgeBg: "rgba(234, 88, 12, 0.35)",
      badgeColor: "#fed7aa",
      badgeBorder: "rgba(251, 146, 60, 0.55)",
    },
    {
      id: "saturn",
      name: "Saturn",
      color: "#facc15",
      distanceAu: "9.54",
      diameter: "116,464",
      massEarth: "95.161",
      orbitalPeriod: "29.5 years",
      moons: "293",
      type: "Gas Giant",
      badgeBg: "rgba(139, 92, 246, 0.32)",
      badgeColor: "#ddd6fe",
      badgeBorder: "rgba(167, 139, 250, 0.55)",
    },
    {
      id: "earth",
      name: "Earth",
      color: "#60a5fa",
      distanceAu: "1.00",
      diameter: "12,742",
      massEarth: "1.000",
      orbitalPeriod: "1.0 years",
      moons: "1",
      type: "Terrestrial",
      badgeBg: "rgba(234, 88, 12, 0.35)",
      badgeColor: "#fed7aa",
      badgeBorder: "rgba(251, 146, 60, 0.55)",
    },
    {
      id: "venus",
      name: "Venus",
      color: "#f97316",
      distanceAu: "0.72",
      diameter: "12,104",
      massEarth: "0.815",
      orbitalPeriod: "225 days",
      moons: "0",
      type: "Terrestrial",
      badgeBg: "rgba(234, 88, 12, 0.35)",
      badgeColor: "#fed7aa",
      badgeBorder: "rgba(251, 146, 60, 0.55)",
    },
  ];

  window.renderPlanetComparisonTable = function renderPlanetComparisonTable(activeId = "earth") {
    const tbody = document.getElementById("planet-comparison-tbody");
    if (!tbody) return;

    tbody.innerHTML = PLANET_COMPARISON_ROWS.map((row) => {
      const isActive = row.id === activeId;
      return `
        <tr
          data-planet-row="${row.id}"
          class="hover:bg-slate-800/40 transition-colors cursor-pointer ${isActive ? "bg-slate-800/60" : ""}"
        >
          <td class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-[#0f172a] z-10">
            <div class="flex items-center space-x-2 md:space-x-3">
              <span
                class="w-5 h-5 md:w-6 md:h-6 rounded-full flex-shrink-0 inline-block"
                style="background-color:${row.color} !important"
              ></span>
              <span class="font-semibold text-sm md:text-base whitespace-nowrap text-white">${row.name}</span>
            </div>
          </td>
          <td class="px-4 md:px-6 py-3 md:py-4 text-slate-200 text-sm md:text-base whitespace-nowrap">${row.distanceAu}</td>
          <td class="px-4 md:px-6 py-3 md:py-4 text-slate-200 text-sm md:text-base whitespace-nowrap">${row.diameter}</td>
          <td class="px-4 md:px-6 py-3 md:py-4 text-slate-200 text-sm md:text-base whitespace-nowrap">${row.massEarth}</td>
          <td class="px-4 md:px-6 py-3 md:py-4 text-slate-200 text-sm md:text-base whitespace-nowrap">${row.orbitalPeriod}</td>
          <td class="px-4 md:px-6 py-3 md:py-4 text-slate-200 text-sm md:text-base whitespace-nowrap">${row.moons}</td>
          <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
            <span
              class="px-2.5 py-1 rounded text-xs font-medium inline-block"
              style="background:${row.badgeBg} !important;color:${row.badgeColor} !important;border:1px solid ${row.badgeBorder} !important"
            >${row.type}</span>
          </td>
        </tr>
      `;
    }).join("");
  };

  document.addEventListener("click", (e) => {
    const row = e.target.closest("#planet-comparison-tbody tr[data-planet-row]");
    if (!row) return;
    const planetId = row.dataset.planetRow;
    if (typeof renderPlanetDetails === "function") {
      renderPlanetDetails(planetId);
    }
    window.renderPlanetComparisonTable(planetId);
  });

  const bootTable = () => {
    let saved = "earth";
    try {
      saved = localStorage.getItem("cosmos_active_planet_v1") || "earth";
    } catch (_) {}
    window.renderPlanetComparisonTable(saved);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootTable);
  } else {
    bootTable();
  }
})();


(() => {
  const LAUNCH_ORDER = [
    "long march 4b",
    "smart dragon 3",
    "ussf-494",
    "long march 12 | satnet",
    "starlink group 15-19",
    "vega-c",
    "long march 12a",
    "nrol-195",
    "h3-30",
  ];

  const LAUNCH_CACHE_KEY = "cosmos_launches_cache_v1";

  function applyLaunchHoverZoom(root = document) {
    root.querySelectorAll("#launches-grid img, [data-launch-card] img, .launch-card img").forEach((img) => {
      const box = img.parentElement;
      if (box) {
        box.classList.add("overflow-hidden");
      }
      img.classList.add("transition-transform", "duration-300", "ease-out", "group-hover:scale-110", "hover:scale-110");
    });
  }

  function getOrderRank(card) {
    const text = (card.textContent || "").toLowerCase();
    const idx = LAUNCH_ORDER.findIndex((key) => text.includes(key));
    return idx === -1 ? LAUNCH_ORDER.length : idx;
  }

  function reorderLaunchesGrid() {
    const grid =
      document.getElementById("launches-grid") ||
      document.querySelector('[data-section="launches"] .grid');
    if (!grid) return;

    const cards = Array.from(grid.children).filter((el) => el.nodeType === 1);
    if (!cards.length) return;

    cards.sort((a, b) => getOrderRank(a) - getOrderRank(b));
    cards.forEach((card) => {
      card.classList.add("group");
      grid.appendChild(card);
    });

    applyLaunchHoverZoom(grid);

    try {
      const snapshot = cards.slice(0, 9).map((card) => card.outerHTML);
      localStorage.setItem(LAUNCH_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), cards: snapshot }));
    } catch (_) {}
  }

  function restoreCachedLaunchesIfEmpty() {
    const grid =
      document.getElementById("launches-grid") ||
      document.querySelector('[data-section="launches"] .grid');
    if (!grid || grid.children.length > 0) return;

    try {
      const raw = localStorage.getItem(LAUNCH_CACHE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed?.cards) && parsed.cards.length) {
        grid.innerHTML = parsed.cards.join("");
        applyLaunchHoverZoom(grid);
      }
    } catch (_) {}
  }

  const bootLaunches = () => {
    restoreCachedLaunchesIfEmpty();
    reorderLaunchesGrid();

    const grid =
      document.getElementById("launches-grid") ||
      document.querySelector('[data-section="launches"] .grid');
    if (!grid || typeof MutationObserver === "undefined") return;

    let timer = null;
    const observer = new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        observer.disconnect();
        reorderLaunchesGrid();
        observer.observe(grid, { childList: true });
      }, 60);
    });
    observer.observe(grid, { childList: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootLaunches);
  } else {
    bootLaunches();
  }
})();

