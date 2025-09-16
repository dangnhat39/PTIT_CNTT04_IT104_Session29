mport React, { useEffect, useState } from "react";
import { getStudentById } from "./studentService";

type Student = {
  id: number;
  student_name: string;
  email: string;
  address: string;
  phone: string;
  status: boolean;
  create_at: string;
};

export default function Ex05() {
  const [student, setStudent] = useState<Student | null>(null);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    (async () => {
      const data = await getStudentById(5);
      if (data) {
        setStudent(data);
      } else {
        setError("Không tìm thấy sinh viên");
      }
    })();
  }, []);

  return (
    <div>
      <h2>Thông tin sinh viên</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {student && (
        <ul>
          <li>Tên: {student.student_name}</li>
          <li>Email: {student.email}</li>
          <li>Địa chỉ: {student.address}</li>
          <li>Điện thoại: {student.phone}</li>
          <li>Trạng thái: {student.status ? "Đang học" : "Nghỉ học"}</li>
          <li>Ngày tạo: {student.create_at}</li>
        </ul>
      )}
    </div>
  );
}