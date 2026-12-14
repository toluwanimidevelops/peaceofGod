const API_KEY = import.meta.env.VITE_YT_API_KEY;
const HANDLE = "peaceofgodministries";
const BASE = "https://www.googleapis.com/youtube/v3";
const CACHE_KEY = "pog_sermons";
const TTL = 10 * 60 * 1000;

async function yt(path, params) {
  const url = new URL(`${BASE}/${path}`);
  Object.entries({ ...params, key: API_KEY }).forEach(([k, v]) =>
    url.searchParams.set(k, v),
  );
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || "YouTube API error");
  return data;
}

export async function fetchSermons() {
  const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
  if (cached && Date.now() - cached.time < TTL) return cached.data;

  try {
    const ch = await yt("channels", {
      part: "contentDetails",
      forHandle: HANDLE,
    });
    const uploadsId = ch.items[0].contentDetails.relatedPlaylists.uploads;

    const list = await yt("playlistItems", {
      part: "contentDetails",
      playlistId: uploadsId,
      maxResults: 50,
    });

    const ids = list.items.map((i) => i.contentDetails.videoId).join(",");
    const details = await yt("videos", {
      part: "snippet,contentDetails,liveStreamingDetails",
      id: ids,
    });

    const data = details.items
      .map((v) => {
        const t = v.snippet.thumbnails;
        return {
          id: v.id,
          title: v.snippet.title,
          publishedAt: v.snippet.publishedAt,
          duration: v.contentDetails.duration,
          thumbnail: (t.maxres || t.standard || t.high || t.medium).url,
          isLive: v.snippet.liveBroadcastContent === "live",
          isUpcoming: v.snippet.liveBroadcastContent === "upcoming",
          wasLivestream: !!v.liveStreamingDetails,
        };
      })
      .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

    localStorage.setItem(CACHE_KEY, JSON.stringify({ data, time: Date.now() }));
    return data;
  } catch (err) {
    if (cached) return cached.data;
    throw err;
  }
}
