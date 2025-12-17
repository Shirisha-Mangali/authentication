import prisma from "../prismaClient.js";

export const createDoctor = async (req, res) => {
  try {
    const { name, departmentId } = req.body;

    if (!name || !departmentId) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const doctor = await prisma.doctor.create({
      data: {
        name,
        departmentId,
      },
    });
    console.log(doctor);
    res.status(201).json({
      message: "Doctor created successfully",
      doctor,
    });
  } catch (err) {
    console.error("Error creating doctor:", err); // Log actual error
    res.status(500).json({ message: "Server error" });
  }
};


/*{
  "name": "Dr Smith",
  "departmentId": 7
}
*/