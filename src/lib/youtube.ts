// Turns a YouTube watch / youtu.be link into a privacy-friendly embed URL
// (youtube-nocookie sets no cookies until the video is played).
export function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    let id: string | null = null;

    if (parsed.hostname === "youtu.be") {
      id = parsed.pathname.slice(1);
    } else if (parsed.hostname.endsWith("youtube.com")) {
      id =
        parsed.searchParams.get("v") ??
        parsed.pathname.split("/embed/")[1] ??
        null;
    }

    if (!id) return null;
    return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  } catch {
    return null;
  }
}
