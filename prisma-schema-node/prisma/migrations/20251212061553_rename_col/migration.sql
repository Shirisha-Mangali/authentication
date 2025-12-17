/*
  Warnings:

  - You are about to drop the column `name` on the `department` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[deptName]` on the table `department` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `deptName` to the `department` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
-- DROP INDEX "core"."department_name_key";

-- -- AlterTable
-- ALTER TABLE "core"."department" DROP COLUMN "name",
-- ADD COLUMN     "deptName" TEXT NOT NULL;

-- -- CreateIndex
-- CREATE UNIQUE INDEX "department_deptName_key" ON "core"."department"("deptName");


ALTER table "core"."department" RENAME COLUMN "name" to "deptName";