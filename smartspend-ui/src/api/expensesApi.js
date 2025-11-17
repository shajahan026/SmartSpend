import api from "./axiosClient";

export const getExpenses = async () => {
  const response = await api.get("/expenses");
  return response.data;
};

export const createExpense = async (expense) => {
  const response = await api.post("/expenses", expense);
  return response.data;
};
