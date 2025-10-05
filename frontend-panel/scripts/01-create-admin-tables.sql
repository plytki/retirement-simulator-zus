-- Admin users table with Discord-style token authentication
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  auth_token TEXT UNIQUE NOT NULL,
  token_created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  two_factor_secret TEXT,
  two_factor_enabled BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Simulator usage analytics table
CREATE TABLE IF NOT EXISTS simulator_usage (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL,
  postal_code VARCHAR(10),
  age INTEGER,
  gender VARCHAR(10),
  monthly_salary DECIMAL(10, 2),
  work_start_year INTEGER,
  work_end_year INTEGER,
  accumulated_funds DECIMAL(12, 2),
  calculated_pension DECIMAL(10, 2),
  adjusted_pension DECIMAL(10, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Admin activity log
CREATE TABLE IF NOT EXISTS admin_activity_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID REFERENCES admin_users(id),
  action VARCHAR(100) NOT NULL,
  details JSONB,
  ip_address VARCHAR(45),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_simulator_usage_created_at ON simulator_usage(created_at);
CREATE INDEX IF NOT EXISTS idx_simulator_usage_postal_code ON simulator_usage(postal_code);
CREATE INDEX IF NOT EXISTS idx_admin_activity_log_admin_id ON admin_activity_log(admin_id);
CREATE INDEX IF NOT EXISTS idx_admin_activity_log_created_at ON admin_activity_log(created_at);
