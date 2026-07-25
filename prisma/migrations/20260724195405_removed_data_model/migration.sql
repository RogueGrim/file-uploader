/*
  Warnings:

  - You are about to drop the column `dataId` on the `File` table. All the data in the column will be lost.
  - You are about to drop the column `uploaded_at` on the `File` table. All the data in the column will be lost.
  - You are about to drop the column `dataId` on the `Folder` table. All the data in the column will be lost.
  - You are about to drop the `Data` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `userId` to the `File` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Folder` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Data" DROP CONSTRAINT "Data_userId_fkey";

-- DropForeignKey
ALTER TABLE "File" DROP CONSTRAINT "File_dataId_fkey";

-- DropForeignKey
ALTER TABLE "Folder" DROP CONSTRAINT "Folder_dataId_fkey";

-- AlterTable
ALTER TABLE "File" DROP COLUMN "dataId",
DROP COLUMN "uploaded_at",
ADD COLUMN     "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "userId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Folder" DROP COLUMN "dataId",
ADD COLUMN     "userId" INTEGER NOT NULL;

-- DropTable
DROP TABLE "Data";

-- AddForeignKey
ALTER TABLE "Folder" ADD CONSTRAINT "Folder_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "File" ADD CONSTRAINT "File_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
