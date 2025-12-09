-- Add image_urls column to reviews table (JSON array for multiple images)
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS image_urls JSONB DEFAULT '[]'::jsonb;

