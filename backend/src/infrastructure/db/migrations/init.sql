CREATE TABLE routes (
  id SERIAL PRIMARY KEY,
  route_id TEXT UNIQUE NOT NULL,
  vessel_type TEXT NOT NULL,
  fuel_type TEXT NOT NULL,
  year INT NOT NULL,
  ghg_intensity DOUBLE PRECISION NOT NULL,
  fuel_consumption_t DOUBLE PRECISION NOT NULL,
  distance_km DOUBLE PRECISION,
  total_emissions_t DOUBLE PRECISION,
  is_baseline BOOLEAN DEFAULT FALSE
);

CREATE TABLE ship_compliance (
  id SERIAL PRIMARY KEY,
  ship_id TEXT NOT NULL,
  year INT NOT NULL,
  cb_gco2eq DOUBLE PRECISION NOT NULL,
  cb_tonnes DOUBLE PRECISION NOT NULL,
  snapshot_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE bank_entries (
  id SERIAL PRIMARY KEY,
  ship_id TEXT NOT NULL,
  year INT NOT NULL,
  amount_tonnes DOUBLE PRECISION NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE pools (
  id SERIAL PRIMARY KEY,
  year INT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE pool_members (
  id SERIAL PRIMARY KEY,
  pool_id INT REFERENCES pools(id),
  ship_id TEXT NOT NULL,
  cb_before DOUBLE PRECISION NOT NULL,
  cb_after DOUBLE PRECISION NOT NULL
);
