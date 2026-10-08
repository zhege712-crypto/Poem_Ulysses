-- ONE TIME ONLY. D1 executes this file atomically. Freeze BOTH Workers first.
-- Export the entire D1 database, run identity-migrate.mjs check, and follow
-- docs/partner-identities.md. Do not rerun the older migrations.
PRAGMA defer_foreign_keys = ON;
CREATE TABLE partner_identity_migrations (version TEXT PRIMARY KEY, applied_at TEXT NOT NULL);
INSERT INTO partner_identity_migrations VALUES ('2026-10-identities', strftime('%Y-%m-%dT%H:%M:%fZ','now'));
CREATE TABLE partner_identity_assertions (ok INTEGER NOT NULL CHECK(ok=1));
INSERT INTO partner_identity_assertions SELECT CASE WHEN
  (SELECT count(*) FROM pragma_foreign_key_check)=0 AND
  (SELECT count(*) FROM partners WHERE google_sub IS NULL OR google_sub='')=0 AND
  NOT EXISTS (SELECT 1 FROM (
    SELECT "table",on_delete FROM pragma_foreign_key_list('partner_sessions') UNION ALL
    SELECT "table",on_delete FROM pragma_foreign_key_list('partner_works') UNION ALL
    SELECT "table",on_delete FROM pragma_foreign_key_list('partner_poems') UNION ALL
    SELECT "table",on_delete FROM pragma_foreign_key_list('partner_revisions')
  ) WHERE "table"='partners' AND on_delete NOT IN ('NO ACTION','RESTRICT')) AND
  NOT EXISTS (SELECT 1 FROM sqlite_master WHERE tbl_name='partners' AND
    (type='trigger' OR (type='index' AND sql IS NOT NULL AND name NOT IN ('partners_author','partners_status'))))
  THEN 1 ELSE 0 END;
-- This private snapshot is retained until the operator has verified the export.
CREATE TABLE partner_identity_legacy_backup AS SELECT * FROM partners;
CREATE TABLE partners_identity_new (
  id TEXT PRIMARY KEY,
  google_sub TEXT UNIQUE, -- legacy value only; new identities never write this column
  email TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new','pending','approving','active','rejected','suspended')),
  author_id TEXT NOT NULL DEFAULT '',
  desired_name TEXT NOT NULL DEFAULT '',
  application_note TEXT NOT NULL DEFAULT '',
  reviewer_note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  applied_at TEXT NOT NULL DEFAULT ''
);
INSERT INTO partners_identity_new SELECT * FROM partners;
-- Do not rename the old parent: child FKs must continue to reference partners.
DROP TABLE partners;
ALTER TABLE partners_identity_new RENAME TO partners;
CREATE UNIQUE INDEX partners_author ON partners(author_id) WHERE author_id != '';
CREATE INDEX partners_status ON partners(status, applied_at);
CREATE TABLE partner_identities (
  id TEXT PRIMARY KEY,
  partner_id TEXT NOT NULL REFERENCES partners(id),
  provider TEXT NOT NULL CHECK(provider IN ('google','microsoft')),
  issuer TEXT NOT NULL,
  subject TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  UNIQUE(provider,issuer,subject)
);
CREATE INDEX partner_identities_owner ON partner_identities(partner_id);
INSERT INTO partner_identities(id,partner_id,provider,issuer,subject,email,created_at)
  SELECT 'legacy-google-'||id,id,'google','https://accounts.google.com',google_sub,email,created_at FROM partners;
ALTER TABLE partner_sessions ADD COLUMN identity_id TEXT REFERENCES partner_identities(id) ON DELETE SET NULL;
UPDATE partner_sessions SET identity_id='legacy-google-'||partner_id;
CREATE TABLE partner_identity_oauth (
  state_hash TEXT PRIMARY KEY,
  provider TEXT NOT NULL CHECK(provider IN ('google','microsoft')),
  nonce TEXT NOT NULL,
  verifier TEXT NOT NULL,
  purpose TEXT NOT NULL CHECK(purpose IN ('login','reauth','bind')),
  partner_id TEXT NOT NULL DEFAULT '',
  session_hash TEXT NOT NULL DEFAULT '',
  source_identity TEXT NOT NULL DEFAULT '',
  action TEXT NOT NULL DEFAULT '',
  target_provider TEXT NOT NULL DEFAULT '',
  target_identity TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);
CREATE INDEX partner_identity_oauth_expiry ON partner_identity_oauth(expires_at);
INSERT INTO partner_identity_assertions SELECT CASE WHEN
  NOT EXISTS (SELECT * FROM partner_identity_legacy_backup EXCEPT SELECT * FROM partners) AND
  NOT EXISTS (SELECT * FROM partners EXCEPT SELECT * FROM partner_identity_legacy_backup) AND
  (SELECT count(*) FROM partners)=(SELECT count(*) FROM partner_identities) AND
  NOT EXISTS (SELECT 1 FROM partners p LEFT JOIN partner_identities i ON i.partner_id=p.id
    WHERE i.provider!='google' OR i.subject!=p.google_sub OR i.email!=p.email OR i.id IS NULL) AND
  (SELECT count(*) FROM pragma_foreign_key_check)=0
  THEN 1 ELSE 0 END;
DROP TABLE partner_identity_assertions;
PRAGMA defer_foreign_keys = OFF;
