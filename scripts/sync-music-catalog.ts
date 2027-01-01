import { writeFile } from 'node:fs/promises';
import {
  SUNO_PLAYLIST_INFO,
  SUNO_TRACKS,
  SUNO_UNEDITED_PLAYLIST_INFO,
  SUNO_UNEDITED_TRACKS,
} from '../src/data/sunoData';
import {
  TRACKS,
  YOUTUBE_PLAYLIST_INFO,
} from '../src/data/tracks';
import type {
  SunoPlaylistInfo,
  SunoTrack,
  Track,
} from '../src/types';

type JsonRecord = Record<string, unknown>;

const SUNO_PAGE_LIMIT = 100;
const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3';
const SUNO_API_BASE = 'https://studio-api.prod.suno.com/api/playlist';

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value as JsonRecord
    : {};
}

function readString(record: JsonRecord, key: string, fallback = ''): string {
  const value = record[key];
  return typeof value === 'string' && value.length > 0 ? value : fallback;
}

function formatDuration(seconds: number): string {
  const roundedSeconds = Math.round(seconds);
  const minutes = Math.floor(roundedSeconds / 60);
  const remainingSeconds = roundedSeconds % 60;
  return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
}

function formatPlaylistDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return hours > 0 ? `${hours} hr ${minutes} min` : `${minutes} min`;
}

function parseIsoDuration(value: string): number {
  const match = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(value);
  if (!match) {
    throw new Error(`Unexpected YouTube video duration: ${value}`);
  }
  return Number(match[1] || 0) * 3600
    + Number(match[2] || 0) * 60
    + Number(match[3] || 0);
}

async function fetchJson(url: string, label: string): Promise<JsonRecord> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${label} request failed with HTTP ${response.status}`);
  }
  return asRecord(await response.json());
}

function getSunoTags(metadata: JsonRecord): string[] {
  const tags = metadata.tags;
  if (Array.isArray(tags)) {
    return tags.filter((tag): tag is string => typeof tag === 'string' && tag.length > 0);
  }
  return typeof tags === 'string'
    ? tags.split(',').map((tag) => tag.trim()).filter(Boolean)
    : [];
}

function mapSunoClip(
  item: unknown,
  index: number,
  playlistMeta: JsonRecord,
  existing: SunoTrack | undefined,
): SunoTrack {
  const itemRecord = asRecord(item);
  const clip = asRecord(itemRecord.clip || item);
  const metadata = asRecord(clip.metadata);
  const id = readString(clip, 'id');
  if (!id) {
    throw new Error('Suno returned a playlist item without a clip ID');
  }

  const duration = Math.round(Number(metadata.duration) || 0);
  const mediaUrls = Array.isArray(clip.media_urls) ? clip.media_urls : [];
  const audioFromMedia = readString(asRecord(mediaUrls[0]), 'url');
  const tags = getSunoTags(metadata);

  return {
    id,
    title: readString(clip, 'title', 'Untitled'),
    artist: readString(clip, 'display_name', readString(playlistMeta, 'user_display_name', 'Nate M. AKA  (@DomInNATEly)')),
    handle: readString(clip, 'handle', readString(playlistMeta, 'user_handle', 'dominnately')),
    index: index + 1,
    image: readString(clip, 'image_large_url', readString(clip, 'image_url')),
    audioUrl: audioFromMedia
      || readString(clip, 'audio_url')
      || `https://d2lwuy8qc234o3.cloudfront.net/1/clip/${id}.m4a`,
    videoUrl: readString(clip, 'video_url') || `https://cdn1.suno.ai/${id}.mp4`,
    embedUrl: `https://suno.com/embed/${id}`,
    sunoUrl: `https://suno.com/song/${id}`,
    duration,
    durationFormatted: formatDuration(duration),
    tags: existing?.tags.length ? existing.tags : tags,
    lyrics: existing?.lyrics || readString(metadata, 'prompt'),
  };
}

async function fetchSunoPlaylist(
  playlistId: string,
  existingInfo: SunoPlaylistInfo,
  existingTracks: SunoTrack[],
): Promise<{ info: SunoPlaylistInfo; tracks: SunoTrack[] }> {
  let page = 1;
  let metadata: JsonRecord = {};
  let expectedTracks: number | undefined;
  const clips: unknown[] = [];

  while (page <= SUNO_PAGE_LIMIT) {
    const data = await fetchJson(
      `${SUNO_API_BASE}/${playlistId}/?page=${page}`,
      `Suno playlist ${playlistId}`,
    );
    if (page === 1) {
      metadata = data;
      const count = Number(data.num_total_results);
      expectedTracks = Number.isFinite(count) && count > 0 ? count : undefined;
    }

    const pageClips = Array.isArray(data.playlist_clips) ? data.playlist_clips : [];
    if (pageClips.length === 0) break;
    clips.push(...pageClips);

    if (
      (expectedTracks !== undefined && clips.length >= expectedTracks)
      || pageClips.length < 50
    ) {
      break;
    }
    page += 1;
  }

  if (clips.length === 0) {
    throw new Error(`Suno playlist ${playlistId} returned no tracks`);
  }
  if (page > SUNO_PAGE_LIMIT) {
    throw new Error(`Suno playlist ${playlistId} exceeded the pagination limit`);
  }
  if (expectedTracks !== undefined && clips.length < expectedTracks) {
    throw new Error(`Suno playlist ${playlistId} returned ${clips.length} of ${expectedTracks} tracks`);
  }

  const existingById = new Map(existingTracks.map((track) => [track.id, track]));
  const tracks = clips.map((clip, index) => {
    const clipRecord = asRecord(asRecord(clip).clip || clip);
    return mapSunoClip(clip, index, metadata, existingById.get(readString(clipRecord, 'id')));
  });
  const totalDurationSeconds = tracks.reduce((total, track) => total + track.duration, 0);
  const cover = readString(metadata, 'image_url', tracks[0]?.image || existingInfo.cover);

  return {
    info: {
      ...existingInfo,
      id: readString(metadata, 'id', playlistId),
      name: readString(metadata, 'name', existingInfo.name),
      description: readString(metadata, 'description', existingInfo.description),
      cover,
      user_display_name: readString(metadata, 'user_display_name', existingInfo.user_display_name),
      user_handle: readString(metadata, 'user_handle', existingInfo.user_handle),
      url: `https://suno.com/playlist/${readString(metadata, 'id', playlistId)}`,
      totalTracks: tracks.length,
      totalDurationSeconds,
    },
    tracks,
  };
}

async function fetchYoutubePlaylistItems(playlistId: string, apiKey: string): Promise<JsonRecord[]> {
  const items: JsonRecord[] = [];
  let pageToken: string | undefined;

  do {
    const params = new URLSearchParams({
      part: 'snippet',
      maxResults: '50',
      playlistId,
      key: apiKey,
    });
    if (pageToken) params.set('pageToken', pageToken);
    const data = await fetchJson(
      `${YOUTUBE_API_BASE}/playlistItems?${params}`,
      'YouTube playlist',
    );
    const pageItems = Array.isArray(data.items) ? data.items : [];
    items.push(...pageItems.map(asRecord));
    pageToken = readString(data, 'nextPageToken') || undefined;
  } while (pageToken);

  if (items.length === 0) {
    throw new Error(`YouTube playlist ${playlistId} returned no videos`);
  }
  return items;
}

async function fetchYoutubeVideos(ids: string[], apiKey: string): Promise<Map<string, JsonRecord>> {
  const videos = new Map<string, JsonRecord>();
  for (let offset = 0; offset < ids.length; offset += 50) {
    const params = new URLSearchParams({
      part: 'snippet,contentDetails',
      id: ids.slice(offset, offset + 50).join(','),
      key: apiKey,
    });
    const data = await fetchJson(`${YOUTUBE_API_BASE}/videos?${params}`, 'YouTube videos');
    const pageVideos = Array.isArray(data.items) ? data.items : [];
    for (const item of pageVideos) {
      const video = asRecord(item);
      const id = readString(video, 'id');
      if (id) videos.set(id, video);
    }
  }
  return videos;
}

function thumbnailFrom(video: JsonRecord): string {
  const thumbnails = asRecord(asRecord(video.snippet).thumbnails);
  for (const key of ['maxres', 'high', 'medium', 'default']) {
    const url = readString(asRecord(thumbnails[key]), 'url');
    if (url) return url;
  }
  return '';
}

function mergeYoutubeTracks(
  playlistItems: JsonRecord[],
  videoDetails: Map<string, JsonRecord>,
  existingTracks: Track[],
  playlistId: string,
): Track[] {
  const existingById = new Map(existingTracks.map((track) => [track.id, track]));
  const merged: Track[] = [];

  for (const [index, item] of playlistItems.entries()) {
    const snippet = asRecord(item.snippet);
    const resourceId = asRecord(snippet.resourceId);
    const id = readString(resourceId, 'videoId');
    if (!id) continue;

    const video = videoDetails.get(id);
    if (!video) {
      throw new Error(`YouTube video details were unavailable for playlist item ${id}`);
    }
    const videoSnippet = asRecord(video.snippet);
    const existing = existingById.get(id);
    const durationSeconds = parseIsoDuration(readString(asRecord(video.contentDetails), 'duration'));
    const apiTags = Array.isArray(videoSnippet.tags)
      ? videoSnippet.tags.filter((tag): tag is string => typeof tag === 'string')
      : [];
    const thumbnail = thumbnailFrom(video);
    const track: Track = {
      id,
      title: readString(videoSnippet, 'title', readString(snippet, 'title', 'Untitled')),
      artist: existing?.artist || readString(videoSnippet, 'channelTitle', 'DomInNATEly'),
      duration: formatDuration(durationSeconds),
      durationSeconds,
      index: merged.length + 1,
      thumbnail: thumbnail || existing?.thumbnail || '',
      youtubeUrl: `https://youtu.be/${id}?list=${playlistId}`,
      category: existing?.category || 'alt',
      tags: existing?.tags.length ? existing.tags : apiTags,
    };

    const description = existing?.description || readString(videoSnippet, 'description');
    const featuredLyrics = existing?.featuredLyrics;
    if (description) track.description = description;
    if (featuredLyrics) track.featuredLyrics = featuredLyrics;
    merged.push(track);
  }

  if (merged.length === 0) {
    throw new Error(`YouTube playlist ${playlistId} contained no playable videos`);
  }
  return merged;
}

function renderSunoData(
  hits: { info: SunoPlaylistInfo; tracks: SunoTrack[] },
  unedited: { info: SunoPlaylistInfo; tracks: SunoTrack[] },
): string {
  return `import { SunoTrack, SunoPlaylistInfo } from "../types";

export const SUNO_PLAYLIST_INFO: SunoPlaylistInfo = ${JSON.stringify(hits.info, null, 2)};

export const SUNO_TRACKS: SunoTrack[] = ${JSON.stringify(hits.tracks, null, 2)};

export const SUNO_UNEDITED_PLAYLIST_INFO: SunoPlaylistInfo = ${JSON.stringify(unedited.info, null, 2)};

export const SUNO_UNEDITED_TRACKS: SunoTrack[] = ${JSON.stringify(unedited.tracks, null, 2)};

export const SUNO_PLAYLISTS: Record<"suno" | "suno-unedited", { info: SunoPlaylistInfo; tracks: SunoTrack[] }> = {
  "suno": {
    info: SUNO_PLAYLIST_INFO,
    tracks: SUNO_TRACKS,
  },
  "suno-unedited": {
    info: SUNO_UNEDITED_PLAYLIST_INFO,
    tracks: SUNO_UNEDITED_TRACKS,
  },
};
`;
}

function renderYoutubeData(tracks: Track[]): string {
  const {
    totalTracks: _totalTracks,
    totalDurationFormatted: _totalDurationFormatted,
    cover: _cover,
    ...playlistInfo
  } = YOUTUBE_PLAYLIST_INFO;
  const totalDurationSeconds = tracks.reduce((total, track) => total + track.durationSeconds, 0);
  const updatedPlaylistInfo = {
    ...playlistInfo,
    totalTracks: tracks.length,
    totalDurationFormatted: formatPlaylistDuration(totalDurationSeconds),
    cover: tracks[0].thumbnail,
  };
  const rawTracks = tracks.map(({ lyrics: _lyrics, ...track }) => track);

  return `import { Track } from '../types';
import { YOUTUBE_TO_SUNO_LYRICS } from './lyrics';

const RAW_TRACKS: Omit<Track, 'lyrics'>[] = ${JSON.stringify(rawTracks, null, 2)};

export const TRACKS: Track[] = RAW_TRACKS.map((t) => ({
  ...t,
  lyrics: YOUTUBE_TO_SUNO_LYRICS[t.id] || t.featuredLyrics || '',
}));

export const PLAYLIST_URL = 'https://youtube.com/playlist?list=${YOUTUBE_PLAYLIST_INFO.id}';
export const YOUTUBE_CHANNEL_URL = ${JSON.stringify(YOUTUBE_PLAYLIST_INFO.channelUrl)};

export const YOUTUBE_PLAYLIST_INFO = ${JSON.stringify(updatedPlaylistInfo, null, 2)};
`;
}

async function main(): Promise<void> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    throw new Error('Set the YOUTUBE_API_KEY GitHub Actions secret before running this sync');
  }

  const [hits, unedited, youtubeItems] = await Promise.all([
    fetchSunoPlaylist(SUNO_PLAYLIST_INFO.id, SUNO_PLAYLIST_INFO, SUNO_TRACKS),
    fetchSunoPlaylist(SUNO_UNEDITED_PLAYLIST_INFO.id, SUNO_UNEDITED_PLAYLIST_INFO, SUNO_UNEDITED_TRACKS),
    fetchYoutubePlaylistItems(YOUTUBE_PLAYLIST_INFO.id, apiKey),
  ]);
  const youtubeIds = youtubeItems
    .map((item) => readString(asRecord(item.snippet).resourceId as JsonRecord, 'videoId'))
    .filter(Boolean);
  const youtubeDetails = await fetchYoutubeVideos(youtubeIds, apiKey);
  const youtubeTracks = mergeYoutubeTracks(
    youtubeItems,
    youtubeDetails,
    TRACKS,
    YOUTUBE_PLAYLIST_INFO.id,
  );

  await Promise.all([
    writeFile('src/data/sunoData.ts', renderSunoData(hits, unedited)),
    writeFile('src/data/tracks.ts', renderYoutubeData(youtubeTracks)),
  ]);

  console.log(
    `Synced ${hits.tracks.length} Top Hits, ${unedited.tracks.length} Unedited Vocals, and ${youtubeTracks.length} YouTube videos.`,
  );
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
