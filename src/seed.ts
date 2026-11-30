import prisma from "./lib/prisma.js";

async function main() {
  await prisma.appointment.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.doctor.deleteMany();

  const doctor1 = await prisma.doctor.create({
    data: {
      name: "Dr. Arun Kumar",
      specialty: "Cardiology",
      email: "arun@hospital.com",
    },
  });

  const doctor2 = await prisma.doctor.create({
    data: {
      name: "Dr. Priya Sharma",
      specialty: "Neurology",
      email: "priya@hospital.com",
    },
  });

  const patient1 = await prisma.patient.create({
    data: {
      name: "Rahul",
      email: "rahul@example.com",
      phone: "9876543210",
      dateOfBirth: new Date("2000-05-15"),
    },
  });

  const patient2 = await prisma.patient.create({
    data: {
      name: "Sneha",
      email: "sneha@example.com",
      phone: "9876543211",
      dateOfBirth: new Date("1998-08-20"),
    },
  });

  await prisma.appointment.create({
    data: {
      appointmentDate: new Date("2027-01-15T10:00:00"),
      patientId: patient1.id,
      doctorId: doctor1.id,
      notes: "Regular checkup",
    },
  });

  await prisma.appointment.create({
    data: {
      appointmentDate: new Date("2027-01-20T11:30:00"),
      patientId: patient2.id,
      doctorId: doctor2.id,
      notes: "Neurology consultation",
    },
  });

  console.log("Seed data created successfully!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
