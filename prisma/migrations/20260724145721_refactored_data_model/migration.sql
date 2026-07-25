/*
  Warnings:

  - You are about to drop the column `profileId` on the `File` table. All the data in the column will be lost.
  - You are about to drop the column `profileId` on the `Folder` table. All the data in the column will be lost.
  - Added the required column `dataId` to the `Folder` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "File" DROP CONSTRAINT "File_profileId_fkey";

-- DropForeignKey
ALTER TABLE "Folder" DROP CONSTRAINT "Folder_profileId_fkey";

-- AlterTable
ALTER TABLE "File" DROP COLUMN "profileId",
ADD COLUMN     "dataId" INTEGER;

-- AlterTable
ALTER TABLE "Folder" DROP COLUMN "profileId",
ADD COLUMN     "dataId" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "Data" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,

    CONSTRAINT "Data_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Data_userId_key" ON "Data"("userId");

-- AddForeignKey
ALTER TABLE "Data" ADD CONSTRAINT "Data_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Folder" ADD CONSTRAINT "Folder_dataId_fkey" FOREIGN KEY ("dataId") REFERENCES "Data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "File" ADD CONSTRAINT "File_dataId_fkey" FOREIGN KEY ("dataId") REFERENCES "Data"("id") ON DELETE SET NULL ON UPDATE CASCADE;
