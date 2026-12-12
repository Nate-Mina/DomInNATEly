import 'dotenv/config';
import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { TRACKS } from '../src/data/tracks';
import { SUNO_PLAYLIST_INFO } from '../src/data/sunoData';
import { YOUTUBE_PLAYLIST_ID, SUNO_PLAYLIST_ID } from '../src/services/catalog';

const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey);

interface SunoJsonTrack {
  id: string;
  title: string;
  artist: string;
  handle: string;
  index: number;
  image: string;
  audioUrl: string;
  videoUrl: string;
  embedUrl: string;
  sunoUrl: string;
  duration: number;
  durationFormatted: string;
  tags: string[];
  lyrics: string;
}

interface PlaylistRow {
  id: string;
  source: 'suno' | 'youtube';
  name: string;
  description: string | null;
  cover: string | null;
  channel: string | null;
  channel_url: string | null;
  playlist_url: string | null;
  user_display_name: string | null;
  user_handle: string | null;
  tiktok_handle: string | null;
}

interface TrackRow {
  id: string;
  playlist_id: string;
  index: number;
  title: string;
  artist: string;
  handle: string | null;
  image: string | null;
  audio_url: string | null;
  video_url: string | null;
  embed_url: string | null;
  suno_url: string | null;
  youtube_url: string | null;
  duration: number | null;
  duration_formatted: string | null;
  category: string;
  tags: string[];
  description: string | null;
  featured_lyrics: string | null;
  lyrics: string | null;
}

function buildPlaylistRows(): PlaylistRow[] {
  return [
    {
      id: SUNO_PLAYLIST_ID,
      source: 'suno',
      name: SUNO_PLAYLIST_INFO.name,
      description: SUNO_PLAYLIST_INFO.description,
      cover: SUNO_PLAYLIST_INFO.cover,
      channel: 'DomInNATEly',
      channel_url: 'https://www.youtube.com/@DomInNATEly',
      playlist_url: SUNO_PLAYLIST_INFO.url,
      user_display_name: SUNO_PLAYLIST_INFO.user_display_name,
      user_handle: SUNO_PLAYLIST_INFO.user_handle,
      tiktok_handle: SUNO_PLAYLIST_INFO.tiktok_handle,
    },
    {
      id: YOUTUBE_PLAYLIST_ID,
      source: 'youtube',
      name: "DomInNATEly's Music",
      description:
        'Official YouTube audio and video catalogue by DomInNATEly featuring heavy guitar riffs, melodic ballads, and conceptual alt-rock.',
      cover: 'https://i.ytimg.com/vi/MPLgPPy9Sjs/hqdefault.jpg',
      channel: 'DomInNATEly',
      channel_url: 'https://www.youtube.com/@DomInNATEly',
      playlist_url: 'https://youtube.com/playlist?list=PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH&si=m-pggLDCyI2ogv_c',
      user_display_name: null,
      user_handle: null,
      tiktok_handle: '@DomInNATEly',
    },
  ];
}

function buildSunoTrackRows(): TrackRow[] {
  const raw: SunoJsonTrack[] = JSON.parse(readFileSync('src/data/suno_tracks.json', 'utf-8'));
  return raw.map((t) => ({
    id: t.id,
    playlist_id: SUNO_PLAYLIST_ID,
    index: t.index,
    title: t.title,
    artist: t.artist,
    handle: t.handle,
    image: t.image,
    audio_url: t.audioUrl,
    video_url: t.videoUrl,
    embed_url: t.embedUrl,
    suno_url: t.sunoUrl,
    youtube_url: null,
    duration: t.duration,
    duration_formatted: t.durationFormatted,
    category: 'alt',
    tags: t.tags,
    description: null,
    featured_lyrics: null,
    lyrics: t.lyrics,
  }));
}

function buildYouTubeTrackRows(): TrackRow[] {
  return TRACKS.map((t) => ({
    id: t.id,
    playlist_id: YOUTUBE_PLAYLIST_ID,
    index: t.index,
    title: t.title,
    artist: t.artist,
    handle: null,
    image: t.thumbnail,
    audio_url: null,
    video_url: null,
    embed_url: null,
    suno_url: null,
    youtube_url: t.youtubeUrl,
    duration: t.durationSeconds,
    duration_formatted: t.duration,
    category: t.category,
    tags: t.tags,
    description: t.description || null,
    featured_lyrics: t.featuredLyrics || null,
    lyrics: t.lyrics || null,
  }));
}

async function upsertAll(table: 'playlists' | 'tracks', rows: PlaylistRow[] | TrackRow[]) {
  const { error } = await supabase.from(table).upsert(rows, { onConflict: 'id' });
  if (error) {
    console.error(`Failed to upsert ${table}:`, error.message);
    process.exit(1);
  }
  console.log(`Upserted ${rows.length} rows into ${table}`);
}

async function main() {
  await upsertAll('playlists', buildPlaylistRows());
  await upsertAll('tracks', buildSunoTrackRows());
  await upsertAll('tracks', buildYouTubeTrackRows());

  const { count, error } = await supabase.from('tracks').select('id', { count: 'exact', head: true });
  if (error) {
    console.error('Verification query failed:', error.message);
    process.exit(1);
  }
  console.log(`Verification: tracks table now holds ${count} rows.`);
}

main();
