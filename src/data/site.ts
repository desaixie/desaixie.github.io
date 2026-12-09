/**
 * ============================================================================
 *  EDIT YOUR WEBSITE CONTENT HERE
 * ============================================================================
 *  Everything displayed on https://desaixie.github.io/ comes from this file.
 *  Links inside text paragraphs use standard Markdown syntax: [label](https://...)
 *  and **bold** for emphasis.
 * ============================================================================
 */

export interface SocialLink {
  label: string;
  href: string;
  icon: 'email' | 'scholar' | 'github' | 'x' | 'linkedin' | 'resume' | 'instagram';
  copyValue?: string; // If set, clicking copies to clipboard (e.g., email)
}

export interface Publication {
  id: string;
  title: string;
  authors: string[]; // "Desai Xie" is automatically highlighted
  venue: string;
  year: number;
  tldr: string;
  /** Path under /public (e.g. "/videos/pixvid.mp4") */
  video?: string;
  /** Poster image for video, or static image if no video */
  image: string;
  links: {
    project?: string;
    paper?: string;
    code?: string;
    blog?: string;
  };
  bibtex: string;
}

export interface GalleryPhoto {
  /** Path under /public/photos/ or /public/images/ */
  src: string;
  /** Optional video clip under /public/photos/ (uses `src` as poster thumbnail) */
  video?: string;
  alt: string;
  caption: string;
  subject: 'Purrari' | 'Purvette' | 'Both';
}

export const siteMeta = {
  title: 'Desai Xie - Homepage',
  description:
    'Desai Xie — Research Scientist at Roblox working on pre-training and real-time video generation / video world models.',
  url: 'https://desaixie.github.io',
  ogImage: 'https://desaixie.github.io/og-card.png',
  twitterHandle: '@desaixie1999',
};

/**
 * Single current highlight callout at the top of the page.
 * Set `enabled: false` after NeurIPS (or swap the message for your next update).
 */
export const currentCallout = {
  enabled: true,
  badge: 'NeurIPS 2026 · Atlanta',
  text: 'Heading to NeurIPS 2026 — happy to chat about video world models, robotics, or LLMs.',
  ctaLabel: 'Say hi',
  ctaHref: 'mailto:dexxie@cs.stonybrook.edu?subject=Coffee%20at%20NeurIPS%202026',
};

export const profile = {
  name: 'Desai Xie',
  nativeName: '谢德赛',
  role: 'Research Scientist at Roblox · pre-training, real-time video generation',
  location: 'Palo Alto, CA',
  avatar: '/images/desai_avatar.jpg',
  avatarAlt: 'Desai Xie at his PhD defense',
  email: 'dexxie@cs.stonybrook.edu', 
  links: [
    {
      label: 'Email',
      href: 'mailto:dexxie@cs.stonybrook.edu',
      icon: 'email',
      copyValue: 'dexxie@cs.stonybrook.edu',
    },
    {
      label: 'Scholar',
      href: 'https://scholar.google.com/citations?user=X4rEjA4AAAAJ&hl=en',
      icon: 'scholar',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/desaixie',
      icon: 'github',
    },
    {
      label: 'X',
      href: 'https://x.com/desaixie1999',
      icon: 'x',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/desai-xie',
      icon: 'linkedin',
    },
    {
      label: 'Resume',
      href: 'https://drive.google.com/file/d/1uaIt7jJHkHTtPxIinKKO5zf7s_ogKyRE/view?usp=sharing',
      icon: 'resume',
    },
  ] as SocialLink[],
};

/**
 * Main About narrative — edit these paragraphs directly!
 * Supports [link text](https://url) and **bold text**.
 */
export const about = {
  greeting: 'Hello, I’m Desai.',
  researchParagraphs: [
    'I am a Research Scientist at Roblox, working on pre-training and real-time video generation for Video World Models ([Roblox Reality](https://about.roblox.com/newsroom/2026/04/roblox-reality-hybrid-architecture-democratizing-photorealistic-multiplayer-gaming)).',
    'I completed my PhD in Computer Science at [Stony Brook University](https://www.stonybrook.edu/), advised by [Prof. Arie Kaufman](https://www3.cs.stonybrook.edu/~ari/). During my PhD, I interned at [Adobe Research](https://research.adobe.com/) and [ByteDance Seed](https://team.doubao.com/en/), working on autoregressive video diffusion as well as pre-training and RL for 3D foundation models, where I was fortunate to be mentored by [Hao Tan](https://www.cs.unc.edu/~airsplay/), [Xin Sun](https://www.sunxin.name/), and [Yang Zhou](https://yzhou359.github.io/). Before that, I spent three years at [Lehigh University](https://www2.lehigh.edu/) for my Bachelor’s, working on protein volume classification with [Prof. Brian Chen](https://www.cse.lehigh.edu/~chen/).',
  ],
  outsideResearchTitle: 'Outside research',
  outsideResearchParagraphs: [
    'A fun fact about my name: **De (德)** and **Sai (赛)** come from *Mr. Democracy* and *Mr. Science* in Chinese ([Wikipedia](https://en.wikipedia.org/wiki/New_Culture_Movement#Chen_Duxiu)).',
    'Away from GPUs, I spend time training my blue tabby Thai cat **Purrari** with treat-based RL — she responds to English, Mandarin, and uses talking buttons — and going on walks and hikes with her ([her Instagram](https://www.instagram.com/purrari_0310/)). I also recently picked up a **C6 Grand Sport Corvette** (named {{Purvette}}, naturally), and still queue up for {{Dota 2}} when I get the chance.',
  ],
  /** Click-to-expand notes triggered by {{Key}} in the paragraphs above */
  outsideDetails: {
    Purvette: {
      title: 'Purvette · C6 Grand Sport',
      text: 'A beauty on the outside — Carlisle Blue (a rare, one-year-only C6 color), front-mid engine proportions, smooth widebody curves, and classic round taillights — and a beast underneath: 6-speed manual, 6.2L LS3 V8, X-pipe, and Borla exhaust.',
    },
    'Dota 2': {
      title: 'Dota 2',
      text: 'Started playing DotA at age 9. Currently :immortal: Immortal rank, mostly playing mid lane.',
    },
  } as Record<string, { title: string; text: string }>,
};

/**
 * Publications — displayed in order (most recent first).
 * Swap any `video` path with your own compressed MP4 clip under `public/videos/`.
 */
export const publications: Publication[] = [
  {
    id: 'pixvid',
    title: 'Back to Pixels: Lifting Latent Video Diffusion into Pixel Space',
    authors: [
      'Yanke Song',
      'Shuo Chen',
      'Chris Rockwell',
      'Guande He',
      'Nan Liu',
      'Desai Xie',
      'Tianpei Gu',
      'Yong-Hyun Park',
      'Aryan V S',
      'Dennis Yuren Menn',
      'Ming-Hsuan Yang',
      'Xun Huang',
    ],
    venue: 'arXiv 2026',
    year: 2026,
    tldr: 'The future of V2V and interactive video generation should happen in the pixel space! Build a VAE-free pixel video model from a pre-trained latent video model, without losing any quality.',
    video: '/videos/pixvid.mp4',
    image: '/videos/pixvid.jpg',
    links: {
      project: 'https://chenshuo20.github.io/PixVid/',
      paper: 'https://arxiv.org/abs/2611.17336',
    },
    bibtex: `@article{song2026back,
  title={Back to Pixels: Lifting Latent Video Diffusion into Pixel Space},
  author={Song, Yanke and Chen, Shuo and Rockwell, Chris and He, Guande and Liu, Nan and Xie, Desai and Gu, Tianpei and Park, Yong-Hyun and {V S}, Aryan and Menn, Dennis Yuren and Yang, Ming-Hsuan and Huang, Xun},
  journal={arXiv preprint arXiv:2611.17336},
  year={2026}
}`,
  },
  {
    id: 'mpeg-diffusion',
    title: 'MPEG-Diffusion: Mixed-Resolution Video Generation',
    authors: [
      'Dennis Menn',
      'Tianpei Gu',
      'Guande He',
      'Aryan V S',
      'Yanke Song',
      'Nan Liu',
      'Desai Xie',
      'Xun Huang',
      'Chenfeng Xu',
      'Diana Marculescu',
    ],
    venue: 'arXiv 2026',
    year: 2026,
    tldr: 'Generates salient regions at high resolution and the background at lower resolution without a preset mask — delivering up to 4.8x faster video generation at near full-resolution quality.',
    video: '/videos/mpeg.mp4',
    image: '/videos/mpeg.jpg',
    links: {
      project: 'https://dennismenn.github.io/mpeg-diffusion/',
      paper: 'https://arxiv.org/abs/2611.12069',
    },
    bibtex: `@article{menn2026mpeg,
  title={MPEG-Diffusion: Mixed-Resolution Video Generation},
  author={Menn, Dennis and Gu, Tianpei and He, Guande and {V S}, Aryan and Song, Yanke and Liu, Nan and Xie, Desai and Huang, Xun and Xu, Chenfeng and Marculescu, Diana},
  journal={arXiv preprint arXiv:2611.12069},
  year={2026}
}`,
  },
  {
    id: 'pa-vdm',
    title: 'Progressive Autoregressive Video Diffusion Models',
    authors: [
      'Desai Xie',
      'Zhan Xu',
      'Yicong Hong',
      'Hao Tan',
      'Difan Liu',
      'Feng Liu',
      'Arie Kaufman',
      'Yang Zhou',
    ],
    venue: 'CVPRW 2025',
    year: 2025,
    tldr: 'Among the first works of autoregressive video diffusion. A bidirectional video model autoregressively roll out 60-second videos with no drift.',
    video: '/videos/pavdm.mp4',
    image: '/videos/pavdm.jpg',
    links: {
      project: 'https://desaixie.github.io/pa-vdm/',
      paper: 'https://arxiv.org/abs/2410.08151',
      code: 'https://github.com/desaixie/pa_vdm',
    },
    bibtex: `@article{xie2024progressive,
  title={Progressive Autoregressive Video Diffusion Models},
  author={Xie, Desai and Xu, Zhan and Hong, Yicong and Tan, Hao and Liu, Difan and Liu, Feng and Kaufman, Arie and Zhou, Yang},
  journal={arXiv preprint arXiv:2410.08151},
  year={2024}
}`,
  },
  {
    id: 'lrm-zero',
    title: 'LRM-Zero: Training Large Reconstruction Models with Synthesized Data',
    authors: [
      'Desai Xie',
      'Sai Bi',
      'Zhixin Shu',
      'Kai Zhang',
      'Zexiang Xu',
      'Yi Zhou',
      'Sören Pirk',
      'Arie Kaufman',
      'Xin Sun',
      'Hao Tan',
    ],
    venue: 'NeurIPS 2024',
    year: 2024,
    tldr: 'Pre-trains a Large Reconstruction Model entirely on procedurally synthesized 3D scenes (Zeroverse), matching real-data models on sparse-view 3D reconstruction.',
    video: '/videos/lrmzero.mp4',
    image: '/videos/lrmzero.jpg',
    links: {
      project: 'https://desaixie.github.io/lrm-zero/',
      paper: 'https://arxiv.org/abs/2406.09371',
      code: 'https://github.com/desaixie/zeroverse',
    },
    bibtex: `@inproceedings{xie2024lrmzero,
  title={LRM-Zero: Training Large Reconstruction Models with Synthesized Data},
  author={Xie, Desai and Bi, Sai and Shu, Zhixin and Zhang, Kai and Xu, Zexiang and Zhou, Yi and Pirk, S{\\"o}ren and Kaufman, Arie and Sun, Xin and Tan, Hao},
  booktitle={Advances in Neural Information Processing Systems (NeurIPS)},
  year={2024}
}`,
  },
  {
    id: 'carve3d',
    title: 'Carve3D: Improving Multi-view Reconstruction Consistency for Diffusion Models with RL Finetuning',
    authors: [
      'Desai Xie',
      'Jiahao Li',
      'Hao Tan',
      'Xin Sun',
      'Zhixin Shu',
      'Yi Zhou',
      'Sai Bi',
      'Sören Pirk',
      'Arie E. Kaufman',
    ],
    venue: 'CVPR 2024',
    year: 2024,
    tldr: 'Finetunes multi-view diffusion models with RL using a 3D reconstruction consistency reward, sharpening multi-view geometry without extra 3D supervision.',
    video: '/videos/carve3d.mp4',
    image: '/videos/carve3d.jpg',
    links: {
      project: 'https://desaixie.github.io/carve-3d/',
      paper: 'https://arxiv.org/abs/2312.13980',
      code: 'https://github.com/desaixie/carve3d',
    },
    bibtex: `@inproceedings{xie2024carve3d,
  title={Carve3D: Improving Multi-view Reconstruction Consistency for Diffusion Models with RL Finetuning},
  author={Xie, Desai and Li, Jiahao and Tan, Hao and Sun, Xin and Shu, Zhixin and Zhou, Yi and Bi, Sai and Pirk, S{\\"o}ren and Kaufman, Arie E.},
  booktitle={Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  year={2024}
}`,
  },
  {
    id: 'gait',
    title: 'GAIT: Generating Aesthetic Indoor Tours with Deep Reinforcement Learning',
    authors: [
      'Desai Xie',
      'Ping Hu',
      'Xin Sun',
      'Sören Pirk',
      'Jianming Zhang',
      'Radomír Měch',
      'Arie E. Kaufman',
    ],
    venue: 'ICCV 2023',
    year: 2023,
    tldr: 'Uses deep reinforcement learning to navigate a virtual camera through 3D indoor scenes and compose aesthetic, smooth room tours automatically.',
    video: '/videos/gait.mp4',
    image: '/videos/gait.jpg',
    links: {
      project: 'https://desaixie.github.io/gait-rl/',
      paper:
        'https://openaccess.thecvf.com/content/ICCV2023/papers/Xie_GAIT_Generating_Aesthetic_Indoor_Tours_with_Deep_Reinforcement_Learning_ICCV_2023_paper.pdf',
      code: 'https://github.com/desaixie/gait',
    },
    bibtex: `@inproceedings{xie2023gait,
  title={GAIT: Generating Aesthetic Indoor Tours with Deep Reinforcement Learning},
  author={Xie, Desai and Hu, Ping and Sun, Xin and Pirk, S{\\"o}ren and Zhang, Jianming and M{\\v{e}}ch, Radom{\\'i}r and Kaufman, Arie E.},
  booktitle={Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV)},
  year={2023}
}`,
  },
];

/**
 * Purrari & Purvette photo & video gallery at the bottom of the page.
 * The first 9 items appear by default; visitors can click "Show all" or filter by subject.
 */
export const gallery = {
  title: 'Purrari & Purvette',
  subtitle: 'A few favorite snapshots outside the lab.',
  initialVisible: 9,
  photos: [
    // --- Top 9 curated highlights ---
    {
      src: '/photos/both-cockpit.jpg',
      alt: 'Purrari sitting on the center console inside Purvette next to the 6-speed shifter',
      caption: 'Purrari co-piloting Purvette',
      subject: 'Both',
    },
    {
      src: '/photos/purvette-profile-1.jpg',
      alt: 'Carlisle Blue C6 Grand Sport Corvette three-quarter rear view',
      caption: 'widebody & wide tires',
      subject: 'Purvette',
    },
    {
      src: '/photos/purrari-buttons.jpg',
      alt: 'Purrari standing by her talking buttons',
      caption: 'First talking button press',
      subject: 'Purrari',
    },
    {
      src: '/photos/purvette-taillights.jpg',
      alt: 'Classic round taillights and quad exhaust on Purvette in the rain',
      caption: 'Round taillights & Borla quad tips',
      subject: 'Purvette',
    },
    {
      src: '/photos/purrari-pc-build.jpg',
      alt: 'Purrari supervising a desktop PC build on the desk',
      caption: 'Supervising ITX PC build',
      subject: 'Purrari',
    },
    {
      src: '/photos/purvette-ls3.jpg',
      alt: '6.2L LS3 V8 engine bay under the open hood of Purvette',
      caption: '6.2L LS3 V8',
      subject: 'Purvette',
    },
    {
      src: '/photos/purrari-window.jpg',
      alt: 'Purrari sitting upright by a sunny window',
      caption: 'Window watch',
      subject: 'Purrari',
    },
    {
      src: '/photos/purvette-emblem.jpg',
      alt: 'Raindrops on the C6 Corvette crossed flags emblem and hood vent',
      caption: 'Raindrops & crossed flags',
      subject: 'Purvette',
    },
    {
      src: '/photos/purrari-bathrobe.jpg',
      video: '/photos/purrari-bathrobe.mp4',
      alt: 'Purrari walking around in a blue towel robe',
      caption: 'Kitten days',
      subject: 'Purrari',
    },

    // --- More snapshots (revealed via "Show all" or filter) ---
    {
      src: '/photos/purrari-hike.jpg',
      alt: 'Sunset mountain hike with Purrari scrambling down rocks on her harness',
      caption: 'Sunset mountain hike',
      subject: 'Purrari',
    },
    {
      src: '/photos/purrari-purrito.jpg',
      alt: 'Purrari wrapped snugly in a white towel like a purrito',
      caption: 'Post-shower purrito',
      subject: 'Purrari',
    },
    {
      src: '/photos/purrari-halloween.jpg',
      video: '/photos/purrari-halloween.mp4',
      alt: 'Purrari walking outdoors in tiny black bat wings for Halloween',
      caption: 'Halloween bat wings',
      subject: 'Purrari',
    },
    {
      src: '/photos/purrari-tree.jpg',
      alt: 'Hanging out up in a tree with Purrari',
      caption: 'Tree climbing crew',
      subject: 'Purrari',
    },
    {
      src: '/photos/purvette-hood-open.jpg',
      alt: 'Desai standing beside Purvette with hood and rear hatch open',
      caption: 'Delivery day inspection',
      subject: 'Purvette',
    },
    {
      src: '/photos/purrari-garden.jpg',
      alt: 'Purrari exploring a garden on her purple harness',
      caption: 'Hopping tiger in garden',
      subject: 'Purrari',
    },
    {
      src: '/photos/purvette-delivery.jpg',
      alt: 'Purvette right after rolling off the enclosed delivery trailer',
      caption: 'Fresh off the trailer',
      subject: 'Purvette',
    },
    {
      src: '/photos/purrari-kitten.jpg',
      alt: 'Kitten Purrari pouncing at a feather wand toy on the sofa',
      caption: 'Big blue eyes',
      subject: 'Purrari',
    },
    {
      src: '/photos/purvette-sunlight.jpg',
      alt: 'Purvette parked in golden afternoon light',
      caption: 'Afternoon cruise',
      subject: 'Purvette',
    },
    {
      src: '/images/desai_purrari.jpg',
      alt: 'Desai holding Purrari mid-yawn',
      caption: 'mid-yawn',
      subject: 'Purrari',
    },
    {
      src: '/photos/purrari-couch.jpg',
      alt: 'Purrari relaxing on the couch',
      caption: 'Couch loaf',
      subject: 'Purrari',
    },
    {
      src: '/photos/purrari-floor.jpg',
      alt: 'Purrari stretched out on the floor next to the desk chair',
      caption: 'Office supervisor on break',
      subject: 'Purrari',
    },
    {
      src: '/photos/purrari-silhouette.jpg',
      alt: 'Purrari silhouette against a bright window',
      caption: 'Toe beans',
      subject: 'Purrari',
    },
  ] as GalleryPhoto[],
};

/**
 * Speech bubble lines for the animated pixelated Purrari & Purvette in the bottom corner.
 * Click them on the page to cycle through lines!
 */
export const cornerCompanion = {
  purrariLines: [
    'meow. (pressed the "treat" button)',
    'RL reward = churu.',
    'trained in English & Mandarin.',
    'purr... wake me when loss converges.',
    'check out @purrari_0310!',
  ],
  purvetteLines: [
    'Carlisle Blue · LS3 V8 cold start...',
    '6-speed manual + X-pipe + Borla.',
    'C6 Grand Sport checking in.',
    'ready for a weekend canyon run.',
  ],
};
