import prisma from "../lib/prisma.js";

// Create a doctor
export async function createDoctor(data: {
  name: string;
  specialty: string;
  email: string;
}) {
  return prisma.doctor.create({ data });
}

// Read one doctor
export async function getDoctor(id: number) {
  const doctor = await prisma.doctor.findUnique({
    where: { id },
  });

  if (doctor === null) {
    throw new Error("Doctor not found");
  }

  return doctor;
}

// List doctors by specialty
export async function listDoctorsBySpecialty(specialty: string) {
  return prisma.doctor.findMany({
    where: {
      specialty: { contains: specialty },
    },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      specialty: true,
      email: true,
    },
  });
}

// Delete a doctor
export async function deleteDoctor(id: number) {
  // Deleting doctors with appointments may fail due to ON DELETE RESTRICT.
  return prisma.doctor.delete({
    where: { id },
  });
}