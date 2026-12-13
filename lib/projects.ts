import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { ReactElement } from 'react';
import { compileMDX } from 'next-mdx-remote/rsc';
import FlowDiagram from '@/components/FlowDiagram';
import { Todo } from '@/components/Todo';

/** work = Work page, side = top window of Side projects, archive = "Archive – older projects" cards. */
export type ProjectSectionName = 'work' | 'side' | 'archive';

const SECTIONS: ProjectSectionName[] = ['work', 'side', 'archive'];

export type ProjectFrontmatter = {
  title: string;
  meta?: string;
  order: number;
  stack?: string[];
  section: ProjectSectionName;
  link?: { label: string; href: string };
  /** Live site. Wraps the screenshot, and is the target of the ad banner. */
  url?: string;
  /** Text of the url link and the screenshot title bar. Defaults to the url without protocol. */
  urlLabel?: string;
  /** Tagline of the ad banner under the screenshot. The banner shows only when url and adTagline are set. */
  adTagline?: string;
  /** Banner colour (left 72%) and its darker end band, as CSS colours. */
  adColor?: string;
  adColorDark?: string;
  /** Screenshot path under public/ (for example /projects/name.png). Needs imageAlt, imageWidth, imageHeight. */
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
};

export type Project = ProjectFrontmatter & {
  slug: string;
  content: ReactElement;
};

const PROJECTS_DIR = path.join(process.cwd(), 'content', 'projects');

const mdxComponents = { FlowDiagram, Todo };

function assertFrontmatter(slug: string, fm: Partial<ProjectFrontmatter>): ProjectFrontmatter {
  const where = `content/projects/${slug}.mdx`;
  if (typeof fm.title !== 'string' || fm.title === '') {
    throw new Error(`${where}: frontmatter "title" is required`);
  }
  if (typeof fm.order !== 'number') {
    throw new Error(`${where}: frontmatter "order" must be a number`);
  }
  if (!fm.section || !SECTIONS.includes(fm.section)) {
    throw new Error(`${where}: frontmatter "section" must be one of ${SECTIONS.join(', ')}`);
  }
  if (fm.stack !== undefined && !Array.isArray(fm.stack)) {
    throw new Error(`${where}: frontmatter "stack" must be a list`);
  }
  if (fm.link !== undefined && (typeof fm.link?.label !== 'string' || typeof fm.link?.href !== 'string')) {
    throw new Error(`${where}: frontmatter "link" needs "label" and "href"`);
  }
  if (fm.url !== undefined && typeof fm.url !== 'string') {
    throw new Error(`${where}: frontmatter "url" must be a string`);
  }
  if (fm.urlLabel !== undefined && typeof fm.urlLabel !== 'string') {
    throw new Error(`${where}: frontmatter "urlLabel" must be a string`);
  }
  for (const key of ['adTagline', 'adColor', 'adColorDark'] as const) {
    if (fm[key] !== undefined && typeof fm[key] !== 'string') {
      throw new Error(`${where}: frontmatter "${key}" must be a string`);
    }
  }
  if (fm.image !== undefined) {
    if (
      typeof fm.image !== 'string' ||
      typeof fm.imageAlt !== 'string' ||
      fm.imageAlt === '' ||
      typeof fm.imageWidth !== 'number' ||
      typeof fm.imageHeight !== 'number'
    ) {
      throw new Error(`${where}: frontmatter "image" needs "imageAlt", "imageWidth" and "imageHeight"`);
    }
  }
  return fm as ProjectFrontmatter;
}

/** Reads every content/projects/*.mdx file at build time. */
export async function getProjects(section: ProjectSectionName): Promise<Project[]> {
  const files = (await fs.readdir(PROJECTS_DIR)).filter((f) => f.endsWith('.mdx'));

  const projects = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(/\.mdx$/, '');
      const source = await fs.readFile(path.join(PROJECTS_DIR, file), 'utf8');
      const { content, frontmatter } = await compileMDX<Partial<ProjectFrontmatter>>({
        source,
        components: mdxComponents,
        options: { parseFrontmatter: true },
      });
      return { slug, ...assertFrontmatter(slug, frontmatter), content };
    }),
  );

  return projects.filter((p) => p.section === section).sort((a, b) => a.order - b.order);
}
