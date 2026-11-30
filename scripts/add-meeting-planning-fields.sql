ALTER TABLE meetings
  ADD COLUMN IF NOT EXISTS attendance integer,
  ADD COLUMN IF NOT EXISTS visitors text,
  ADD COLUMN IF NOT EXISTS pianist text,
  ADD COLUMN IF NOT EXISTS hymn_director text;
