 //import { PrismaClient } from "@prisma/client/extension";
 // use the same client
// import { PrismaClient } from "@prisma/client";
import prisma from "../prismaClient.js"; 
//  prisma = new PrismaClient();


// import { PrismaClient } from '@prisma/client'; // use extension entry point
// const prisma = new PrismaClient({ adapter: { provider: 'postgresql' } });

// import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient(); 


async function main() {
  //depts
  const departments =await prisma.dept.createMany({
    data:[
      {deptName:"Cardiology"},
      {deptName:"orthopedics"},
      {deptName:"nueorology"},
      {deptName:"pediatrics"}
    ],
    skipDuplicates: true,
  })

  const allDepts=await prisma.dept.findMany();

  //doctors
  const doctorData=[];
  for(let i=1;i<=50;i++){
    doctorData.push({
      name:`Dotor ${i}`,
      departmentId:allDepts[i%allDepts.length].id,
    })
  }
  await prisma.doctor.createMany({ data: doctorData });
const allDoctors = await prisma.doctor.findMany();

  //const allDoctors=await prisma.doctor.findMany();

  //patients
  const patientData=[];
  for(let i=1;i<=200;i++){
    patientData.push({
      name:`Patient ${i}`,
      doctorId: allDoctors[i%allDoctors.length].id,
    })
  }
  await prisma.patient.createMany({data:patientData});
 const allPatients = await prisma.patient.findMany();

  //appointments

  const appointmentsData=[];
  for(let i=0;i<=200;i++){
    const p=allPatients[i%allPatients.length];
    const d=allDoctors[i%allDoctors.length];
    appointmentsData.push({
      doctorId: d.id,
      patientId:p.id,
      date:new Date(2025,Math.floor(Math.random()*12),Math.floor(Math.random() * 28) + 1),
    })
  }
  await prisma.appointment.createMany({data:appointmentsData});
  // 5. Create Medicines
  const medicines = [
    { name: "Paracetamol", stock: 200, price: 30 },
    { name: "Amoxicillin", stock: 150, price: 120 },
    { name: "Ibuprofen", stock: 100, price: 50 },
    { name: "Metformin", stock: 80, price: 200 },
    { name: "Omeprazole", stock: 60, price: 180 },
  ];

  await prisma.medicine.createMany({ data: medicines });

  // 6. Create LabTests
  const labTestTypes = ["Blood Test", "X-Ray", "MRI", "Urine Test"];
  const labTestsData = [];

  for (let i = 0; i < 100; i++) {
    const patient = allPatients[i % allPatients.length];
    labTestsData.push({
      patientId: patient.id,
      type: labTestTypes[i % labTestTypes.length],
      result: Math.random() > 0.5 ? "Normal" : "Abnormal",
    });
  }

  await prisma.labTest.createMany({ data: labTestsData });

  console.log("Seed completed");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());


