
const BASE_URL = 'http://localhost:3000/api'; 

export const fetchOpinions = async () => {
  const response = await fetch(`${BASE_URL}/opinions`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include', 
  });

  // Đọc JSON một lần duy nhất ở đây
  const data = await response.json();

  if (!response.ok) {
    // Trả về object lỗi từ data đã đọc
    throw { message: data.message || "データ取得に失敗しました", status: response.status };
  }

  // Trả về data cho Component
  return data;
};