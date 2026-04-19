/**
 * ═══════════════════════════════════════════════════════════════════════════
 * SINGLE CONTROL FILE — edit this file to update the whole website.
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * MUSIC: Add your MP3 to `public/music/` (e.g. public/music/our-song.mp3) and set
 *        music.src to "/music/our-song.mp3". Browsers block autoplay; the visitor
 *        taps "Play" once — then it can play across all pages while navigating.
 *
 * IMAGES: Replace any `src` URL with your own links or files in `public/`
 *         (e.g. "/photos/samreen.jpg").
 *
 * THEME / COLOURS: Bright light romantic palettes in `src/index.css`.
 *                  Set `ui.theme` to `default` | `swan` | `golden` | `lilac`.
 *
 * PROPOSAL: Copy, whispers, and images live in `proposal` — route `/proposal`; nav link is styled apart from other items.
 *
 * HOME: `home.proposalInvite` asks her to open `/proposal`. `letter` drives the old-style letter block (date, salutation, sign-off).
 *
 * SPLASH: `splash` — full-screen welcome on load (`SplashScreen`); timing + lines editable here.
 */

export const siteControl = {
  /**
   * Global look — ties to `[data-theme]` in index.css (colours + gradients).
   */
  ui: {
    theme: 'default',
  },

  meta: {
    siteTitle: 'Samreen — with love',
    description: 'A small place on the web for Samreen, from Roshaan.',
  },

  /**
   * First-visit full-screen welcome — shows a few seconds while the app mounts.
   * Names come from `people` unless you override below.
   */
  splash: {
    /** Total time before overlay removes (ms). Fade starts slightly earlier. */
    durationMs: 7000,
    /** Fade-out animation length (ms) */
    fadeMs: 900,
    eyebrow: 'With love',
    line: 'A little world of petals, verses, and patience — just for you.',
    subline: 'Opening…',
  },

  /** Main people — used across the site */
  people: {
    her: {
      fullName: 'Samreen Ahtasham',
      /** Shown on home and headers */
      shortName: 'Samreen',
      /** e.g. "13 February 2006" — display only */
      birthDate: '13 February 2006',
      /** Optional ISO for future use (birthday surprises, age display) */
      birthIso: '2006-02-13',
    },
    him: {
      fullName: 'Roshaan Haider',
      shortName: 'Roshaan',
    },
  },

  /** Home page hero */
  home: {
    eyebrow: 'For you',
    headline: 'Samreen',
    subline: 'Every page here is a quiet thank-you for being exactly who you are.',
    quote:
      'Some hearts feel like home long before you find the words — yours is one of them.',
    /**
     * Shown on Home — asks her to open the full Proposal page (`/proposal`).
     */
    proposalInvite: {
      eyebrow: 'Please read',
      title: 'A proposal waits for you',
      lines: [
        'Samreen — I have set aside a page only for my proposal: words I could not leave unsaid.',
        'When you are ready, I ask you kindly to open it, read it slowly, and take your time. No rush, no tricks — only what I mean, line by line.',
      ],
      ctaLabel: 'Open my proposal',
      ctaHint: 'You will find the rest on the next page — written for you alone.',
    },
  },

  /**
   * Home — classic letter block (old-fashioned salutation, date, signature).
   * Edit lines here; styling lives in `index.css` (`.site-home-letter`).
   */
  letter: {
    title: 'Letter',
    dateLine: '19 April 2026',
    salutation: 'My dearest Samreen,',
    paragraphs: [
      'If letters still mean anything in a world of quick messages, let this one carry the old courtesy: you are spoken of here with respect, with wonder, and with a tenderness I do not know how to dress up in smaller words.',
      'Your beauty — not the narrow kind screens sell, but the real kind: the softness of your face when you laugh, the warmth of your frame, the chubby grace I love without apology, the kindness that makes people feel braver after they have met you. I see you — not as an idea, but as a person I cannot pretend is ordinary.',
      'And if the answer is “not yet,” or “not in this way,” I will not turn that into a verdict on my heart. I will wait — not as pressure, but as patience — for as long as my life allows, because some things do not expire with a single season. You are worth that wait.',
    ],
    closingPhrase: 'Yours, in honesty and devotion,',
    signature: 'Roshaan',
  },

  /** Timeline-style cards (Home) */
  moments: [
    {
      title: 'A February soul',
      detail: 'Born 13 February 2006 — winter softness and spring hope in one.',
    },
    {
      title: 'Lahore & Abbottabad',
      detail: 'Your favourite cities in order — old Lahore first, then the cool hills of Abbottabad.',
    },
    {
      title: 'Words & petals',
      detail: 'Urdu on your tongue, flowers in your imagination — beauty doubled.',
    },
  ],

  closingLine: 'Always yours, in every chapter — Roshaan.',

  /**
   * Swan — her favourite bird. Edit all copy here; hero image URL too.
   */
  swan: {
    title: 'The Swan',
    subtitle: 'For Samreen — grace, printed in feathers and glass-clear water.',
    /** Wikimedia Commons — reliable hotlink; swap for your own file in public/ if you prefer */
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/3/35/Mute_swan_Vrhnika.jpg',
    heroImageAlt: 'Mute swan on water — Cygnus olor',
    lead:
      'They say the swan is all curve and calm — a line of light moving where the water forgets to ripple. You have always loved them; this page holds words meant only for you.',
    sections: [
      {
        heading: 'Still water, long thoughts',
        paragraphs: [
          'A swan does not hurry the lake. It trusts the surface to carry it — and somehow the whole scene becomes gentler. That is how I think of the way you move through your days: unshowy, grounded, quietly unforgettable.',
          'If I could give you a reflection for every hard hour, it would look like this: white plumage on soft blue, the world hushed enough to hear your own heart.',
        ],
      },
      {
        heading: 'Pair bonds and loyalty',
        paragraphs: [
          'Swans are known for staying — for choosing one path across the water and keeping it. Not loud loyalty, but the kind that shows up in small, repeated kindnesses. That is the sort of steadiness I wish back toward you, in every season.',
        ],
      },
      {
        heading: 'Written for you',
        paragraphs: [
          'Your favourite bird is not an accident. It is elegance without performance, strength without sharp edges — and yes, it is a little romantic, which suits you more than you admit.',
          'From Roshaan — knowing you carry Lahore and Abbottabad in your chest, trips to Islamabad’s monuments in your memory, Urdu on your tongue, and flowers in your imagination. The swan is one more gentle mirror for all of that beauty.',
        ],
      },
    ],
    quote:
      'May you always find water calm enough to see yourself clearly — and someone beside you who never tires of watching you glide.',
    signOff: 'Always — Roshaan',
  },

  /**
   * Flower gallery — swap `src` for your favourite images.
   * Use high-resolution links; keep `alt` kind and accurate.
   */
  flowers: {
    intro:
      'A garden picked for you — roses, peonies, and colours that feel like your kind of gentle.',
    /** All Wikimedia Commons direct file URLs (stable). Replace with /public/... if you like. */
    items: [
      {
        src: 'https://plus.unsplash.com/premium_photo-1669997826684-785d9039f547?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cm9zZXN8ZW58MHx8MHx8fDA%3D',
        alt: 'Deep pink rose in bloom',
        caption: 'Roses — classic, bold, and tender all at once.',
      },
      {
        src: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Peony_Pink.jpg',
        alt: 'Pink peony with water droplets',
        caption: 'Peonies — full hearts in petal form.',
      },
      {
        src: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Tulipan_%28Tulipa%29.jpg',
        alt: 'Red tulip flower',
        caption: 'Tulips — bright lines against the sky.',
      },
      {
        src: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zmxvd2Vyc3xlbnwwfHwwfHx8MA%3D%3D',
        alt: 'Cherry blossom flowers',
        caption: 'Blossoms — short seasons, long memories.',
      },
      {
        src: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Daffodil_%281%29.jpg',
        alt: 'Yellow daffodil flowers',
        caption: 'Sunlit blooms — warmth you can almost hold.',
      },
      {
        src: 'https://media.istockphoto.com/id/2196545732/photo/cosmos-blooming-in-a-park.webp?a=1&b=1&s=612x612&w=0&k=20&c=cUwf4sKUDDFI3UCK-lsmJK9jjqFhtuKvuC5PmuEE9eM=',
        alt: 'Colourful wildflower meadow',
        caption: 'Wildflowers — free, honest, and quietly brave.',
      },
    ],
  },

  /**
   * Cities — order is her favourites: 1) Lahore 2) Abbottabad.
   * Image URLs are direct Wikimedia Commons files (stable). Galleries hold extra views.
   * `islamabadLove` on Lahore: monuments in the capital she loves (historical / iconic).
   */
  cities: [
    {
      slug: 'lahore',
      name: 'Lahore',
      tagline: 'Androon shehr, Badshahi walls, and lanes that remember every footstep.',
      description:
        'Lahore is the city you put first — Walled City light, Mughal stone, food smoke at midnight, and the hush inside the Badshahi courtyard. Androon Lahore is not just “old town”; it is layers of history you can walk through with your hands on the same doorframes generations touched before you.',
      image:
        'https://letstravel.pk/wp-content/uploads/2022/11/badshahi-mosque-main-courtyard.jpeg',
      imageAlt: 'Badshahi Mosque, Lahore — red sandstone and domes against the sky',
      highlights: [
        'Androon Lahore & the Walled City — Delhi Gate, spice, and stories',
        'Badshahi Mosque & Lahore Fort — Mughal heart of the city',
        'Wazir Khan Mosque — frescoes and the lane-life of the old quarter',
      ],
      gallery: [
        {
          src: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Wazir_Khan_Mosque%2C_Lahore.jpg',
          alt: 'Wazir Khan Mosque facade with intricate tilework',
          caption: 'Wazir Khan Mosque — Androon Lahore, where every tile holds a colour.',
        },
        {
          src: 'https://upload.wikimedia.org/wikipedia/commons/9/92/Lahore_Fort.jpg',
          alt: 'Lahore Fort walls and gate',
          caption: 'Lahore Fort (Shahi Qila) — power and poetry in one skyline.',
        },
        {
          src: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Delhi_Gate%2C_Lahore.jpg',
          alt: 'Delhi Gate of the Walled City of Lahore',
          caption: 'Delhi Gate — stepping into the Walled City and its narrow, living lanes.',
        },
      ],
      islamabadLove: {
        title: 'Islamabad — trips to the capital',
        intro:
          'You love historical places and clean horizons; Islamabad is where the hills meet mosques and monuments — not “old” like Androon, but part of how you read Pakistan’s story.',
        images: [
          {
            src: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Faisal_Mosque%2C_Islamabad%2C_Pakistan.jpg',
            alt: 'Faisal Mosque Islamabad against the Margalla hills',
            caption: 'Faisal Mosque — white geometry against the Margallas.',
          },
          {
            src: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Pakistan_Monument%2C_Islamabad.jpg',
            alt: 'Pakistan Monument petals at dusk',
            caption: 'Pakistan Monument — the country’s story cast in stone.',
          },
        ],
      },
    },
    {
      slug: 'abbottabad',
      name: 'Abbottabad',
      tagline: 'Pine air, Ilyasi hill, and the Hazara sky opening wide.',
      description:
        'Your second favourite city sits softer and higher — Hazara District’s green belt, cooler evenings, and the famous Ilyasi Mosque above the town. It is the kind of place that feels like a deep breath after the plain’s heat: mountains in the distance, chai that cools with the breeze.',
      image:
        'https://images.unsplash.com/photo-1660810265253-57e60ee14907?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGFib3R0YWJhZHxlbnwwfHwwfHx8MA%3D%3D',
      imageAlt: 'Ilyasi Mosque, Abbottabad, stone and trees on a ridge',
      highlights: [
        'Ilyasi Mosque — the ridge-top jamaat khana the city is known for',
        'Views over Abbottabad and the surrounding hills',
        'Roads toward Nathia Gali & the Galiyat — weekend air in the pines',
      ],
      gallery: [
        {
          src: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/ABBOTTABAD_VIEW_FROM_ILYASI_MOSQUE.JPG',
          alt: 'Panoramic view of Abbottabad from Ilyasi',
          caption: 'City and hills — the view everyone climbs up for.',
        },
        {
          src: 'https://upload.wikimedia.org/wikipedia/commons/3/32/Ilyasi_Mosque%2C_Abbottabad%2C_Pakistan.jpg',
          alt: 'Ilyasi Mosque architecture close view',
          caption: 'Ilyasi Mosque — stone, trees, and the call to prayer over the valley.',
        },
      ],
    },
  ],

  /**
   * Urdu poetry — lines many readers know; swap for your favourites.
   * `urdu` uses proper script; `roman` helps readers who read Latin script.
   */
  poetry: {
    intro:
      'Urdu holds feeling in a single line. Here are a few verses to sit with — replace them in this file with the shayari that sounds like you two.',
    verses: [
      // {
      //   urdu: 'مُجھ سے پہلی سی محبّت مری محبُوب نہ مانگ',
      //   roman: 'Mujh se pehli si mohabbat meri mehboob na maang',
      //   poet: 'فیض احمد فیض',
      //   note: 'From the poem “Mujh Se Pehli Si Mohabbat” — love that asks for nothing back.',
      // },
      {
        urdu: 'ہزاروں خواہشیں ایسی کہ ہر خواہش پہ دم نکلے',
        roman: 'Hazaaron khwahishen aisi ke har khwahish pe dam nikle',
        poet: 'مرزا اسد اللہ خان غالب',
        note: 'A heartbeat of longing — Ghalib in one unforgettable line.',
      },
      {
        urdu: 'دِل ہی تو ہے نہ سنگ و خشت، درد سے بھر نہ آئے کیوں',
        roman: 'Dil hi to hai na sang-o-khisht, dard se bhar na aaye kyun',
        poet: 'مرزا اسد اللہ خان غالب',
        note: 'The heart is not stone — why should it not fill with ache?',
      },
      {
        urdu: 'تم سے پہلے بھی دنیا بہت خوبصورت تھی، تم آئے تو اور بھی ہو گئی',
        roman: 'Tum se pehle bhi duniya bohat khoobsurat thi, tum aaye to aur bhi ho gayi',
        poet: 'پروین شاکر',
        note: 'A gentle truth — the world was lovely; you made it lovelier.',
      },
      {
        urdu: 'رَنج سے خو گزار ہو گئے لوگ',
        roman: 'Ranj se khoo-guzaar ho gaye log',
        poet: 'احمد فراز',
        note: 'Grief, lived in until it becomes a kind of home — Faraz.',
      },
      {
        urdu: 'بول، کہ لَب آزاد ہیں تیرے',
        roman: 'Bol, ke lab azaad hain tere',
        poet: 'فیض احمد فیض',
        note: 'Speak — your lips are free. A line that still opens rooms.',
      },
    ],
  },

  /** Virtual “gifts” — edit text; add `href` for real links (playlist, map, etc.) */
  gifts: [
    {
      title: 'This website',
      description: 'Hand-built pages you can revisit any time — change everything from one control file.',
      icon: '💝',
      href: null,
    },
    {
      title: 'A playlist in waiting',
      description: 'Add a Spotify/YouTube link in siteControl when you are ready.',
      icon: '🎵',
      href: null,
    },
    {
      title: 'Lahore sunset',
      description: 'A future evening in the city you love — chai, rooftop, no rush.',
      icon: '🌆',
      href: null,
    },
    {
      title: 'Abbottabad hills',
      description: 'Pine breeze, Ilyasi above the town, your song playing on the road.',
      icon: '🚗',
      href: null,
    },
    {
      title: 'Poetry night',
      description: 'Urdu verses, soft light, and your laugh between the lines.',
      icon: '📖',
      href: null,
    },
    {
      title: 'Flowers, real ones',
      description: 'Because screens are pretty — but petals are proof.',
      icon: '🌹',
      href: null,
    },
  ],

  /**
   * Proposal — a quiet page for words that stay true even when the answer is “not yet”.
   * Edit copy here; swap `images[].src` for your own photos or CC-licensed anime art you love.
   */
  proposal: {
    /** Shown in the nav — stands out from other links */
    navLabel: 'Proposal',
    navHint: '♥',
    eyebrow: 'For Samreen',
    title: 'The answer can wait. My heart cannot.',
    subtitle:
      'A place for honesty — for the soft weight of hope, and for you exactly as you are.',
    lead:
      'Samreen — no matter that you have said no for now, I will wait for you my whole life. You are my swan, my everything: the grace I look for, the home I mean when I say “home.”',

    sections: [
      {
        heading: 'What “no for now” changes — and what it does not',
        paragraphs: [
          'If the timing was wrong, or the moment too loud, or your heart needed room — I hear that. Rejection of a moment is not erasure of us; it is one sentence in a longer story.',
          'What stays: my respect for your boundaries, my gratitude for your kindness, and my certainty that you deserve a love that does not rush you or shrink you.',
        ],
      },
      {
        heading: 'The parts of you I refuse to flatten',
        paragraphs: [
          'I love your chubbiness — the real, warm, human softness of you. Not as a line, but as truth: you are beautiful in three dimensions, in rest, in laughter, in ordinary light.',
          'I love your cuteness — the small gestures, the way humour finds you, the brightness you pretend is ordinary when it is not.',
          'I love your kindness — the way you think of others, soften edges, and make the world less sharp just by being in it.',
        ],
      },
      {
        heading: 'Swan, still',
        paragraphs: [
          'On the Swan page I wrote about calm water and loyalty. That is still you — elegant without trying, strong without performance. If I am allowed one metaphor, let it stay the swan: you, gliding, remembered.',
          'Swap the images below for art that feels like you — anime frames, stills, or photos — everything here is meant to be replaced with what makes *you* feel seen.',
        ],
      },
    ],

    /**
     * Gallery images — direct Wikimedia + Unsplash URLs (stable hotlinks; no Pixabay CDN — it often 403s hotlinks).
     * Put your own files in `public/proposal/` and use e.g. `/proposal/my-art.png` anytime.
     */
    images: [
      {
        src: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Peony_Pink.jpg',
        alt: 'Pink peony in bloom — soft petals',
        caption: 'Soft blooms — the kind of gentle beauty I associate with you.',
      },
      {
        src: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1200&q=85&fm=jpg&fit=max',
        alt: 'Anime figures and art books — colourful, cosy shelf',
        caption: 'Anime colours and stories — for the worlds you love, and the heart you bring to them.',
      },
      {
        src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&q=85&fm=jpg&fit=max',
        alt: 'Two hands forming a heart shape',
        caption: 'Heart-hands — simple, clumsy, sincere — like me with words when you are near.',
      },
    ],

    quote:
      'I am not asking you to decide your forever tonight. I am only asking you to believe that someone out here is willing to wait — not to pressure you, but to honour what I already know: you are worth waiting for.',

    closingLine: 'You remain my swan — my everything. Always yours in patience and truth — Roshaan.',

    /** Tiny floating affirmations (shown as chips) */
    whispers: [
      'Your chubby cheeks in my mind’s eye',
      'Kindness first',
      'Cute without trying',
      'Still my swan',
    ],
  },

  /**
   * Global background music — plays site-wide after the visitor presses Play once.
   * Leave src empty until you add a file under public/music/
   */
  music: {
    src: '/music/bairan.mp3',
    title: 'Our song',
    artist: '',
    /** 0–1 */
    volume: 0.45,
    loop: true,
  },

  /** Footer / small print */
  footer: {
    line: 'Made with love for Samreen Ahtasham — Roshaan Haider.',
  },
}

export default siteControl
