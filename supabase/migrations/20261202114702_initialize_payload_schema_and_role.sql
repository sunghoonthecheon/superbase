-- A dedicated CMS login; its password is provisioned separately as a secret.
create role portfolio_cms login nosuperuser nocreatedb nocreaterole noinherit nobypassrls;
create schema payload;
revoke all on schema payload from public;
grant usage, create on schema payload to portfolio_cms;
grant connect on database postgres to portfolio_cms;
alter role portfolio_cms set search_path = payload, public;
