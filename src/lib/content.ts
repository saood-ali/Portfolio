export const profiles = {
  email: 'saoodali.tech@gmail.com',
  github: 'https://github.com/saood-ali',
  linkedin: 'https://linkedin.com/in/saood-ali',
  codeforces: 'https://codeforces.com/profile/saoodali',
  codechef: 'https://www.codechef.com/users/saoodcoder',
  leetcode: 'https://leetcode.com/u/saoodAli/',
  codolio: 'https://codolio.com/profile/saood-ali',
};

export const resume = {
  view: 'https://drive.google.com/file/d/14T10wOzcJgF4d03XmWl3MX2fvYCp3hHX/view?usp=sharing',
  download: '/static/Saood_Ali_Resume.pdf',
};

export const education = {
  institution: 'Indian Institute of Information Technology, Lucknow',
  degree: 'Bachelor of Technology (B.Tech) in Information Technology',
  cgpa: '9.37 / 10',
  semesterGpa: '10 / 10',
  coursework: [
    'Data Structures and Algorithms',
    'Object-Oriented Programming',
    'Operating Systems',
    'Database Management Systems',
    'Computer Networks',
  ],
};

export const skills = [
  { title: 'Languages', items: [['C++', 'cplusplus'], ['TypeScript', 'typescript'], ['JavaScript', 'javascript'], ['Python', 'python'], ['SQL', ':database']] },
  { title: 'Backend & Messaging', items: [['Node.js', 'node'], ['Express.js', 'express'], ['FastAPI', 'fastapi'], ['REST APIs', ':route'], ['WebSockets', ':connection'], ['Apache Kafka', 'kafka']] },
  { title: 'Frontend', items: [['React', 'react'], ['Next.js', 'next'], ['HTML', 'html'], ['CSS', 'css'], ['Tailwind CSS', 'tailwind']] },
  { title: 'Databases', items: [['PostgreSQL', 'postgresql'], ['MongoDB', 'mongodb'], ['Redis', 'redis']] },
  { title: 'Cloud & DevOps', items: [['Docker', 'docker'], ['Kubernetes', 'kubernetes'], ['Cloudflare Workers', 'cloudflare'], ['Git', 'git'], ['GitHub Actions', 'githubactions']] },
  { title: 'Testing', items: [['Vitest', 'vitest'], ['Playwright', 'playwright']] },
];

export const projects = [
  {
    slug: 'threadline',
    name: 'Threadline',
    category: 'Real-time collaboration platform',
    role: 'Independent project',
    summary: 'A team workspace for video calls, chat, and whiteboarding, with WebSocket room sync and a timeline people can return to after a meeting.',
    coverAlt: 'Threadline landing page concept with a shared whiteboard and room timeline',
    github: 'https://github.com/saood-ali/Threadline-RealTime-Collab',
    live: 'https://threadline-real-time-collab.vercel.app/',
    liveLabel: 'Live demo',
    stack: ['TypeScript', 'Node.js', 'WebSockets', 'Cloudflare Workers'],
    technologies: [
      'TypeScript', 'Next.js', 'Node.js', 'Express.js', 'REST APIs', 'Cloudflare Workers', 'Durable Objects',
      'WebSockets', 'WebRTC', 'SQLite', 'MongoDB', 'Docker Compose', 'Kubernetes', 'GitHub Actions', 'Vitest', 'Playwright',
    ],
    problem: 'Calls, chats, and diagrams often end up in different tools. I built Threadline so a team can meet, sketch, and share files in the same room. When someone reconnects or returns later, they can pick up from the shared room state and saved timeline.',
    sections: [
      {
        title: 'Real-time room state and WebRTC',
        body: 'I split the TypeScript app into a Next.js frontend, a Node.js and Express REST API, and a Cloudflare Workers service with one Durable Object per room. WebSockets carry chat, presence, whiteboard updates, and WebRTC signaling. Audio and video use a peer-to-peer mesh suited to small meetings.',
      },
      {
        title: 'Authorization at both service boundaries',
        body: 'The API uses attribute-based access control (ABAC) to check workspace and room permissions. For live access it issues a short-lived signed room ticket. The room service verifies that ticket independently before opening the WebSocket connection.',
      },
      {
        title: 'Durable event delivery and reconnects',
        body: 'I separated transient signals from events that belong in the timeline. SQLite backs a pending-event queue that survives room hibernation. Failed deliveries retry with exponential backoff. Stable event IDs make MongoDB upserts idempotent, so repeat deliveries resolve to the same timeline entry. Reconnecting clients receive recent room state.',
      },
    ],
    testing: 'I set up continuous integration (CI) in GitHub Actions for Vitest REST API and Durable Object tests, Playwright browser checks, a Docker Compose smoke test, and Kubernetes manifest validation.',
  },
  {
    slug: 'aegis',
    name: 'AEGIS',
    category: 'Browser automation & on-device privacy',
    role: 'Smart India Hackathon 2026',
    summary: 'A Chrome extension for AI-assisted browser tasks that redacts detected sensitive information from page text and screenshots before a model request.',
    coverAlt: 'AEGIS landing page concept with an account form and a browser redaction panel',
    github: 'https://github.com/mohdTahaRafi/AEGIS',
    live: 'https://chromewebstore.google.com/detail/peaaepmjmbachmnllcenbciijmlgcnlk?utm_source=item-share-cb',
    liveLabel: 'Chrome Web Store',
    stack: ['TypeScript', 'Chrome Manifest V3', 'ONNX Runtime Web'],
    technologies: [
      'TypeScript', 'Preact', 'WXT', 'Chrome Extension Manifest V3', 'Web Workers', 'ONNX Runtime Web',
      'Optical Character Recognition (OCR)', 'PyTorch', 'OpenCLIP', 'Playwright', 'Python',
    ],
    problem: 'A browser agent needs enough context to navigate a page, and that context can include personal details in forms and screenshots. For Smart India Hackathon, I built the Chrome extension and its on-device redaction pipeline so the user can delegate a task while limiting what page data reaches their model provider.',
    sections: [
      {
        title: 'On-device text and image detection',
        body: 'I combined Document Object Model (DOM) and accessibility signals with optical character recognition (OCR) and visual classification. A Web Worker runs ONNX models in the browser. I added a PyTorch and OpenCLIP export pipeline to package the CLIP image encoder for browser inference.',
      },
      {
        title: 'Typed placeholders and request validation',
        body: 'The extension replaces detected values with typed references, such as an email placeholder, and keeps the originals in an in-memory vault scoped to the browser session. It masks detected regions in the screenshot and checks the assembled request before sending it to the user’s configured model provider.',
      },
      {
        title: 'Controlled browser actions',
        body: 'The model returns structured actions. The extension validates them against the live page, prompts for high-risk actions, and resolves an approved reference locally when the action needs the original value.',
      },
    ],
    testing: 'I added Playwright coverage for the redaction workflow, including a regression that checks whether the sanitized preview stays visible when Chromium goes offline. A September 2026 pre-release audit recorded 0 findings in 36 held-out JSON payloads and 1 in 156 development payloads. The audit measured payload text on that build.',
  },
  {
    slug: 'virtualcourses',
    name: 'VirtualCourses',
    category: 'Course marketplace & lecture tutor',
    role: 'Independent project',
    summary: 'A React and Express course marketplace with educator publishing, Razorpay checkout, live discussions, and a tutor that answers from lecture transcripts.',
    coverAlt: 'VirtualCourses landing page concept with a data structures lesson and a lecture tutor answer',
    github: 'https://github.com/saood-ali/VirtualCourses',
    live: 'https://virtualcourses.vercel.app',
    liveLabel: 'Live demo',
    stack: ['React', 'Express.js', 'MongoDB Atlas', 'Gemini API'],
    technologies: [
      'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB Atlas Vector Search', 'Mongoose', 'Redis', 'Socket.IO',
      'Google Gemini API', 'Razorpay', 'Cloudinary',
    ],
    problem: 'I built VirtualCourses to give educators one place to publish courses and give students a way to ask questions while watching. Educators upload videos and manage lessons. Students can browse courses, enroll, and open the tutor or course discussion from the learning interface.',
    sections: [
      {
        title: 'Video ingestion and hybrid search',
        body: 'A background pipeline transcribes uploaded lectures, splits the transcript into chunks, and batches embeddings for MongoDB Atlas Vector Search. The retrieval-augmented generation (RAG) pipeline combines vector and keyword rankings with reciprocal rank fusion (RRF). Gemini reranks up to 12 candidates and answers using up to four excerpts. The API returns the source chunk positions with the answer.',
      },
      {
        title: 'Course publishing, checkout, and enrollment',
        body: 'I built educator tools for managing lectures, with signed uploads to Cloudinary and visible transcription and indexing progress. The Express API reads course prices from MongoDB when creating Razorpay orders. It checks paid status with Razorpay before writing enrollment records.',
      },
      {
        title: 'Redis caching and persistent course chat',
        body: 'I added Redis cache-aside reads for the catalog and invalidated affected keys when content changed. MongoDB handles reads when Redis is unavailable. Socket.IO rooms share the same course access check as the REST history route, and messages are stored in MongoDB before broadcast.',
      },
    ],
    testing: 'I built an integration harness around a disposable MongoDB instance, the Express history route, and the Socket.IO server. A local smoke test verified course access checks, live message delivery, persistence, and history retrieval.',
  },
];
