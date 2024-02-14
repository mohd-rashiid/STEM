import { useParams } from 'react-router';

import StudentCertificateList from 'src/pages/Admin/studentCertificate/Student-Certificate-list';

import StudentExamList from './Student-Exam-List';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function StudentSingleView() {
  const params = useParams();
  const studentId = params.id;
  console.log(studentId);
  return (
    <>
      <StudentExamList studentId={studentId} />
      <div style={{ marginTop: '5rem' }}>
        <StudentCertificateList studentId={studentId} />
      </div>
    </>
  );
}
