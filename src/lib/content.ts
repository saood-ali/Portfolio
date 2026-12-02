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
  degree: 'B.Tech in Information Technology',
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
    category: 'Real-time collaboration',
    summary: 'Shared rooms for chat, calls, and whiteboarding, with a timeline that keeps up with the team.',
    coverAlt: 'Threadline landing page concept with a layered video call, whiteboard, and room timeline',
    screenshotDescription: 'Threadline room with a shared whiteboard and room navigation',
    github: 'https://github.com/saood-ali/Threadline-RealTime-Collab',
    live: 'https://threadline-real-time-collab.vercel.app/',
    liveLabel: 'Live demo',
    stack: ['TypeScript', 'Next.js', 'Cloudflare Workers', 'WebRTC'],
    stackDetails: [
      ['Cloudflare Workers & Durable Objects', 'One Durable Object per room coordinates WebSocket presence and relays WebRTC signaling.'],
      ['SQLite & MongoDB', 'SQLite persists retries at the edge. MongoDB upserts use stable IDs to keep the room timeline free of duplicates.'],
      ['Next.js, TypeScript & Express.js', 'The Next.js app serves the UI. The Node.js API enforces access policies and issues signed room tickets.'],
      ['WebRTC', 'Peer-to-peer video keeps media off the signaling service.'],
    ],
    testing: 'GitHub Actions runs Vitest integration tests for REST and WebSocket paths, smoke-tests Docker Compose, and validates the Kubernetes manifests.',
    problem: 'Teams often have one tab for calls, another for notes, and a third for figuring out where everyone went. Threadline brings the conversation, whiteboard, and shared files into a single room with a durable activity timeline.',
    sections: [
      { title: 'One Durable Object per room', body: 'Next.js serves the interface, Express owns the REST API, and a Cloudflare Durable Object coordinates each room. It uses WebSockets for presence and messages, and relays the signaling needed to establish WebRTC calls.' },
      { title: 'Room access across services', body: 'The API checks room access with attribute-based access control. Before accepting a WebSocket connection, the room service independently verifies a short-lived signed ticket scoped to that room.' },
      { title: 'Retry without duplicate events', body: 'Room events queue in SQLite and retry with exponential backoff. MongoDB upserts use stable event IDs, so delivering the same event twice produces one timeline entry.' },
    ],
  },
  {
    slug: 'aegis',
    name: 'AEGIS',
    category: 'Privacy-first browser automation',
    summary: 'A Chrome extension that redacts sensitive page data locally before sending context to an AI model.',
    coverAlt: 'AEGIS landing page concept with a blue shield and an overlapping browser redaction panel',
    screenshotDescription: 'AEGIS extension showing the redacted page context sent to the model',
    github: 'https://github.com/mohdTahaRafi/AEGIS',
    live: 'https://chromewebstore.google.com/detail/peaaepmjmbachmnllcenbciijmlgcnlk?utm_source=item-share-cb',
    liveLabel: 'Chrome Web Store',
    stack: ['TypeScript', 'Preact', 'ONNX Runtime'],
    stackDetails: [
      ['TypeScript, Preact & WXT', 'TypeScript defines shared extension types. Preact and WXT build the Manifest V3 extension UI and browser entry points.'],
      ['ONNX Runtime Web', 'Runs local OCR and visual detection in a worker before the extension sends redacted page context.'],
      ['Playwright & Python', 'Playwright exercises extension behavior in Chromium, and a separate Python harness checks outgoing payloads.'],
    ],
    testing: 'Playwright covers redaction in a real browser. The evaluation harness checks outgoing payloads independently of the extension’s detector.',
    problem: 'A browser agent needs enough page context to help with a task. That context can include private information from forms, screenshots, and scanned documents. I co-developed AEGIS for Smart India Hackathon 2026 to redact sensitive values before model requests leave the browser.',
    sections: [
      { title: 'Read the page locally', body: 'The extension combines DOM and accessibility signals with on-device OCR and visual detection. The two views help it cover both ordinary form fields and text baked into an image.' },
      { title: 'Keep the context, hide the value', body: 'Detected values become typed placeholders such as PASSWORD or EMAIL. A local in-memory vault can resolve those placeholders inside the browser for approved actions.' },
      { title: 'Check the outgoing request', body: 'An independent guard checks the final payload for sensitive values and can block the request. High-risk actions require confirmation, and a Playwright evaluation exercises the redaction flow in a real browser.' },
    ],
  },
  {
    slug: 'virtualcourses',
    name: 'VirtualCourses',
    category: 'Course marketplace & lecture search',
    summary: 'A course marketplace with verified checkout and lecture answers that link to the right timestamp.',
    coverAlt: 'VirtualCourses landing page concept with a lecture on a laptop and a timestamped search result',
    screenshotDescription: 'VirtualCourses homepage with course browsing and AI search',
    github: 'https://github.com/saood-ali/VirtualCourses',
    live: 'https://virtualcourses.vercel.app',
    liveLabel: 'Live demo',
    stack: ['React', 'Express.js', 'MongoDB', 'Gemini API'],
    stackDetails: [
      ['MongoDB Atlas & Gemini', 'Atlas runs vector and keyword searches. Gemini reranks lecture excerpts and answers using the selected passages.'],
      ['Node.js, Express.js & Razorpay', 'The backend reads the stored price, creates an order, and verifies payment before enrollment.'],
      ['Redis & Socket.IO', 'Redis caches catalog reads. Socket.IO delivers persisted course discussion messages in real time.'],
      ['React & Cloudinary', 'React handles browsing and lecture playback. Signed uploads send media directly to Cloudinary.'],
    ],
    testing: 'The Socket.IO integration suite uses a real MongoDB instance to check that course discussion history persists.',
    problem: 'Finding one explanation in a long lecture can eat up a study session. VirtualCourses lets students ask a question and jump to the section of the lecture that supports the answer. Educators can publish courses, manage lectures, and take enrollments.',
    sections: [
      { title: 'Search inside a lecture', body: 'A background pipeline transcribes lectures and indexes timestamped chunks. At query time, the backend combines Atlas Vector Search with keyword search through reciprocal rank fusion. Gemini reranks the results and answers from the selected excerpts, which the backend turns into timestamp links.' },
      { title: 'Verify payment before enrollment', body: 'The backend reads course prices from MongoDB when creating Razorpay orders. It verifies paid orders server-side before granting access to the course.' },
      { title: 'Keep courses and chat usable', body: 'Redis caches frequently read data, with MongoDB serving requests when Redis is unavailable. Socket.IO discussions are persisted and tested against a real MongoDB instance.' },
    ],
  },
];
