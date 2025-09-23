
-- Brokerages
CREATE TABLE brokerages (
  brokerage_id TEXT PRIMARY KEY,
  legal_name TEXT NOT NULL,
  doing_business_as TEXT NOT NULL,
  license_number TEXT,
  address_street TEXT,
  address_city TEXT,
  address_state TEXT,
  address_zip TEXT,
  phone TEXT,
  email TEXT,
  city_served TEXT
);

-- Agents
CREATE TABLE agents (
  agent_id TEXT PRIMARY KEY,
  first_name TEXT,
  last_name TEXT,
  full_name TEXT,
  license_number TEXT,
  phone TEXT,
  email TEXT,
  address_street TEXT,
  address_city TEXT,
  address_state TEXT,
  address_zip TEXT,
  brokerage_id TEXT REFERENCES brokerages(brokerage_id)
);

-- Commission Types
CREATE TABLE commission_types (
  commission_plan_id TEXT PRIMARY KEY,
  name TEXT,
  tiers_json JSON NOT NULL, -- store tiers as JSON for flexibility
  flat_adjustment_per_transaction INTEGER,
  notes TEXT
);

-- Agent Commission Assignments
CREATE TABLE agent_commission_assignments (
  agent_id TEXT REFERENCES agents(agent_id),
  commission_plan_id TEXT REFERENCES commission_types(commission_plan_id),
  effective_date DATE,
  notes TEXT,
  PRIMARY KEY (agent_id, commission_plan_id, effective_date)
);

-- Transactions
CREATE TABLE transactions (
  transaction_id TEXT PRIMARY KEY,
  price INTEGER NOT NULL,
  title_company TEXT,
  status TEXT,
  close_date DATE,
  notes TEXT,
  -- Property fields
  property_street TEXT,
  property_city TEXT,
  property_state TEXT,
  property_zip TEXT,
  property_county TEXT,
  legal_description TEXT,
  -- Party names (de-normalized for simplicity)
  seller_name TEXT,
  buyer_name TEXT,
  -- TREC fragment
  trec_json JSON NOT NULL,
  -- Listing agreement fragment
  listing_agreement_json JSON NOT NULL,
  -- Commissions by side
  listing_brokerage_id TEXT REFERENCES brokerages(brokerage_id),
  listing_brokerage_name TEXT,
  listing_agent_id TEXT REFERENCES agents(agent_id),
  listing_agent_name TEXT,
  listing_commission_percent REAL,
  listing_commission_amount REAL,
  buyer_brokerage_id TEXT REFERENCES brokerages(brokerage_id),
  buyer_brokerage_name TEXT,
  buyer_agent_id TEXT REFERENCES agents(agent_id),
  buyer_agent_name TEXT,
  buyer_commission_percent REAL,
  buyer_commission_amount REAL
);
