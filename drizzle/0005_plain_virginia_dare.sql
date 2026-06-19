ALTER TABLE "asc" ALTER COLUMN "updated_at" SET DATA TYPE datetime;--> statement-breakpoint
ALTER TABLE "asc" ALTER COLUMN "updated_at" SET DEFAULT now();