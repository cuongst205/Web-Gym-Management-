const API_BASE_URL = 'http://localhost:8080/api';

/**
 * Hàm gọi API chung cho toàn bộ dự án
 * Tự động thêm header Content-Type và xử lý JSON (trong tương lai kết hợp JWT token).
 * @param {string} endpoint - Endpoint (VD: '/users', '/products')
 * @param {object} options - Fetch options (method, body, ...)
 */
export async function fetchApi(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  // Nếu có JWT token lưu ở localStorage thì tự động gắn vào Header. (Có thể dùng sau)
  const token = localStorage.getItem('token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  // Nếu response ko OK thì văng lỗi hiển thị báo lỗi mạng
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `API error: ${response.status}`);
  }

  // Response 204 No Content lúc Xóa (Delete) thường không có json
  if (response.status === 204) {
    return null; 
  }

  return response.json();
}
