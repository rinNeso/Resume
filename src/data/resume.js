/**
 * data/resume.js
 *
 * Everything the site says. Edit this file to update the resume; the
 * components only lay it out. `points` may contain inline <a> links.
 * The phone number is deliberately left off the public site.
 */

export const profile = {
  name: 'Nathan Heiland',
  location: 'San Antonio, TX',
  title: 'Software Developer',
  role: 'Team lead at <strong>Platform One</strong>, the Department of Defense\'s enterprise DevSecOps platform. Seven years building web apps, CI/CD pipelines and simulation tools.',
  credentials: [
    { text: 'Active TS/SCI clearance', key: true },
    { text: 'Staff Sergeant, USAF' },
    { text: 'AFSC 1D7 · Computer Systems Programmer' },
  ],
  email: 'nathan@heiland.email',
  github: 'rinNeso',
}

export const summary = 'I lead and mentor a small development team and act as its security and compliance reviewer for AI-assisted code. I\'ve used AI coding tools daily since 2022, now mainly Claude Code, with a strict human-in-the-loop standard for anything that ships. Outside work I run a self-hosted server and build small apps for myself and my friends.'

export const experience = [
  {
    title: 'Team Lead / Software Developer',
    org: 'U.S. Air Force, Platform One',
    grade: 'SSgt · 1D7',
    when: 'Feb 2024 – Present',
    where: 'San Antonio, TX',
    points: [
      'Promoted from front-end developer to lead of a 4-person team; mentor 3 junior developers and review code for the whole ~10-developer shop.',
      'Co-built <a href="https://p1.dso.mil" target="_blank" rel="noopener">p1.dso.mil</a>, Platform One\'s public website, from scratch in two weeks with one other developer using Vue.js and Vuetify.',
      'Later added the site\'s Roadmap (table and Kanban views) and Service Catalog pages, Vitest unit tests for 14 components and pages, and semantic HTML for accessibility.',
      'Stood up 5 projects on Party Bus by adapting a standard self-hosted GitLab CI/CD pipeline to each project\'s build, test and deployment needs.',
      'Deployed Big Bang, Platform One\'s Kubernetes-based DevSecOps platform, on a 3-node k3d cluster using Flux and Helm (Istio service mesh, Kyverno policy engine), and gave the Big Bang team feedback on its getting-started docs.',
      'Review ~4 AI-generated merge requests a day for security and compliance, combining hand review with AI-assisted analysis; nearly all need a fix before merge.',
      'Built the VitePress theme that moved Platform One\'s ~40-page documentation site onto the design language of <a href="https://p1.dso.mil" target="_blank" rel="noopener">p1.dso.mil</a>, helped set up its CI/CD pipeline and deployment, and create and update pages on <a href="https://p1docs.dso.mil" target="_blank" rel="noopener">p1docs.dso.mil</a>.',
    ],
  },
  {
    title: 'Software Developer',
    org: 'U.S. Air Force, LeMay Center Wargaming Institute',
    grade: '1D7',
    when: 'Mar 2020 – Feb 2024',
    where: 'Montgomery, AL',
    points: [
      'Built and maintained custom simulation tools and deployed 3 commercial ones for wargames of ~40 players, including general officers and other senior military leaders.',
      'Supported dozens of joint wargames with partner nations including Japan, South Korea, Germany, France, the United Kingdom, New Zealand and Australia.',
      'Customized the full database of modern fighters, bombers, utility aircraft, surface-to-air missile systems and warships in a commercial wargame engine with Lua scripting.',
      'Automated bulk updates to that database\'s Excel datasets with Visual Basic, at a scale manual edits couldn\'t handle.',
      'Trusted by the IT department to deploy and administer a wargame on a Red Hat Enterprise Linux server for ~40 players, outside my assigned duties.',
    ],
  },
  {
    title: 'Junior Software Developer',
    org: 'Primerica',
    when: 'May 2017 – Aug 2017',
    where: 'Atlanta, GA',
    points: [
      'Upgraded a customer portal serving Primerica\'s ~5.5 million life insurance clients from Java 6 to Java 8.',
      'Resolved dependency and compatibility issues across 7 interconnected Maven projects using Spring, Tomcat, Oracle and Bouncy Castle.',
      'Maintained JUnit tests on a 3-developer team in a waterfall process.',
    ],
  },
]

/**
 * `repo` is "owner/name" for a public GitHub repo; projects without one
 * show `where` instead (e.g. "Self-hosted"). `private: true` keeps the repo
 * name but shows a "Private repo" label instead of a dead link; delete it
 * once the repo is public.
 */
export const projects = [
  {
    id: 'homelab',
    name: 'Homelab and self-hosted infrastructure',
    kind: 'Infrastructure',
    wide: true,
    lede: 'A TrueNAS SCALE storage and application server on a refurbished Dell Precision T7910, racked with a Ubiquiti router, switch and access point.',
    points: [
      'Hosts 9 containerized services used by about a dozen people: a Jellyfin media server with GPU transcoding, a public Counter-Strike 2 server, a modded Minecraft server, and self-hosted Mattermost and Jitsi.',
      'Publishes services on subdomains of a custom domain through Cloudflare Tunnel, with a LAN-side reverse proxy and wildcard TLS so viewers at home stream directly.',
      'Snapshots every app\'s data nightly to a separate pool.',
    ],
    specs: [
      ['CPU', '2× Xeon E5-2690 v3, 48 threads'],
      ['Memory', '64 GB'],
      ['Storage', '4 × 8 TB ZFS RAIDZ1 (about 21 TiB usable), plus NVMe and SSD pools'],
      ['GPU', 'GTX 1070 for NVENC transcoding'],
      ['Network', 'UniFi gateway, Cloudflare Tunnel, Caddy'],
      ['Runs', 'Docker Compose stacks and TrueNAS apps'],
    ],
    tags: ['TrueNAS SCALE', 'ZFS', 'Docker', 'Cloudflare', 'UniFi', 'Linux'],
    photo: {
      src: '/projects/homelab-rack-800.jpg',
      thumb: '/projects/homelab-rack-400.jpg',
      full: '/projects/homelab-rack-1600.jpg',
      alt: 'The homelab rack, top to bottom: AT&T fiber gateway, UniFi gateway and Express 7 access point, UniFi switch, CyberPower UPS and the Dell Precision T7910 server.',
      // Top to bottom, as shown on the project page.
      rack: [
        'AT&T BGW320 fiber gateway',
        'UniFi gateway and UniFi Express 7 access point',
        'UniFi USW Pro Max switch',
        'CyberPower CP1500PFCRM2U, a 1500 VA rack UPS',
        'Dell Precision T7910, the server itself',
      ],
    },
    where: 'Self-hosted',
  },
  {
    id: 'soloref',
    name: 'SoloRef: referee shot clock',
    kind: 'watchOS',
    lede: 'An Apple Watch app that lets one referee run a basketball game alone: game clock, shot clock and score, with haptics doing the work during live play.',
    points: [
      'Distinct haptic cues at 6 seconds on the shot and game clocks, at shot-clock zero and at 1:30 left, so they read by feel with the wrist down.',
      'Implements FIBA\'s 2026 shot-clock switch-off rules and a half-court 3v3 format: first to 15, next basket wins on a tie.',
      'Runs inside a HealthKit workout session to keep haptics alive, and restores a game after a crash with the clocks still true.',
      'Pure Swift game logic with 55 tests that run on Linux. Shipped through TestFlight and used to officiate at my unit\'s sports day.',
    ],
    tags: ['Swift', 'SwiftUI', 'watchOS', 'HealthKit'],
    repo: 'rinNeso/soloref',
  },
  {
    id: 'discord-bot',
    name: 'Recap-a-Bara: AI Discord bot',
    kind: 'Python',
    lede: 'A Discord bot for a ~100-member server that keeps all chat data on my own hardware.',
    points: [
      'Summarizes conversations with a self-hosted LLM (Qwen 3.8 27B) running on a separate machine on the LAN.',
      'Speaks typed messages in voice channels so members without microphones can take part.',
      'Reposts Instagram links as playable video in the chat.',
    ],
    tags: ['Python', 'Ollama', 'Piper TTS', 'Docker'],
    repo: 'rinNeso/discord-summary',
  },
  {
    id: 'morsel',
    name: 'Morsel: mindful-eating app',
    kind: 'iOS',
    lede: 'A native iPhone app that paces meals with a bite timer so fullness has time to register.',
    points: [
      'Tracks calories, a meal journal and weight trends, built in SwiftUI with a local SQLite store.',
      'Core logic lives in a dependency-free Swift target; with the storage layer, the package\'s 84 tests run on Linux, no Xcode needed.',
      'Integrated Apple HealthKit and distributed builds through TestFlight.',
    ],
    tags: ['Swift', 'SwiftUI', 'HealthKit', 'GRDB'],
    repo: 'rinNeso/morsel',
  },
  {
    id: 'mibrary',
    name: 'Mibrary: volunteer QA testing',
    kind: 'iOS',
    lede: 'Volunteer QA tester for a friend\'s iOS reading-tracker app through TestFlight since before its App Store launch; it now has a few thousand users.',
    points: [
      'Exploratory and edge-case testing of TestFlight builds on iPhone, including Apple\'s new iPhone Duo.',
      'Reported dozens of bugs, all since fixed by the developer, and gave UX/UI feedback.',
      'On the <a href="https://apps.apple.com/us/app/mibrary-book-tracker-tbr/id6758561299" target="_blank" rel="noopener">App Store</a> as Mibrary: Book Tracker &amp; TBR.',
    ],
    tags: ['iOS', 'TestFlight', 'QA'],
    where: 'Volunteer QA',
  },
  {
    id: 'worlds-cal',
    name: 'worlds-cal',
    kind: 'Python',
    lede: 'A subscribable calendar of the League of Legends World Championship.',
    points: [
      'Pulls the schedule from the lolesports API and publishes an iCalendar feed to GitHub Pages on a GitHub Actions schedule.',
      'Undecided matches update in place as teams qualify, and finished matches show the score.',
      'Follows the newest tournament the API lists, so next year needs no code changes.',
    ],
    tags: ['Python', 'GitHub Actions', 'iCalendar'],
    repo: 'rinNeso/worlds-cal',
  },
  {
    id: 'hyperbox-hw',
    name: 'hyperbox-hw',
    kind: 'Linux',
    lede: 'A restore point for my Linux workstation: an AMD Strix Halo desktop with an external RX 9070 XT over OCuLink.',
    points: [
      'Captures the kernel parameters, udev rules and services that took real debugging to find, with an install script and a health check.',
      'Includes a package-manager hook that warns before updating packages that have broken this hardware before, plus the write-up behind each fix.',
    ],
    tags: ['Shell', 'systemd', 'udev', 'Arch Linux'],
    repo: 'rinNeso/hyperbox-hw',
  },
  {
    id: 'disc-archiving',
    name: 'Disc archiving automation',
    kind: 'Automation',
    lede: 'Insert a disc and walk away: it is copied, ejected and filed into the media library.',
    points: [
      'Detects a new disc within about 10 seconds, copies it, then ejects the tray when done. It has archived hundreds of discs.',
      'Files a rip automatically only when its title and runtime both match the movie database; anything uncertain goes to a review queue.',
    ],
    tags: ['Python', 'Bash', 'MakeMKV', 'Docker'],
    repo: 'rinNeso/disc-ripper',
    private: true,
  },
]

export const skills = [
  ['Languages', 'JavaScript, Java, Swift, Python, Lua, Visual Basic (VBA), SQL, HTML/CSS, Bash'],
  ['Frameworks', 'Vue.js, Vuetify, VitePress, Spring, SwiftUI, Apple HealthKit'],
  ['DevOps', 'Self-hosted GitLab CI/CD, Platform One Party Bus and Big Bang, Kubernetes (k3d), Helm, Flux, Docker, GitHub Actions, Maven, Tomcat, TestFlight'],
  ['Systems', 'Red Hat Enterprise Linux, TrueNAS SCALE, ZFS, Cloudflare Tunnel, Ubiquiti networking'],
  ['AI tools', 'Claude Code, Ask Sage, OpenAI Codex, Gemini, self-hosted LLMs (Qwen)'],
  ['Practices', 'Scrum, secure code review, technical mentorship, Neovim (<a href="https://github.com/rinNeso/nvim" target="_blank" rel="noopener">my config</a>)'],
]

export const education = [
  { school: 'Georgia Southern University', detail: 'Coursework in Computer Science', when: '2015–2016, 2018–2019' },
  { school: 'Gwinnett Technical College', detail: 'Coursework in Computer Programming', when: '2016–2017' },
]
