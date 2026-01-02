-- AlterTable
ALTER TABLE "users" ADD COLUMN     "influencerExpiresAt" TIMESTAMP(3),
ALTER COLUMN "plan" SET DEFAULT 'beta';
