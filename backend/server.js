const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Kết nối SQLite
const dbPath = path.resolve(__dirname, 'ems.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Lỗi kết nối SQLite:', err.message);
    } else {
        console.log('Kết nối SQLite thành công! (ems.db)');
        
        db.serialize(() => {
            // Bảng Users cho Đăng nhập
            db.run(`CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE,
                password TEXT
            )`);
            db.run(`INSERT OR IGNORE INTO users (id, username, password) VALUES (1, 'admin', 'admin123')`);

            // Bảng Phòng ban
            db.run(`CREATE TABLE IF NOT EXISTS departments (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT
            )`);
            db.run(`INSERT OR IGNORE INTO departments (id, name) VALUES (1, 'Kỹ thuật'), (2, 'Sản phẩm'), (3, 'Thiết kế'), (4, 'Nhân sự')`);

            // Bảng Nhân viên
            db.run(`CREATE TABLE IF NOT EXISTS employees (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT,
                email TEXT,
                phone TEXT,
                position TEXT,
                salary TEXT,
                department_id INTEGER,
                FOREIGN KEY(department_id) REFERENCES departments(id)
            )`);

            // Tự động thêm 20 nhân viên nếu bảng trống
            db.get("SELECT COUNT(*) AS count FROM employees", (err, row) => {
                if (row && row.count === 0) {
                    console.log('Đang khởi tạo 20 nhân viên mẫu...');
                    const stmt = db.prepare('INSERT INTO employees (name, email, phone, position, salary, department_id) VALUES (?, ?, ?, ?, ?, ?)');
                    
                    const sampleEmployees = [
                        ['Nguyễn Văn A', 'nva@gmail.com', '0912345671', 'Software Engineer', '25000000', 1],
                        ['Lê Thị B', 'ltb@gmail.com', '0912345672', 'Product Manager', '30000000', 2],
                        ['Trần Văn C', 'tvc@gmail.com', '0912345673', 'UI/UX Designer', '20000000', 3],
                        ['Phạm Thị D', 'ptd@gmail.com', '0912345674', 'HR Specialist', '15000000', 4],
                        ['Hoàng Văn E', 'hve@gmail.com', '0912345675', 'Backend Developer', '26000000', 1],
                        ['Ngô Thị F', 'ntf@gmail.com', '0912345676', 'Business Analyst', '22000000', 2],
                        ['Vũ Văn G', 'vvg@gmail.com', '0912345677', 'Graphic Designer', '18000000', 3],
                        ['Đặng Thị H', 'dth@gmail.com', '0912345678', 'Recruiter', '16000000', 4],
                        ['Bùi Văn I', 'bvi@gmail.com', '0912345679', 'DevOps Engineer', '28000000', 1],
                        ['Đỗ Thị K', 'dtk@gmail.com', '0912345680', 'Scrum Master', '27000000', 2],
                        ['Hồ Văn L', 'hvl@gmail.com', '0912345681', 'Frontend Developer', '24000000', 1],
                        ['Dương Thị M', 'dtm@gmail.com', '0912345682', 'Marketing Executive', '17000000', 2],
                        ['Lý Văn N', 'lvn@gmail.com', '0912345683', 'Motion Designer', '21000000', 3],
                        ['Đào Thị O', 'dto@gmail.com', '0912345684', 'HR Manager', '35000000', 4],
                        ['Đoàn Văn P', 'dvp@gmail.com', '0912345685', 'System Admin', '23000000', 1],
                        ['Trương Thị Q', 'ttq@gmail.com', '0912345686', 'Data Analyst', '25000000', 2],
                        ['Lâm Văn R', 'lvr@gmail.com', '0912345687', '3D Artist', '22000000', 3],
                        ['Phùng Thị S', 'pts@gmail.com', '0912345688', 'C&B Specialist', '18000000', 4],
                        ['Mai Văn T', 'mvt@gmail.com', '0912345689', 'QA Engineer', '20000000', 1],
                        ['Tô Thị U', 'ttu@gmail.com', '0912345690', 'Product Owner', '32000000', 2]
                    ];

                    sampleEmployees.forEach(emp => stmt.run(emp));
                    stmt.finalize();
                    console.log('Khởi tạo dữ liệu thành công!');
                }
            });
        });
    }
});

// API Đăng nhập
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    db.get('SELECT id, username FROM users WHERE username = ? AND password = ?', [username, password], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(401).json({ message: 'Sai tên đăng nhập hoặc mật khẩu!' });
        res.json({ message: 'Đăng nhập thành công', user: row });
    });
});

// API Thống kê cho Dashboard
app.get('/api/stats', (req, res) => {
    // Đếm tổng số nhân viên
    db.get('SELECT COUNT(*) as total_employees FROM employees', [], (err, empRow) => {
        if (err) return res.status(500).json({ error: err.message });
        
        // Đếm tổng số phòng ban
        db.get('SELECT COUNT(*) as total_departments FROM departments', [], (err, depRow) => {
            if (err) return res.status(500).json({ error: err.message });
            
            // Trả về JSON chứa cả 2 số liệu
            res.json({
                total_employees: empRow.total_employees,
                total_departments: depRow.total_departments
            });
        });
    });
});

// API Lấy danh sách Bảng lương
app.get('/api/payroll', (req, res) => {
    const query = `
        SELECT e.id, e.name, e.position, e.salary, d.name as department_name 
        FROM employees e 
        LEFT JOIN departments d ON e.department_id = d.id
        ORDER BY e.id DESC
    `;
    db.all(query, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        
        // Mô phỏng tính toán lương (Gross to Net)
        const payrollData = rows.map(emp => {
            const baseSalary = Number(emp.salary) || 0;
            const allowance = baseSalary * 0.1; // Phụ cấp 10%
            const tax = baseSalary * 0.05;      // Thuế/Khấu trừ 5%
            const netSalary = baseSalary + allowance - tax; // Thực lãnh
            
            return {
                ...emp,
                baseSalary,
                allowance,
                tax,
                netSalary
            };
        });
        
        res.json(payrollData);
    });
});

// Import Routes Nhân viên
const employeeRoutes = require('./routes/employee.routes')(db);
app.use('/api/employees', employeeRoutes);

app.get('/', (req, res) => {
    res.json({ message: "Chào mừng đến với EMS API (SQLite)" });
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});