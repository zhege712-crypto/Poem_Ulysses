-- Emergency rollback only within a frozen migration window, before identity use.
-- All assertions must pass; otherwise preserve backups and fix forward.
PRAGMA defer_foreign_keys = ON;
CREATE TABLE partner_identity_rollback_assertions (ok INTEGER NOT NULL CHECK(ok=1));
INSERT INTO partner_identity_rollback_assertions SELECT CASE WHEN
  (SELECT count(*) FROM partner_identity_migrations WHERE version='2026-10-identities')=1 AND
  NOT EXISTS (SELECT * FROM partner_identity_legacy_backup EXCEPT SELECT * FROM partners) AND
  NOT EXISTS (SELECT * FROM partners EXCEPT SELECT * FROM partner_identity_legacy_backup) AND
  (SELECT count(*) FROM partners)=(SELECT count(*) FROM partner_identities) AND
  NOT EXISTS (SELECT 1 FROM partner_identities i LEFT JOIN partners p ON p.id=i.partner_id
    WHERE p.id IS NULL OR i.id!='legacy-google-'||p.id OR i.provider!='google' OR
    i.issuer!='https://accounts.google.com' OR i.subject!=p.google_sub OR i.email!=p.email) AND
  (SELECT count(*) FROM partner_identity_oauth)=0 AND
  (SELECT count(*) FROM pragma_foreign_key_check)=0
  THEN 1 ELSE 0 END;
ALTER TABLE partner_sessions DROP COLUMN identity_id;
DROP TABLE partner_identity_oauth;
DROP TABLE partner_identities;
CREATE TABLE partners_identity_rollback (
  id TEXT PRIMARY KEY,
  google_sub TEXT NOT NULL UNIQUE,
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
INSERT INTO partners_identity_rollback SELECT * FROM partners;
DROP TABLE partners;
ALTER TABLE partners_identity_rollback RENAME TO partners;
CREATE UNIQUE INDEX partners_author ON partners(author_id) WHERE author_id != '';
CREATE INDEX partners_status ON partners(status, applied_at);
INSERT INTO partner_identity_rollback_assertions SELECT CASE WHEN
  NOT EXISTS (SELECT * FROM partner_identity_legacy_backup EXCEPT SELECT * FROM partners) AND
  NOT EXISTS (SELECT * FROM partners EXCEPT SELECT * FROM partner_identity_legacy_backup) AND
  (SELECT count(*) FROM pragma_foreign_key_check)=0 THEN 1 ELSE 0 END;
DROP TABLE partner_identity_migrations;
DROP TABLE partner_identity_legacy_backup;
DROP TABLE partner_identity_rollback_assertions;
PRAGMA defer_foreign_keys = OFF;
