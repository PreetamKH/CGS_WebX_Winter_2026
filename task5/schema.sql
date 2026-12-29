CREATE TABLE IF NOT EXISTS expenses (
    id serial PRIMARY KEY,
    title text NOT NULL,
    amount numeric(12, 2) NOT NULL CHECK (amount > 0),
    category text NOT NULL,
    date date NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
);