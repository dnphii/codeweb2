-- ==========================================
-- HỆ THỐNG QUẢN LÝ NHÂN VIÊN (EMS)
-- DATABASE SCHEMA (MySQL)
-- ==========================================

-- 1. Tạo Database
CREATE DATABASE IF NOT EXISTS ems_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ems_database;

-- 2. Bảng Phòng Ban (Departments)
CREATE TABLE IF NOT EXISTS departments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Bảng Nhân Viên (Employees)
CREATE TABLE IF NOT EXISTS employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20),
    position VARCHAR(100),
    salary DECIMAL(15, 2),
    department_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 4. Bảng Người Dùng Hệ Thống (Users)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'manager', 'employee') DEFAULT 'employee',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ==========================================
-- DỮ LIỆU MẪU (Dùng cho Báo cáo)
-- ==========================================

-- Thêm phòng ban
INSERT IGNORE INTO departments (name) VALUES 
('Kỹ thuật'), 
('Sản phẩm'), 
('Thiết kế'), 
('Nhân sự'), 
('Kinh doanh');

-- Thêm người dùng (Mật khẩu 'admin123' - trong thực tế sẽ được mã hóa)
INSERT IGNORE INTO users (username, password, role) VALUES 
('admin', 'admin123', 'admin'),
('manager1', '123456', 'manager');

-- Thêm nhân viên mẫu
INSERT IGNORE INTO employees (name, email, phone, position, salary, department_id) VALUES 
('Nguyễn Văn A', 'vana@example.com', '0901234567', 'Software Engineer', 25000000, 1),
('Lê Thị B', 'thib@example.com', '0907654321', 'Product Manager', 30000000, 2),
('Trần Văn C', 'vanc@example.com', '0912345678', 'UI/UX Designer', 22000000, 3),
('Phạm Minh D', 'minhd@example.com', '0987654321', 'HR Specialist', 18000000, 4),
('Hoàng Anh E', 'anhe@example.com', '0966778899', 'DevOps Engineer', 27000000, 1);
