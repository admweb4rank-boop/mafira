-- prisma/fix_ownership.sql
-- Execute este script como superuser (postgres) ou com um usuário que tenha privilégios para ALTER OWNER / GRANT.
-- Uso recomendado:
--   sudo -u postgres psql -f prisma/fix_ownership.sql
-- OU (com DATABASE_URL apropriada):
--   DATABASE_URL="postgresql://postgres:...@host:port/db" psql "$DATABASE_URL" -f prisma/fix_ownership.sql

-- 1) garantir que o schema public pertence ao usuário 'mafira'
ALTER SCHEMA public OWNER TO mafira;

-- 2) conceder privilégios essenciais ao role 'mafira'
GRANT USAGE ON SCHEMA public TO mafira;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO mafira;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO mafira;

-- 3) ajustar privilégios futuros para objetos criados no schema public
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO mafira;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO mafira;

-- 4) (opcional) transferir ownership de tipos/enums/tables específicos para 'mafira'
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_type WHERE typname = 'userrole') THEN
    EXECUTE 'ALTER TYPE "UserRole" OWNER TO mafira';
  END IF;
  IF EXISTS (SELECT 1 FROM pg_type WHERE typname = 'orderstatus') THEN
    EXECUTE 'ALTER TYPE "OrderStatus" OWNER TO mafira';
  END IF;
  IF EXISTS (SELECT 1 FROM pg_type WHERE typname = 'paymentstatus') THEN
    EXECUTE 'ALTER TYPE "PaymentStatus" OWNER TO mafira';
  END IF;
  IF EXISTS (SELECT 1 FROM pg_type WHERE typname = 'coupontype') THEN
    EXECUTE 'ALTER TYPE "CouponType" OWNER TO mafira';
  END IF;
END$$;

-- 5) opcional: reassign/replicate objetos pertencentes a outro role (precisa ser executado por superuser)
-- REASSIGN OWNED BY other_user TO mafira;

-- Observação: se os objetos ainda estiverem com permissões insuficientes, execute o comando acima como superuser.
-- Fim do script.
