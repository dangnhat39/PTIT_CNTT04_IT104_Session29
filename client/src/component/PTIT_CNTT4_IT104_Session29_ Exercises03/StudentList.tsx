import React, { useEffect, useState } from "react";
import { GetAllStudent } from "./GetAllStudent";

type Student = {
  id: number;
  student_name: string;
  email: string;
  address: string;
  phone: string;
  status: boolean;
  create_at: string;
};

export default function StudentList() {
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    (async () => {
      const data = await GetAllStudent();
      setStudents(data);
    })();
  }, []);

  return (
    <div>
      <h2>Danh sách học sinh</h2>
      <ul>
        {students.map((item) => (
          <li key={item.id}>
            {item.student_name} - {item.email} - {item.address} -{" "}
            {item.status ? "Đang học" : "Nghỉ học"} - {item.create_at}
          </li>
        ))}
      </ul>
    </div>
  );
}
