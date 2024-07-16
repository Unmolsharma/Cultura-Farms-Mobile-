import axios from "axios";

const API_URL = "https://cultura-backend.onrender.com";

const verfiyToken = async (token: string) => {
  try {
    const res = await axios.get(`${API_URL}/user/verify-token`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (res?.status === 200) {
      return true;
    }
    return false;
  } catch (e) {
    return false;
  }
};

export default verfiyToken;
