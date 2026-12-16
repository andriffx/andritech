\getenv app_user DATABASE_APP_USER
\getenv app_password DATABASE_APP_PASSWORD
\getenv app_db POSTGRES_DB
BEGIN;
CREATE ROLE :"app_user" LOGIN PASSWORD :'app_password';
ALTER DATABASE :"app_db" OWNER TO :"app_user";
COMMIT;
