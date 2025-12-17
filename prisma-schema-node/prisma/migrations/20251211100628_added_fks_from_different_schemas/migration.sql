-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "lab";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "pharmacy";

-- CreateTable
CREATE TABLE "pharmacy"."medicine" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "stock" INTEGER NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "medicine_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "lab"."lab_test" (
    "id" SERIAL NOT NULL,
    "patientId" INTEGER NOT NULL,
    "type" TEXT NOT NULL,
    "result" TEXT,
    "takenAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "lab_test_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "lab"."lab_test" ADD CONSTRAINT "lab_test_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "hsptl"."patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
