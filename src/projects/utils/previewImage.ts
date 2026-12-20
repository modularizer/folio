import { ProjectData } from '../types/ProjectData';

/**
 * Build the GitHub-cached Open Graph image URL for a repository.
 * GitHub generates this image once and serves it from its cache.
 */
export const getGitHubOgImageUrl = (githubUrl?: string): string | undefined => {
  if (!githubUrl) return undefined;
  const match = githubUrl.match(/github\.com\/([^\/\s]+)\/([^\/\s#?]+)/i);
  if (!match) return undefined;
  const owner = match[1];
  const repo = match[2].replace(/\.git$/i, '');
  return `https://opengraph.githubassets.com/1/${owner}/${repo}`;
};

/**
 * Return the cached preview image for a project.
 *
 * Uses the project's own image when present (preloaded screenshot or custom
 * image). GitHub projects without an image fall back to GitHub's cached
 * Open Graph image. Returns undefined when no cached image exists.
 */
export const getCachedPreviewImageUrl = (
  project: Pick<ProjectData, 'imageUrl' | 'githubUrl'>
): string | undefined => {
  if (project.imageUrl) {
    return project.imageUrl;
  }
  return getGitHubOgImageUrl(project.githubUrl);
};
