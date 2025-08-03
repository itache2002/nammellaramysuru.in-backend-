-- Enable pgcrypto extension for UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create events table
CREATE TABLE IF NOT EXISTS public.events (
    id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    event_name   varchar(255)     NOT NULL,
    event_date   date             NOT NULL,
    event_time   time             NOT NULL,
    cost         varchar(50)      NOT NULL,
    event_image  varchar(255)     NOT NULL,
    location     varchar(255)     NOT NULL,
    contact      jsonb            NOT NULL,   -- e.g. {"phone": "...", "whatsapp": "..."}
    created_at   timestamptz      NOT NULL DEFAULT now(),
    active       boolean          NOT NULL DEFAULT true,
    priority     boolean          NOT NULL DEFAULT false,
    tags         text[]                     -- optional array of tags
);

-- Optional indexes for performance
CREATE INDEX IF NOT EXISTS events_date_idx ON public.events (event_date);
CREATE INDEX IF NOT EXISTS events_active_idx ON public.events (active);






-- Enable pgcrypto extension for UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create users table
CREATE TABLE IF NOT EXISTS public.users (
    id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name       varchar(255)     NOT NULL,
    email      varchar(255)     NOT NULL UNIQUE,
    phone      varchar(20),
    interest   text[],                  -- optional array of interests
    image      varchar(255),
    password   varchar(255)     NOT NULL,
    created_at timestamptz      NOT NULL DEFAULT now()
);

-- Optional index for faster login lookup
CREATE INDEX IF NOT EXISTS users_email_idx ON public.users (email);
