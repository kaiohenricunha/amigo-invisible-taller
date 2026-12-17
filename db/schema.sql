CREATE TABLE IF NOT EXISTS groups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  budget_amount numeric(12, 2) NOT NULL CHECK (budget_amount > 0),
  currency text NOT NULL CHECK (currency IN ('ARS', 'USD', 'BRL')),
  exchange_date date NOT NULL,
  invite_token text NOT NULL UNIQUE,
  admin_token text NOT NULL UNIQUE,
  drawn_at timestamptz
);

CREATE TABLE IF NOT EXISTS participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id uuid NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  name text NOT NULL,
  wishlist text NOT NULL DEFAULT '',
  dislikes text NOT NULL DEFAULT '',
  token text NOT NULL UNIQUE,
  UNIQUE (group_id, name)
);

CREATE TABLE IF NOT EXISTS matches (
  group_id uuid NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  giver_id uuid NOT NULL REFERENCES participants(id) ON DELETE CASCADE,
  receiver_id uuid NOT NULL REFERENCES participants(id) ON DELETE CASCADE,
  PRIMARY KEY (group_id, giver_id),
  UNIQUE (group_id, receiver_id),
  CHECK (giver_id <> receiver_id)
);

ALTER TABLE groups ADD COLUMN IF NOT EXISTS organizer_name text NOT NULL DEFAULT '';

ALTER TABLE participants ADD COLUMN IF NOT EXISTS gift_ideas jsonb;
