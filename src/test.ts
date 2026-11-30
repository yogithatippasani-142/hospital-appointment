import prisma from "./lib/prisma.js";
import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from "./lib/patients.js";
import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from "./lib/doctors.js";
import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from "./lib/appointment.js";

async function main() {
  console.log("=== HOSPITAL API CRUD TEST ===");

  // PATIENT TESTS
  const patient = await createPatient({
    name: "Test Patient",
    email: "test.patient@example.com",
    phone: "9999999999",
  });
  console.log("1. Patient created:", patient.name);

  const fetchedPatient = await getPatient(patient.id);
  console.log("2. Patient fetched:", fetchedPatient.name);

  const searchedPatients = await searchPatients("Test");
  console.log("3. Patient search:", searchedPatients.length, "result(s)");

  await updatePatientPhone(patient.id, "8888888888");
  console.log("4. Patient phone updated");

  // DOCTOR TESTS
  const doctor = await createDoctor({
    name: "Dr. Test",
    specialty: "Cardiology",
    email: "test.doctor@example.com",
  });
  console.log("5. Doctor created:", doctor.name);

  const fetchedDoctor = await getDoctor(doctor.id);
  console.log("6. Doctor fetched:", fetchedDoctor.name);

  const doctors = await listDoctorsBySpecialty("Cardiology");
  console.log("7. Specialty search:", doctors.length, "doctor(s)");

  // APPOINTMENT TESTS
  const appointment = await bookAppointment(
    patient.id,
    doctor.id,
    new Date("2027-02-15T10:00:00"),
    "Test appointment"
  );
  console.log("8. Appointment booked:", appointment.id);

  const fullAppointment = await getAppointmentFull(appointment.id);
  console.log("9. Appointment details:", fullAppointment.patient.name);

  const upcoming = await getDoctorUpcomingAppointments(doctor.id);
  console.log("10. Upcoming appointments:", upcoming.length);

  await setAppointmentStatus(appointment.id, "completed");
  console.log("11. Appointment status updated");

  const secondAppointment = await bookAppointment(
    patient.id,
    doctor.id,
    new Date("2027-02-20T11:00:00"),
    "Cancellation test"
  );

  const cancelled = await cancelAllPatientAppointments(patient.id);
  console.log("12. Cancelled appointments:", cancelled.count);

  await deleteAppointment(secondAppointment.id);
  console.log("13. Appointment deleted");

  // CLEANUP
  await deleteAppointment(appointment.id);
  await deletePatient(patient.id);
  await deleteDoctor(doctor.id);
  console.log("14. Test data cleaned up");

  console.log("=== ALL TESTS COMPLETED ===");
}

main()
  .catch((error) => {
    console.error("TEST FAILED:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

