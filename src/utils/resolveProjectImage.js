const PROJECT_IMAGES_BASE = '/projects_images';

/**
 * Resolves a project's stored image filename (or path) to a local URL under /projects_images.
 */
export const resolveProjectImage = (projectImg) => {
  if (!projectImg) {
    return '';
  }

  const trimmed = projectImg.trim();
  if (!trimmed) {
    return '';
  }

  if (trimmed.startsWith('/')) {
    return trimmed;
  }

  if (/^https?:\/\//i.test(trimmed)) {
    const firebaseMatch = trimmed.match(/\/o\/([^?]+)/);
    if (trimmed.includes('firebasestorage.googleapis.com') && firebaseMatch) {
      return `${PROJECT_IMAGES_BASE}/${decodeURIComponent(firebaseMatch[1])}`;
    }
    return trimmed;
  }

  return `${PROJECT_IMAGES_BASE}/${trimmed}`;
};
