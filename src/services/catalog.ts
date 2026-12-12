import { Track, SunoTrack } from '../types';
import { supabase } from './supabase';

export const SUNO_PLAYLIST_ID = '26af3597-73d4-491c-a9b3-aac9a0d55c82';
export const YOUTUBE_PLAYLIST_ID = 'PLcnHmqF3gRltqGbFV9159hzav6eVGVwaH';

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

function toSunoTrack(row: TrackRow): SunoTrack {
  return {
    id: row.id,
    title: row.title,
    artist: row.artist,
    handle: row.handle || '',
    index: row.index,
    image: row.image || '',
    audioUrl: row.audio_url || '',
    videoUrl: row.video_url || '',
    embedUrl: row.embed_url || '',
    sunoUrl: row.suno_url || '',
    duration: row.duration || 0,
    durationFormatted: row.duration_formatted || '',
    tags: row.tags || [],
    lyrics: row.lyrics || '',
  };
}

function toYouTubeTrack(row: TrackRow): Track {
  return {
    id: row.id,
    title: row.title,
    artist: row.artist,
    duration: row.duration_formatted || '',
    durationSeconds: row.duration || 0,
    index: row.index,
    thumbnail: row.image || '',
    youtubeUrl: row.youtube_url || '',
    category: row.category as Track['category'],
    tags: row.tags || [],
    description: row.description || undefined,
    featuredLyrics: row.featured_lyrics || undefined,
    lyrics: row.lyrics || '',
    isSuno: false,
  };
}

async function fetchTracksByPlaylist(playlistId: string): Promise<TrackRow[]> {
  const { data, error } = await supabase
    .from('tracks')
    .select('*')
    .eq('playlist_id', playlistId)
    .order('index', { ascending: true });

  if (error) {
    throw error;
  }
  return (data as TrackRow[]) || [];
}

export async function fetchYouTubeTracks(): Promise<Track[]> {
  const rows = await fetchTracksByPlaylist(YOUTUBE_PLAYLIST_ID);
  return rows.map(toYouTubeTrack);
}

export async function fetchSunoTracks(): Promise<SunoTrack[]> {
  const rows = await fetchTracksByPlaylist(SUNO_PLAYLIST_ID);
  return rows.map(toSunoTrack);
}
