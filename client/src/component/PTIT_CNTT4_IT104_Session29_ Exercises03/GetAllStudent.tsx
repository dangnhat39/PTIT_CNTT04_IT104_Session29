export async function GetAllStudent() {
  try {
    const res = await fetch("http://localhost:8080/student");
    if (!res.ok) throw new Error("Không thể lấy dữ liệu");
    return await res.json();
  } catch (err) {
    console.error("API error:", err);
    return [];
  }
}