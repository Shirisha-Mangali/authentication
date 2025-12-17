import prisma from "../prismaClient.js";

export const getMyProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const patient = await prisma.patient.findUnique({
      where: { id: userId },
      include: {
        doctor: true,
        appointments: true,
        labTests: true,
      },
    });

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.json(patient);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
