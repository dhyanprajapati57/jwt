import api from "./axiosInstance";

//login
export const loginUser = async (data) => {
  const response = await api.post("/auth/login", data);

  console.log("FULL LOGIN RESPONSE:", response.data);

  return response.data;
};


//logout
export const logoutUser = async () => {
  const token = localStorage.getItem("token");

  const response = await api.post("/auth/logout", {
    accessToken: token,
  });

  localStorage.removeItem("token");

  return response.data;
};
//Get all countries
export const getCountries = () => {
  return api.get("/country/list");
};

//Delete country
export const deleteCountry = (id) => {
  return api.delete(`/country/delete/${id}`);
};

//Update country
export const updateCountry = (id, data) => {
  return api.patch(`/country/update/${id}`, data);
};

//Add country
export const addCountry = (data) => {
  return api.post("/country/add", data);
};
