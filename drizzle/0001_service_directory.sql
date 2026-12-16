CREATE TABLE "directory_service" (
	"id" text PRIMARY KEY NOT NULL,
	"order" serial NOT NULL,
	"content" jsonb NOT NULL,
	"published" boolean DEFAULT false NOT NULL
);
