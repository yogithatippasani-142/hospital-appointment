import prisma from "./prisma.js";

// Book an appointment
export async function bookAppointment(
  patientId: number,
  doctorId: number,
  appointmentDate: Date,
  notes?: string
) {
  return prisma.appointment.create({
    data: {
      appointmentDate,
      notes: notes ?? null,
      patient: {
        connect: { id: patientId },
      },
      doctor: {
        connect: { id: doctorId },
      },
    },
    include: {
      patient: {
        select: {
          name: true,
          email: true,
        },
      },
      doctor: {
        select: {
          name: true,
          specialty: true,
        },
      },
    },
  });
}

// Get appointment with full details
export async function getAppointmentFull(id: number) {
  const appointment = await prisma.appointment.findUnique({
    where: { id },
    include: {
      patient: true,
      doctor: true,
    },
  });

  if (appointment === null) {
    throw new Error("Appointment not found");
  }

  return appointment;
}

// Get upcoming appointments for a doctor
export async function getDoctorUpcomingAppointments(doctorId: number) {
  return prisma.appointment.findMany({
    where: {
      doctorId,
      appointmentDate: {
        gte: new Date(),
      },
      status: "scheduled",
    },
    include: {
      patient: {
        select: {
          name: true,
          phone: true,
        },
      },
    },
    orderBy: {
      appointmentDate: "asc",
    },
  });
}

// Update appointment status
export async function setAppointmentStatus(
  id: number,
  status: "scheduled" | "completed" | "cancelled"
) {
  return prisma.appointment.update({
    where: { id },
    data: { status },
  });
}

// Cancel all scheduled appointments for a patient
export async function cancelAllPatientAppointments(patientId: number) {
  return prisma.appointment.updateMany({
    where: {
      patientId,
      status: "scheduled",
    },
    data: {
      status: "cancelled",
    },
  });
}

// Delete an appointment
export async function deleteAppointment(id: number) {
  return prisma.appointment.delete({
    where: { id },
  });
}