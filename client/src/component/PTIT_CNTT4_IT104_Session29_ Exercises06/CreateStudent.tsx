export async function createStudent() {
    const newStudent = {
        student_name: "hehe",
        email: "hehe@gmail.com",
        address: "Nam Định",
        phone: "123456789",
        create_at: "090909",
        status: true,
    };

    try {
        const res = await fetch("http://localhost:8080/student", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newStudent),
        });

        if (!res.ok) {
            throw new Error(`Lỗi khi thêm sinh viên: ${res.status}`);
        }

        return await res.json();
    } catch (err: any) {
        console.error("API error:", err.message);
        return null;
    }
}
