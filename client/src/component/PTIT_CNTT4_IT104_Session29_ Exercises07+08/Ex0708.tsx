import axios from "axios";
import React, { useEffect, useState } from "react";

type Student = {
  id: number;
  student_name: string;
  address: string;
  phone: string;
  created_at: string;
  status: boolean;
};

export default function Ex0708() {
  const [students, setStudents] = useState<Student[]>([]);
  const [form, setForm] = useState<Omit<Student, "id">>({
    student_name: "",
    address: "",
    phone: "",
    created_at: new Date().toISOString().split("T")[0],
    status: true,
  });

  const getData = async () => {
    const res = await axios.get("http://localhost:8080/student");
    setStudents(res.data);
  };

  const addNewStudent = async () => {
    if (!form.student_name.trim()) return;
    const res = await axios.post("http://localhost:8080/student", form);
    setStudents([...students, res.data]);
    setForm({ ...form, student_name: "", address: "", phone: "", status: true });
  };

  const deleteStudent = async (id: number) => {
    await axios.delete(`http://localhost:8080/student/${id}`);
    setStudents(students.filter((s) => s.id !== id));
  };

  const updateStudent = async (student: Student) => {
    const newName = prompt("Nhập tên mới:", student.student_name);
    if (!newName?.trim()) return;
    const res = await axios.patch(`http://localhost:8080/student/${student.id}`, {
      student_name: newName,
    });
    setStudents(students.map((s) => (s.id === res.data.id ? res.data : s)));
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <h1>Danh sách sinh viên</h1>
      <div>
        <input
          type="text"
          placeholder="Tên sinh viên"
          value={form.student_name}
          onChange={(e) => setForm({ ...form, student_name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Địa chỉ"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
        <input
          type="text"
          placeholder="Số điện thoại"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <label>
          <input
            type="checkbox"
            checked={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.checked })}
          />
          Đang hoạt động
        </label>
        <button onClick={addNewStudent}>Thêm sinh viên</button>
      </div>

      <ul>
        {students.map((s) => (
          <li key={s.id}>
            {s.student_name} - {s.address} - {s.phone} - {s.created_at} -{" "}
            {s.status ? "Hoạt động" : "Không hoạt động"}
            <br />
            <button onClick={() => deleteStudent(s.id)}>Xoá</button>
            <button onClick={() => updateStudent(s)}>Sửa tên</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
