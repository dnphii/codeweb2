module.exports = (db) => {
    const express = require('express');
    const router = express.Router();

    // 1. Lấy tất cả nhân viên
    router.get('/', (req, res) => {
        const query = `
            SELECT e.*, d.name as department_name 
            FROM employees e 
            LEFT JOIN departments d ON e.department_id = d.id
            ORDER BY e.id DESC
        `;
        db.all(query, [], (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(rows);
        });
    });

    // 2. Lấy chi tiết một nhân viên
    router.get('/:id', (req, res) => {
        const query = 'SELECT * FROM employees WHERE id = ?';
        db.get(query, [req.params.id], (err, row) => {
            if (err) return res.status(500).json({ error: err.message });
            if (!row) return res.status(404).json({ message: 'Không tìm thấy nhân viên' });
            res.json(row);
        });
    });

    // 3. Thêm nhân viên mới
    router.post('/', (req, res) => {
        const { name, email, phone, position, salary, department_id } = req.body;
        const query = 'INSERT INTO employees (name, email, phone, position, salary, department_id) VALUES (?, ?, ?, ?, ?, ?)';
        db.run(query, [name, email, phone, position, salary, department_id], function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Thêm nhân viên thành công', id: this.lastID });
        });
    });

    // 4. Cập nhật nhân viên
    router.put('/:id', (req, res) => {
        const { name, email, phone, position, salary, department_id } = req.body;
        const query = 'UPDATE employees SET name=?, email=?, phone=?, position=?, salary=?, department_id=? WHERE id=?';
        db.run(query, [name, email, phone, position, salary, department_id, req.params.id], function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Cập nhật thành công' });
        });
    });

    // 5. Xóa nhân viên
    router.delete('/:id', (req, res) => {
        const query = 'DELETE FROM employees WHERE id = ?';
        db.run(query, [req.params.id], function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Xóa nhân viên thành công' });
        });
    });

    return router;
};