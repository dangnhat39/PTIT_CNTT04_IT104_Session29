export async function getStudentById(id: number) {
  try {
    const res = await fetch(`http://localhost:8080/student/${id}`);
    if (!res.ok) {
      if (res.status === 404) throw new Error("Không tìm thấy dữ liệu");
      throw new Error("Lỗi khi gọi API");
    }
    return await res.json();
  } catch (err: any) {
    console.error("API error:", err.message);
    return null;
  }
}