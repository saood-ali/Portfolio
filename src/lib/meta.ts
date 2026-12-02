import { education, profiles, projects } from './content';

export function matchProject(pathname: string) {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const match = normalized.match(/^\/projects\/([^/]+)$/);
  if (!match) return undefined;
  return projects.find((project) => project.slug === match[1]);
}

export function getPageMeta(pathname: string, siteUrl?: string) {
  const project = matchProject(pathname);
  const site = siteUrl ? siteUrl.replace(/\/+$/, '') : undefined;
  const canonicalPath = project ? `/projects/${project.slug}/` : '/';
  const canonical = site ? new URL(canonicalPath, site).href : undefined;

  if (project) {
    const imagePath = `/static/projects/${project.slug}-cover.webp`;
    const socialImage = site ? new URL(imagePath, site).href : undefined;
    return {
      title: `${project.name} — ${project.category} | Saood Ali`,
      description: project.summary,
      canonical,
      socialImage,
      schema: {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: project.name,
        description: project.summary,
        url: project.live,
        sameAs: project.github,
        author: { '@type': 'Person', name: 'Saood Ali', sameAs: profiles.github },
      },
    };
  }

  const description =
    'Saood Ali is a backend-focused full-stack developer and IIIT Lucknow IT undergraduate. Explore TypeScript, Node.js and real-time systems projects, competitive programming profiles, and résumé.';
  const socialImage = site ? new URL('/static/social.png', site).href : undefined;

  return {
    title: 'Saood Ali | Backend & Full-Stack Developer',
    description,
    canonical,
    socialImage,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      ...(site && { url: `${site}/` }),
      mainEntity: {
        '@type': 'Person',
        name: 'Saood Ali',
        jobTitle: 'Backend & Full-Stack Developer',
        email: profiles.email,
        description,
        ...(site && { url: `${site}/` }),
        affiliation: { '@type': 'CollegeOrUniversity', name: education.institution },
        knowsAbout: [
          'Backend development',
          'Distributed systems',
          'Data structures and algorithms',
          'Competitive programming',
          'TypeScript',
          'Node.js',
          'Real-time systems',
        ],
        sameAs: [profiles.github, profiles.linkedin, profiles.codeforces, profiles.codechef, profiles.leetcode, profiles.codolio],
      },
    },
  };
}
