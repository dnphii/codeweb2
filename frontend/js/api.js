/**
 * EMS Pro - Shared API Service
 * Handles communication between Frontend and Backend
 */

const API_BASE_URL = 'http://localhost:3000/api';

const ApiService = {
    // 0. Xác thực (Authentication)
    login: async (username, password) => {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Lỗi hệ thống');
            return data;
        } catch (error) {
            console.error('Lỗi đăng nhập:', error);
            throw error;
        }
    },

    // 1. Nhân viên (Employees)
    getEmployees: async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/employees`);
            return await response.json();
        } catch (error) {
            console.error('Lỗi khi lấy danh sách nhân viên:', error);
            throw error;
        }
    },

    getEmployeeById: async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/employees/${id}`);
            return await response.json();
        } catch (error) {
            console.error('Lỗi khi lấy chi tiết nhân viên:', error);
            throw error;
        }
    },

    createEmployee: async (employeeData) => {
        try {
            const response = await fetch(`${API_BASE_URL}/employees`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(employeeData)
            });
            return await response.json();
        } catch (error) {
            console.error('Lỗi khi thêm nhân viên:', error);
            throw error;
        }
    },

    updateEmployee: async (id, employeeData) => {
        try {
            const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(employeeData)
            });
            return await response.json();
        } catch (error) {
            console.error('Lỗi khi cập nhật nhân viên:', error);
            throw error;
        }
    },

    deleteEmployee: async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
                method: 'DELETE'
            });
            return await response.json();
        } catch (error) {
            console.error('Lỗi khi xóa nhân viên:', error);
            throw error;
        }
    },
    getStats: async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/stats`);
            return await response.json();
        } catch (error) {
            console.error('Lỗi khi lấy thống kê:', error);
            throw error;
        }
    },

    getPayroll: async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/payroll`);
            return await response.json();
        } catch (error) {
            console.error('Lỗi khi lấy bảng lương:', error);
            throw error;
        }
    },
};

// Export to window object for use in HTML files
window.ApiService = ApiService;