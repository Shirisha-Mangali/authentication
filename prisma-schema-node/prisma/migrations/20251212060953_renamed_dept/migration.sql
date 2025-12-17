-- AlterTable
ALTER TABLE "core"."department" RENAME CONSTRAINT "dept_pkey" TO "department_pkey";

-- RenameIndex
ALTER INDEX "core"."dept_name_key" RENAME TO "department_name_key";
