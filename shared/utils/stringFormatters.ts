
export const slugify = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')           // Replace spaces with hyphens
    .replace(/[^\w-]+/g, '')        // Remove all non-word chars (except hyphens)
    .replace(/--+/g, '-')           // Replace multiple hyphens with a single one
    .replace(/^-+/, '')             // Trim hyphens from the start
    .replace(/-+$/, '');            // Trim hyphens from the end
};


export const getFullSlug = (name: string, id: number | string): string => {
  const cleanName = slugify(name);
  return `${cleanName}-${id}`;
};

