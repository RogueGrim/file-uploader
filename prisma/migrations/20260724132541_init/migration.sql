-- DropForeignKey
ALTER TABLE "Files" DROP CONSTRAINT "Files_profileId_fkey";

-- AlterTable
ALTER TABLE "Files" ALTER COLUMN "profileId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Files" ADD CONSTRAINT "Files_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "Profile"("id") ON DELETE SET NULL ON UPDATE CASCADE;
