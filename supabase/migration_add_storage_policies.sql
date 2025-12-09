-- Create storage bucket if it doesn't exist (this will fail silently if bucket already exists)
INSERT INTO storage.buckets (id, name, public)
VALUES ('service-images', 'service-images', true)
ON CONFLICT (id) DO NOTHING;

-- Drop existing policies if they exist (to make this migration idempotent)
DROP POLICY IF EXISTS "Allow public uploads to service-images" ON storage.objects;
DROP POLICY IF EXISTS "Allow public reads from service-images" ON storage.objects;
DROP POLICY IF EXISTS "Allow public updates to service-images" ON storage.objects;
DROP POLICY IF EXISTS "Allow public deletes from service-images" ON storage.objects;

-- Allow public to upload files to the service-images bucket
CREATE POLICY "Allow public uploads to service-images"
ON storage.objects FOR INSERT
TO public
WITH CHECK (bucket_id = 'service-images');

-- Allow public to read files from the service-images bucket
CREATE POLICY "Allow public reads from service-images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'service-images');

-- Allow public to update files in the service-images bucket
CREATE POLICY "Allow public updates to service-images"
ON storage.objects FOR UPDATE
TO public
USING (bucket_id = 'service-images')
WITH CHECK (bucket_id = 'service-images');

-- Allow public to delete files from the service-images bucket
CREATE POLICY "Allow public deletes from service-images"
ON storage.objects FOR DELETE
TO public
USING (bucket_id = 'service-images');

