
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // รับค่าจากช่องกรอกข้อมูล
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        // ตรวจสอบว่ากรอกข้อมูลครบหรือไม่
        if (
            name === "" ||
            email === "" ||
            phone === "" ||
            subject === "" ||
            message === ""
        ) {
            alert("กรุณากรอกข้อมูลให้ครบทุกช่อง");
            return;
        }

        // ตรวจสอบรูปแบบอีเมล
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("กรุณากรอกอีเมลให้ถูกต้อง");
            return;
        }

        // แสดงข้อความเมื่อกรอกข้อมูลครบ
        alert("ส่งข้อความเสร็จสิ้น ขอบคุณที่ติดต่อค่ะ ");

        // ล้างข้อมูลในฟอร์ม
        contactForm.reset();

    });

}
