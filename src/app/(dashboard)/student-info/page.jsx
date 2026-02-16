import { getStudents } from "./actions/studentActions";
import StudentInfoClient from "./StudentInfoClient";

export default async function StudentInfoPage() {
  const students = await getStudents();
  return <StudentInfoClient initialStudents={students} />;
}
