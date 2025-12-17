//server.js
import express from "express";
import prisma from "./prismaClient.js";
import practiceQueries from "./controllers/practice.js";
import filterQueries from "./controllers/filter.js";
import pracQueries from "./controllers/prac.js";
import authRoutes from './routes/auth.routes.js';
import {authenticate} from "./middlewares/auth.middleware.js";
import dotenv from "dotenv";
import { authorizeRoles } from "./middlewares/role.middleware.js";
import doctorRoutes from "./routes/doctor.routes.js";
import patientRoutes from "./routes/patient.routes.js";

dotenv.config();
console.log(process.env.JWT_SECRET);

const app = express();
app.use(express.json());

app.get("/", (req, res) => res.send("OK"));
app.use("/auth",authRoutes);
app.use(authenticate);

app.use("/p",authenticate, practiceQueries);
app.use('/f',filterQueries);
app.use('/q',pracQueries);
// app.use("/patient", patientRoutes);
// app.use("/appointments", appointmentRoutes);
// app.use("/labtests", labTestRoutes);
// app.use("/medicines", medicineRoutes);

app.use("/doctors", doctorRoutes);
app.use("/patient", patientRoutes);
app.listen(3000, () => console.log("Server running on "));





//////implement pagination, pg no,pg size 







/*
function getData(data){
    return data.length;
}
app.get("/doctor",async(req,res)=>{
    const r=await prisma.doctor.findMany({})
    const c=getData(r);
    res.json({"patient_count": c});
})



// app.get("/doctor",async(req,res)=>{
//     const r=await prisma.doctor.findUnique({
//         where:{id:Number(req.id)},
//         includes:{
//             patient
//         }
//     })
//     res.json(r);
// })

// app.get("/doctor",async(req,res)=>{
//     const r=await prisma.doctor.count({
//         where:{id:1}
//     })
//     console.log(r);
//     res.send(r);
// })



app.post("/doctor", async (req, res) => {
  const doctor = await prisma.doctor.create({
    data: req.body,
  })
  res.json(doctor)
})






app.post("/patient", async (req, res) => {
  const patient = await prisma.patient.create({
    data: req.body,
  })
  res.json(patient)
})

app.get("/patients", async (req, res) => {
  const patients = await prisma.patient.findMany({
    include: {
      doctor: true,
    },
  })
  res.json(patients)
})

app.get("/doctor/:id", async (req, res) => {
  const doctor = await prisma.doctor.findUnique({
    where: { id: Number(req.params.id) },
    include: {
      patients: true,
    },
  })
  res.json(doctor)
})

app.get("/patient/:id/appointments", async (req, res) => {
  const data = await prisma.patient.findUnique({
    where: { id: Number(req.params.id) },
    include: {
      appointments: {
        include: { doctor: true },
      }
    },
  })
  res.json(data)
})


app.get("/patient/:id/labtests", async (req, res) => {
  const tests = await prisma.labTest.findMany({
    where: { patientId: Number(req.params.id) },
    include: {
      patient: true,
    },
  })
  res.json(tests)
})


app.get("/medicines", async (req, res) => {
  const meds = await prisma.medicine.findMany()
  res.json(meds)
})


app.get("/patient/:id/summary", async (req, res) => {
  const data = await prisma.patient.findUnique({
    where: { id: Number(req.params.id) },
    include: {
      doctor: true,
      appointments: true,
      labTests: true,
    }
  })
  res.json(data)
})
*/