-- DropForeignKey
ALTER TABLE "hsptl"."appointment" DROP CONSTRAINT "appointment_patientId_fkey";

-- DropForeignKey
ALTER TABLE "lab"."lab_test" DROP CONSTRAINT "lab_test_patientId_fkey";

-- AddForeignKey
ALTER TABLE "hsptl"."appointment" ADD CONSTRAINT "appointment_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "hsptl"."patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lab"."lab_test" ADD CONSTRAINT "lab_test_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "hsptl"."patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;
