import { ProjectData } from '../types/ProjectData';

/**
 * Return the cached preview image for a project.
 *
 * Uses the project's own image when present (preloaded screenshot or custom
 * image). Returns undefined when no cached image exists. Open Graph images
 * are not used.
 */
export const getCachedPreviewImageUrl = (
  project: Pick<ProjectData, 'imageUrl'>
): string | undefined => {
  return project.imageUrl || undefined;
};
