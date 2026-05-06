import axios from "axios";

const API_URL = "https://api.freeapi.app/api/v1/public/randomusers";

export const getUsers = async (page = 1, limit = 10) => {
  const res = await axios.get(API_URL, {
    params: { page, limit },
  });

  return res.data.data.data;
};