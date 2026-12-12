/*
# Create music catalogue tables (playlists + tracks)

1. Plain-English summary
This migration creates the two tables that hold the band's music catalogue.
A "playlist" is a collection of songs (e.g. the Suno AI playlist, or the
YouTube playlist). A "track" is one song, which always belongs to exactly
one playlist. The existing hard-coded music library (59 Suno songs + 16
YouTube songs) will be copied into these tables by a follow-up seed.

2. New Tables
- `playlists`
  - `id` (text, primary key) — stable identifier, e.g. the Suno or YouTube playlist id
  - `source` (text, not null) — where the playlist comes from: 'suno' or 'youtube'
  - `name` (text, not null) — display name
  - `description` (text) — shown in the hero banner
  - `cover` (text) — cover image URL
  - `channel` (text) — channel / artist display name
  - `channel_url` (text) — link to the channel or artist profile
  - `playlist_url` (text) — link to the playlist on the source platform
  - `user_display_name` (text) — artist display name from the source platform
  - `user_handle` (text) — artist handle on the source platform
  - `tiktok_handle` (text) — TikTok handle
  - `created_at` (timestamp, defaults to now)
- `tracks`
  - `id` (text, primary key) — stable identifier: the Suno UUID or YouTube video id
  - `playlist_id` (text, not null, foreign key to playlists) — which playlist the song belongs to
  - `index` (integer, not null) — position in the playlist (1-based)
  - `title` (text, not null)
  - `artist` (text, not null)
  - `handle` (text) — artist handle on the source platform
  - `image` (text) — artwork / thumbnail URL
  - `audio_url` (text) — direct audio file URL
  - `video_url` (text) — direct video file URL
  - `embed_url` (text) — embeddable player URL
  - `suno_url` (text) — Suno song page
  - `youtube_url` (text) — YouTube watch/playlist URL
  - `duration` (integer) — duration in seconds
  - `duration_formatted` (text) — duration like "6:28"
  - `category` (text, not null, default 'alt') — rock | remix | acoustic | anthem | duet | alt
  - `tags` (jsonb, not null, default '[]') — list of genre/style tags
  - `description` (text) — editorial description shown in the detail modal
  - `featured_lyrics` (text) — short lyric excerpt for cards
  - `lyrics` (text) — full song lyrics
  - `created_at` (timestamp, defaults to now)

3. Modified Tables
- None.

4. Security
- Row Level Security is ENABLED on both tables.
- This app has no sign-in screen; the catalogue is intentionally public and
  shared by all visitors, so policies allow read access to `anon` and
  `authenticated`. No write policies are granted: the catalogue is managed
  through migrations/seed, not from the app.
- Explicit grants: SELECT on both tables for `anon` + `authenticated`.
- Index on `tracks.playlist_id` for fast playlist lookups; unique constraint
  on (playlist_id, index) so playlist order stays consistent.

5. Important notes
- Ids are TEXT (not uuid) because they come from external platforms.
- No destructive operations; safe to re-run.
*/
CREATE TABLE IF NOT EXISTS playlists (
  id text PRIMARY KEY,
  source text NOT NULL CHECK (source IN ('suno', 'youtube')),
  name text NOT NULL,
  description text,
  cover text,
  channel text,
  channel_url text,
  playlist_url text,
  user_display_name text,
  user_handle text,
  tiktok_handle text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tracks (
  id text PRIMARY KEY,
  playlist_id text NOT NULL REFERENCES playlists(id) ON DELETE CASCADE,
  index integer NOT NULL,
  title text NOT NULL,
  artist text NOT NULL,
  handle text,
  image text,
  audio_url text,
  video_url text,
  embed_url text,
  suno_url text,
  youtube_url text,
  duration integer,
  duration_formatted text,
  category text NOT NULL DEFAULT 'alt',
  tags jsonb NOT NULL DEFAULT '[]'::jsonb,
  description text,
  featured_lyrics text,
  lyrics text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (playlist_id, index)
);

CREATE INDEX IF NOT EXISTS tracks_playlist_id_idx ON tracks (playlist_id);

ALTER TABLE playlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read playlists" ON playlists;
CREATE POLICY "Public can read playlists"
ON playlists FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Public can read tracks" ON tracks;
CREATE POLICY "Public can read tracks"
ON tracks FOR SELECT
TO anon, authenticated
USING (true);

GRANT SELECT ON playlists TO anon, authenticated;
GRANT SELECT ON tracks TO anon, authenticated;