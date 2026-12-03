ALTER TABLE runs ADD COLUMN lang TEXT NOT NULL DEFAULT 'en' CHECK(lang IN ('en','zh'));
