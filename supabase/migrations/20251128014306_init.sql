-- CreateTable
CREATE TABLE "profiles" (
    "id" UUID NOT NULL,
    "display_name" VARCHAR(64) NOT NULL,
    "is_admin" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chat_histories" (
    "id" UUID NOT NULL DEFAULT extensions.uuid_generate_v4(),
    "user_id" UUID NOT NULL,
    "label" VARCHAR(128) NOT NULL,
    "chat_app_id" INTEGER,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chat_histories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chat_history_messages" (
    "id" UUID NOT NULL DEFAULT extensions.uuid_generate_v4(),
    "history_id" UUID NOT NULL,
    "io_type" VARCHAR(6) NOT NULL,
    "content" TEXT,
    "full_content" TEXT,
    "finish_reason" TEXT,
    "model_id" INTEGER,
    "model_name" TEXT,
    "usage_metadata" JSONB NOT NULL DEFAULT '{}'::jsonb,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chat_history_messages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notes" (
    "id" SERIAL NOT NULL,
    "user_id" UUID NOT NULL,
    "title" VARCHAR(256) NOT NULL,
    "content" TEXT NOT NULL,
    "tags" JSONB NOT NULL DEFAULT '{}'::jsonb,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "notes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tags" (
    "tag_name" VARCHAR(256) NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tags_pkey" PRIMARY KEY ("tag_name")
);

-- CreateTable
CREATE TABLE "gen_ai_models" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "service_name" VARCHAR(20) NOT NULL,
    "tool" JSONB NOT NULL DEFAULT '{"tools": []}'::jsonb,
    "sort" INTEGER NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "gen_ai_models_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gen_ai_model_settings" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "model_id" INTEGER,
    "oai_max_completion_tokens" INTEGER,
    "oai_is_reasoning" BOOLEAN,
    "oai_reasoning_effort" TEXT,
    "oai_reasoning_summary" TEXT,
    "oai_verbosity" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "gen_ai_model_settings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chat_apps" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "prompt_persona" TEXT NOT NULL,
    "prompt_template" TEXT NOT NULL,
    "is_public" BOOLEAN NOT NULL DEFAULT false,
    "sort" INTEGER NOT NULL,
    "created_by" UUID,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chat_apps_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "chat_histories" ADD CONSTRAINT "chat_histories_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chat_histories" ADD CONSTRAINT "chat_histories_chat_app_id_fkey" FOREIGN KEY ("chat_app_id") REFERENCES "chat_apps"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chat_history_messages" ADD CONSTRAINT "chat_history_messages_history_id_fkey" FOREIGN KEY ("history_id") REFERENCES "chat_histories"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chat_history_messages" ADD CONSTRAINT "chat_history_messages_model_id_fkey" FOREIGN KEY ("model_id") REFERENCES "gen_ai_models"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notes" ADD CONSTRAINT "notes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gen_ai_model_settings" ADD CONSTRAINT "gen_ai_model_settings_model_id_fkey" FOREIGN KEY ("model_id") REFERENCES "gen_ai_models"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chat_apps" ADD CONSTRAINT "chat_apps_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- ==============================
-- RLS Settings
-- ==============================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_histories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_history_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_apps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gen_ai_models ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gen_ai_model_settings ENABLE ROW LEVEL SECURITY;

-- ==============================
-- Triggers and Functions
-- ==============================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY definer SET search_path = ''
AS $func_auth_user_1$
BEGIN
INSERT INTO public.profiles (id, display_name)
VALUES (new.id, new.raw_user_meta_data ->> 'display_name');
RETURN new;
END;
$func_auth_user_1$;

DO $$
BEGIN
IF EXISTS (
	SELECT 1
	FROM pg_class c
	JOIN pg_namespace n ON n.oid = c.relnamespace
	WHERE n.nspname = 'auth'
	AND c.relname = 'users'
) THEN
	EXECUTE 'DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users';
	EXECUTE 'CREATE TRIGGER on_auth_user_created
	AFTER INSERT ON auth.users
	FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user()';
END IF;
END;
$$;