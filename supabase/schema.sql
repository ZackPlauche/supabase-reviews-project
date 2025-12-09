-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  author VARCHAR(255) NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on service_id for faster queries
CREATE INDEX IF NOT EXISTS idx_reviews_service_id ON reviews(service_id);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_reviews_created_at ON reviews(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_services_created_at ON services(created_at DESC);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_services_updated_at
  BEFORE UPDATE ON services
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public read access
CREATE POLICY "Allow public read access on services"
  ON services FOR SELECT
  USING (true);

CREATE POLICY "Allow public read access on reviews"
  ON reviews FOR SELECT
  USING (true);

-- Create policies to allow public insert access
CREATE POLICY "Allow public insert on services"
  ON services FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public insert on reviews"
  ON reviews FOR INSERT
  WITH CHECK (true);

-- Create policies to allow public update access (optional, for future use)
CREATE POLICY "Allow public update on services"
  ON services FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- Create policies to allow public delete access (optional, for future use)
CREATE POLICY "Allow public delete on services"
  ON services FOR DELETE
  USING (true);

CREATE POLICY "Allow public delete on reviews"
  ON reviews FOR DELETE
  USING (true);


