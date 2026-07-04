-- Initial Schema for Indra Karoseri Website

-- 1. Site Content table
CREATE TABLE site_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Gallery Images table
CREATE TABLE gallery_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Bus',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. News Articles table
CREATE TABLE news_articles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  image_url TEXT,
  author TEXT DEFAULT 'Tim Indra Karoseri',
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Contact Messages table (Customer orders/inquiries)
CREATE TABLE contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  company TEXT,
  vehicle_type TEXT NOT NULL,
  quantity INTEGER DEFAULT 1,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Admin Users table (for reference)
CREATE TABLE admin_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'editor' CHECK (role IN ('admin', 'editor')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Policies: Public read access for content tables
CREATE POLICY "Public can view site content"
  ON site_content FOR SELECT
  USING (true);

CREATE POLICY "Public can view gallery"
  ON gallery_images FOR SELECT
  USING (true);

CREATE POLICY "Public can view published news"
  ON news_articles FOR SELECT
  USING (published = true);

CREATE POLICY "Public can insert contact messages"
  ON contact_messages FOR INSERT
  WITH CHECK (true);

-- Policies: Admin full access (authenticated users)
CREATE POLICY "Admin can manage content"
  ON site_content FOR ALL
  USING (auth.role() = 'authenticated');

CREATE POLICY "Admin can manage gallery"
  ON gallery_images FOR ALL
  USING (auth.role() = 'authenticated');

CREATE POLICY "Admin can manage news"
  ON news_articles FOR ALL
  USING (auth.role() = 'authenticated');

CREATE POLICY "Admin can manage messages"
  ON contact_messages FOR ALL
  USING (auth.role() = 'authenticated');

-- Create storage bucket for images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('gallery', 'gallery', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policy: Public can view images
CREATE POLICY "Public can view gallery images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'gallery');

-- Storage policy: Admin can upload/delete images
CREATE POLICY "Admin can upload images"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'gallery' 
    AND auth.role() = 'authenticated'
  );

CREATE POLICY "Admin can delete images"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'gallery' 
    AND auth.role() = 'authenticated'
  );

-- Insert default content
INSERT INTO site_content (key, title, content) VALUES
  ('hero_title', 'Hero - Judul Utama', 'Solusi Karoseri Terbaik & Terpercaya'),
  ('hero_subtitle', 'Hero - Subtitle', 'Indra Karoseri menghadirkan layanan karoseri berkualitas tinggi dengan pengerjaan presisi, material terbaik, dan desain inovatif.'),
  ('about_text', 'Tentang - Paragraf Utama', 'Indra Karoseri adalah perusahaan karoseri yang berdedikasi menghadirkan solusi transportasi berkualitas tinggi. Dengan pengalaman lebih dari 10 tahun, kami telah dipercaya oleh berbagai perusahaan dan instansi di seluruh Indonesia.'),
  ('vision', 'Visi Perusahaan', 'Menjadi perusahaan karoseri terdepan di Indonesia yang dikenal akan kualitas, inovasi, dan pelayanan terbaik.'),
  ('mission', 'Misi Perusahaan', 'Menghasilkan produk karoseri berkualitas tinggi. Mengembangkan inovasi desain dan teknologi. Memberikan pelayanan terbaik dan tepat waktu.'),
  ('footer_description', 'Footer - Deskripsi', 'Perusahaan karoseri terpercaya yang menyediakan solusi transportasi berkualitas tinggi untuk berbagai kebutuhan armada kendaraan.');

-- Insert sample gallery
INSERT INTO gallery_images (title, description, image_url, category) VALUES
  ('Bus AKAP Eksekutif', 'Bus AKAP dengan konfigurasi 54 kursi eksekutif', '', 'Bus'),
  ('Bus Pariwisata', 'Bus pariwisata 2 lantai dengan 60 kursi', '', 'Bus'),
  ('Mini Bus Elf', 'Mini bus untuk angkutan karyawan', '', 'Mini Bus'),
  ('Truk Wingbox', 'Truk wingbox kapasitas 8 ton', '', 'Truk'),
  ('Bus Sekolah', 'Bus sekolah dengan standar keamanan tinggi', '', 'Bus'),
  ('Mobil Box', 'Mobil box untuk distribusi barang', '', 'Khusus'),
  ('Dump Truck', 'Dump truck kapasitas 10 ton', '', 'Truk'),
  ('Ambulans', 'Ambulans dengan perlengkapan medis lengkap', '', 'Khusus');

-- Insert sample news
INSERT INTO news_articles (title, slug, content, excerpt, author, published) VALUES
  (
    'Tren Karoseri Bus 2025: Desain Aerodinamis & Ramah Lingkungan',
    'tren-karoseri-bus-2025',
    'Industri karoseri bus terus berkembang dengan tren terbaru yang mengutamakan efisiensi bahan bakar...',
    'Industri karoseri bus terus berkembang dengan tren terbaru yang mengutamakan efisiensi bahan bakar, desain aerodinamis, dan material ramah lingkungan.',
    'Tim Indra Karoseri',
    true
  ),
  (
    'Pentingnya Standar Keselamatan dalam Pembuatan Karoseri Bus',
    'standar-keselamatan-karoseri-bus',
    'Keselamatan penumpang adalah prioritas utama dalam setiap pembuatan karoseri bus...',
    'Standar keselamatan merupakan aspek krusial dalam pembuatan karoseri bus. Simak panduan lengkapnya dari para ahli Indra Karoseri.',
    'Tim Indra Karoseri',
    true
  ),
  (
    'Tips Memilih Karoseri Truk yang Tepat untuk Bisnis Logistik',
    'tips-memilih-karoseri-truk',
    'Memilih karoseri truk yang tepat adalah keputusan penting...',
    'Memilih karoseri truk yang tepat sangat penting untuk efisiensi bisnis logistik. Berikut tips lengkap dari para ahli.',
    'Tim Indra Karoseri',
    true
  );
