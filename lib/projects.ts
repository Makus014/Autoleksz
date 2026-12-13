import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { ReactElement } from 'react';
import { compileMDX } from 'next-mdx-remote/rsc';
import FlowDiagram from '@/components/FlowDiagram';
import { Todo } from '@/components/Todo';

export type ProjectSectionName = 'work' | 'side';

export type ProjectFrontmatter = {
  title: string;
  meta?: string;
  order: number;
  stack?: string[];
  section: ProjectSectionName;
};

export type Project = ProjectFrontmatter & {
  slug: string;
  content: ReactElement;
};

const PROJECTS_DIR = path.join(process.cwd(), 'content', 'projects');

const mdxComponents = { FlowDiagram, Todo };

function assertFrontmatter(slug: string, fm: Partial<ProjectFrontmatter>): ProjectFrontmatter {
  if (typeof fm.title !== 'string' || fm.title === '') {
    throw new Error(`content/projects/${slug}.mdx: frontmatter "title" is required`);
  }
  if (typeof fm.order !== 'number') {
    throw new Error(`content/projects/${slug}.mdx: frontmatter "order" must be a number`);
  }
  if (fm.section !== 'work' && fm.section !== 'side') {
    throw new Error(`content/projects/${slug}.mdx: frontmatter "section" must be "work" or "side"`);
  }
  if (fm.stack !== undefined && !Array.isArray(fm.stack)) {
    throw new Error(`content/projects/${slug}.mdx: frontmatter "stack" must be a list`);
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
