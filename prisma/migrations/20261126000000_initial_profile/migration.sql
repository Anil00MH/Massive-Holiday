CREATE TYPE "public"."user_role" AS ENUM (
    'MASTER_ADMIN',
    'OPERATIONS_ADMIN',
    'EMPLOYEE'
);

CREATE TYPE "public"."account_status" AS ENUM (
    'ACTIVE',
    'SUSPENDED'
);

CREATE TABLE "public"."profiles" (
    "id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "full_name" TEXT NOT NULL,
    "role" "public"."user_role" NOT NULL DEFAULT 'EMPLOYEE',
    "status" "public"."account_status" NOT NULL DEFAULT 'ACTIVE',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "profiles_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "profiles_id_fkey"
        FOREIGN KEY ("id") REFERENCES "auth"."users"("id")
        ON DELETE CASCADE ON UPDATE CASCADE
);

ALTER TABLE "public"."profiles" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."profiles" FROM anon, authenticated;

CREATE FUNCTION "public"."is_master_admin"()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM "public"."profiles" AS p
        WHERE p."id" = (SELECT auth.uid())
          AND p."role" = 'MASTER_ADMIN'::"public"."user_role"
          AND p."status" = 'ACTIVE'::"public"."account_status"
    );
$$;

REVOKE ALL ON FUNCTION "public"."is_master_admin"() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION "public"."is_master_admin"() TO authenticated;

GRANT SELECT ON TABLE "public"."profiles" TO authenticated;
GRANT ALL ON TABLE "public"."profiles" TO service_role;

CREATE POLICY "profiles_select_own_or_master_admin"
    ON "public"."profiles"
    FOR SELECT
    TO authenticated
    USING (
        "id" = (SELECT auth.uid())
        OR (SELECT "public"."is_master_admin"())
    );

CREATE FUNCTION "public"."set_updated_at"()
RETURNS TRIGGER
LANGUAGE PLPGSQL
SET search_path = ''
AS $$
BEGIN
    NEW."updated_at" = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$;

CREATE TRIGGER "profiles_set_updated_at"
    BEFORE UPDATE ON "public"."profiles"
    FOR EACH ROW
    EXECUTE FUNCTION "public"."set_updated_at"();
