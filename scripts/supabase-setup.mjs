// Setup script for Indra Karoseri
// Run: node scripts/supabase-setup.mjs
// Note: Make sure .env.local is configured with your Supabase credentials

import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load env vars
config({ path: resolve(__dirname, '..', '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error('❌ Missing Supabase credentials in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function main() {
  console.log('🚀 Starting Supabase setup...\n');

  // Verify connection
  console.log('🔍 Verifying connection...');
  try {
    const { data, error } = await supabase.from('site_content').select('count').limit(1);
    if (error) throw error;
    console.log('  ✅ Database connected!');
  } catch (err) {
    console.log(`  ⚠️  ${err.message}`);
    console.log('\n📋 Please run the SQL migration via Supabase Dashboard:');
    console.log('   1. Open Supabase Dashboard > SQL Editor');
    console.log('   2. Copy paste supabase/migrations/20240101000001_init.sql');
    console.log('   3. Click RUN');
    process.exit(1);
  }

  // Create admin user if needed
  console.log('\n👤 Checking admin user...');
  const adminEmail = 'admin@indra-karoseri.com';
  
  try {
    const { data: users, error: listError } = await supabase.auth.admin.listUsers();
    if (listError) throw listError;
    
    const adminExists = users?.users?.some(u => u.email === adminEmail);
    
    if (!adminExists) {
      const adminPassword = 'Admin123!';
      const { error: signUpError } = await supabase.auth.admin.createUser({
        email: adminEmail,
        password: adminPassword,
        email_confirm: true,
        user_metadata: { name: 'Admin Indra Karoseri', role: 'admin' },
      });
      
      if (signUpError && !signUpError.message.includes('already')) {
        console.log(`  ⚠️  Create admin: ${signUpError.message}`);
      } else {
        console.log(`  ✅ Admin created: ${adminEmail} / ${adminPassword}`);
      }
    } else {
      console.log('  ✅ Admin user already exists');
    }
  } catch (err) {
    console.log(`  ⚠️  ${err.message}`);
  }

  console.log('\n✨ Setup complete! Run: npm run dev');
}

main().catch(console.error);
