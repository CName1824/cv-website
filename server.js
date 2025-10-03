const express = require("express");
const app = express();
const PORT = 3000;

// dùng thư mục public cho css, ảnh
app.use(express.static("public"));

// set ejs làm view engine
app.set("view engine", "ejs");

// route chính
app.get("/", (req, res) => {
    const data = {
        name: "Nguyễn Văn A",
        title: "Web Developer",
        about: "Sinh viên CNTT, yêu thích lập trình web và phát triển phần mềm.",
        skills: ["HTML", "CSS", "JavaScript", "Node.js", "React"],
        experience: [
            {
                company: "Công ty ABC",
                role: "Thực tập sinh Web",
                time: "06/2024 - 09/2024",
                description: "Phát triển giao diện web và tối ưu hiệu suất."
            }
        ],
        education: [
            {
                school: "ĐH Khoa học Huế",
                degree: "Cử nhân CNTT - CN phần mềm",
                year: "2021 - 2025"
            }
        ],
        contact: {
            email: "abc@gmail.com",
            phone: "0123 456 789",
            github: "https://github.com/username"
        }
    };
    res.render("index", { data });
});

app.listen(PORT, () => {
    console.log(`Server chạy tại http://localhost:${PORT}`);
});
