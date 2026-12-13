
export async function getArtworks() {
  const response = await fetch(
    'https://openaccess-api.clevelandart.org/api/artworks/?has_image=1&limit=15'
  );

  if (!response.ok) {
    throw new Error('Failed to load artworks');
  }

  const result = await response.json();

  return result.data || [];
}
