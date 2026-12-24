/* Portfolio (Sites & Skill I Built) data, English — rendered by js/gate.js. Keep ids, urls, images, tags and featured in step with js/sites.js. */
window.SITES = {
  intro: "Mobile web content I built myself with AI, from planning, code and assets to deployment on Cloudflare, plus a Claude skill I made and published on GitHub. The sites and the skill's documentation are in Korean.",
  items: [
    { id: "harucinema", name: "Haru Cinema (하루극장)", url: "https://harucinema.simiya.site/", domain: "harucinema.simiya.site",
      image: "assets/portfolio/harucinema.jpg", imageW: 1200, imageH: 630, category: "Generator",
      summary: "A personal poster generator that combines AI-generated background, character and prop assets on the client and renders them. The share URL carries the combination state so the same poster can be reproduced, and it integrates the Open-Meteo, Nager.Date and OpenStreetMap external APIs.",
      points: [
        "Turns your day into a single movie poster from your age and gender plus the current time, day of the week, weather, city and holiday",
        "Combines 57 backgrounds · 50 lead characters · 20 props · 35 layouts · 129 movies",
        "Next.js 16 · React 19 deployed to Cloudflare Workers with OpenNext"
      ],
      tags: ["AI Assets", "Next.js", "Canvas/Web", "External APIs", "Cloudflare Workers"], featured: true },
    { id: "pixelcamp", name: "Pixel Camp Fireside (픽셀 캠핑 불멍)", url: "https://pixelcamp.simiya.site/", domain: "pixelcamp.simiya.site",
      image: "assets/portfolio/pixelcamp.png", imageW: 1200, imageH: 630, category: "Relaxing",
      summary: "I customized the open-source Pixel Plays engine (MIT) so the campsite scene changes in real time with actual weather and season data. Sound effects are synthesized directly in Web Audio code, and records are kept in local storage.",
      points: [
        "Real Open-Meteo weather is applied every 15 minutes, and campers behave differently when it rains or snows",
        "3 locations (lakeside, valley, pine forest) with scenes for all four seasons",
        "4 AI-made background music tracks (blues, bossa nova, jazz, lo-fi)"
      ],
      tags: ["Pixel Art", "Canvas", "Web Audio", "Weather API", "Cloudflare Workers"], featured: false },
    { id: "meetway", name: "Ideal Type Walk (이상형 산책)", url: "https://meetway.simiya.site/", domain: "meetway.simiya.site",
      image: "assets/portfolio/meetway.jpg", imageW: 1200, imageH: 630, category: "Story",
      summary: "A branching interactive story web app about 5 minutes long. The background scenery changes dynamically with the current weather, time and season at the moment of access, and the choices made during the walk lead to one of 20 result types.",
      points: [
        "4 seasonal scripts where you walk while chatting in a messenger, and 14 character cards you meet at the end of the path",
        "Character and background art made with AI image models, and the walking motion is sprite-sheet animation",
        "Each result gets its own URL and link-preview image"
      ],
      tags: ["Interactive Story", "Dynamic Scene", "AI Assets", "Mobile Web", "Cloudflare Workers"], featured: false },
    { id: "ialki", name: "Isekai Nest (이세계 둥지)", url: "https://ialki.simiya.site/", domain: "ialki.simiya.site",
      image: "assets/portfolio/ialki.png", imageW: 1200, imageH: 630, category: "Game",
      summary: "A virtual pet web game with growth logic that branches into 5 forms based on the user's raising data. It offers a collection book that records the creatures you collect and a memory card sharing feature.",
      points: [
        "You hatch an egg that came down through an isekai portal, and procedural pixel art draws a different spirit beast in code each time from the combination of species and element",
        "Grows from egg to adult over 4 days, with offline progress that continues while you are not connected",
        "Vanilla JS with no build tools, and progress is saved in the browser"
      ],
      tags: ["Game Logic", "Virtual Pet", "Procedural Pixel", "Card Share", "Cloudflare"], featured: false },
    { id: "palmrpg", name: "Palm RPG (손바닥 RPG)", url: "https://palmrpg.simiya.site/", domain: "palmrpg.simiya.site",
      image: "assets/portfolio/palmrpg.jpg", imageW: 1200, imageH: 630, category: "Game",
      summary: "A project that used AI to test whether you can start from concept art made with GPT Image 2 and get all the way to the structure of an isometric-view RPG. I set up a pipeline that turns images generated from the story into isometric SD characters, and confirmed it through to a finished tactics RPG that actually plays.",
      points: [
        "Turned the original art (expression portraits) of the hero and the demon lord into 2-head-tall SD sprites of the same design and attack/casting animation sheets",
        "Isometric coordinate transforms and grid turn-based combat built directly in Canvas 2D with no game library, 6 maps",
        "A comedy fantasy where you have to win to confess to the demon lord you fell for at first sight, and if you lose you go back to the morning and try again"
      ],
      tags: ["AI Concept Art", "Isometric", "SD Sprite Pipeline", "Tactics RPG", "Cloudflare"], featured: false },
    { id: "lamp", name: "Lamp Boat (등불호)", url: "https://lamp.simiya.site/", domain: "lamp.simiya.site",
      image: "assets/portfolio/lamp.jpg", imageW: 1200, imageH: 630, category: "Game",
      summary: "A 3D tile game where you place tiles to light lamps across the five islands of a foggy archipelago, hold off the fog monsters that come each night, and fill a creature collection book. I built it directly in Three.js and TypeScript with no game engine, and set up an AI pipeline that turns original art into low-poly 3D models for the game.",
      points: [
        "Character, creature and boss art goes through Nano Banana Pro (side and back views) → Meshy 3D conversion → Blender low-poly reduction → meshopt compression, with 15 models totaling about 250KB",
        "The 39 story scenes (51 images) were made with an AI image model after fixing the art style with reference images, and the background music and 17 sound effects are synthesized in Web Audio code with no audio files",
        "A pure TypeScript game core separated from the renderer is verified with Vitest, with IndexedDB saves, offline play through a service worker, and mobile touch controls"
      ],
      tags: ["Three.js", "TypeScript", "AI 3D Pipeline", "Web Audio", "Cloudflare Workers"], featured: false },
    { id: "video-director", name: "video-director Skill", url: "https://github.com/likestrike/video-director-skill", domain: "github.com/likestrike", open: "View on GitHub",
      image: "assets/portfolio/video-director.jpg", imageW: 1200, imageH: 630, category: "Claude Skill",
      summary: "A Claude skill that turns a one-line video idea into an AI video prompt with a director's judgment in it. Instead of piling on adjectives, it picks the main subject, divides the running time into segments, and writes in safeguards against common failures such as a product doubling or wheels spinning in place.",
      points: [
        "The cover compares the same model given only the line \"iced americano ad\" (left) with the result after the skill decided the ① subject, ② moment, ③ camera, and ④ light and color (right)",
        "13 genre rule files and 46 directing patterns, from car and food ads to game cinematics, animation and live action, and only the rules that fit the idea are read",
        "In a small blind test comparing still images on 4 topics, two AI graders picked the skill's result as the one more usable as a video scene 8 out of 8 times"
      ],
      tags: ["Claude Skill", "Prompt Engineering", "AI Video", "Open Source (MIT)"], featured: false }
  ]
};
