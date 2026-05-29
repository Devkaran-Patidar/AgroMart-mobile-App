import { api } from "./api";

// 1. Authentication & User Profile APIs
export const authAPI = {
  // POST /api/token/
  getToken: async (credentials) => {
    const res = await api.post("/api/token/", credentials);
    return res.data;
  },

  // POST /api/token/refresh/
  refreshToken: async (refreshPayload) => {
    const res = await api.post("/api/token/refresh/", refreshPayload);
    return res.data;
  },

  // POST /api/user/register/
  register: async (userData) => {
    const res = await api.post("/api/user/register/", userData);
    return res.data;
  },

  // POST /api/user/login/
  login: async (credentials) => {
    const res = await api.post("/api/user/login/", credentials);
    return res.data;
  },

  // GET /api/user/profile/int:user_id/
  getProfile: async (userId) => {
    const res = await api.get(`/api/user/profile/${userId}/`);
    return res.data;
  },

  // POST /api/user/forgot-password/
  forgotPassword: async (emailPayload) => {
    const res = await api.post("/api/user/forgot-password/", emailPayload);
    return res.data;
  },

  // POST /api/user/reset-password/<uid>/<token>/
  resetPassword: async (uid, token, passwordPayload) => {
    const res = await api.post(`/api/user/reset-password/${uid}/${token}/`, passwordPayload);
    return res.data;
  },
};

// 2. Farmer Dashboard & Management APIs
export const farmerAPI = {
  // POST /api/farmer/addproduct/
  addProduct: async (productData) => {
    const res = await api.post("/api/farmer/addproduct/", productData);
    return res.data;
  },

  // PUT /api/farmer/editproduct/<id>/
  editProduct: async (productId, productData) => {
    const res = await api.put(`/api/farmer/editproduct/${productId}/`, productData);
    return res.data;
  },

  // DELETE /api/farmer/deleteproduct/<id>/
  deleteProduct: async (productId) => {
    const res = await api.delete(`/api/farmer/deleteproduct/${productId}/`);
    return res.data;
  },

  // GET /api/farmer/myproduct/
  getMyProducts: async () => {
    const res = await api.get("/api/farmer/myproduct/");
    return res.data;
  },

  // GET /api/farmer/orders/
  getOrders: async () => {
    const res = await api.get("/api/farmer/orders/");
    return res.data;
  },

  // GET /api/farmer/orders/int:order_id/
  getOrderDetails: async (orderId) => {
    const res = await api.get(`/api/farmer/orders/${orderId}/`);
    return res.data;
  },

  // GET /api/farmer/myorders/
  getMyOrders: async () => {
    const res = await api.get("/api/farmer/myorders/");
    return res.data;
  },

  // PATCH /api/farmer/order-item/int:item_id/deliver/
  deliverOrderItem: async (itemId) => {
    const res = await api.patch(`/api/farmer/order-item/${itemId}/deliver/`);
    return res.data;
  },

  // GET /api/farmer/earning/
  getEarnings: async () => {
    const res = await api.get("/api/farmer/earning/");
    return res.data;
  },

  // GET /api/farmer/topbuyers/
  getTopBuyers: async () => {
    const res = await api.get("/api/farmer/topbuyers/");
    return res.data;
  },

  // GET /api/farmer/product/int:product_id/
  getProductDetails: async (productId) => {
    const res = await api.get(`/api/farmer/product/${productId}/`);
    return res.data;
  },

  // GET /api/farmer/visitstore/int:farmer_id/
  visitStore: async (farmerId) => {
    const res = await api.get(`/api/farmer/visitstore/${farmerId}/`);
    return res.data;
  },
};

// 3. Buyer Marketplace & Cart APIs
export const buyerAPI = {
  // GET /api/farmer/allproducts/
  getAllProducts: async () => {
    const res = await api.get("/api/farmer/allproducts/");
    return res.data;
  },

  // POST /api/farmer/add-to-cart/
  addToCart: async (cartItemData) => {
    const res = await api.post("/api/farmer/add-to-cart/", cartItemData);
    return res.data;
  },

  // GET /api/farmer/view-cart/
  viewCart: async () => {
    const res = await api.get("/api/farmer/view-cart/");
    return res.data;
  },

  // PUT /api/farmer/update-cart/int:item_id/
  updateCart: async (itemId, cartItemData) => {
    const res = await api.put(`/api/farmer/update-cart/${itemId}/`, cartItemData);
    return res.data;
  },

  // DELETE /api/farmer/remove-cart/int:item_id/
  removeCart: async (itemId) => {
    const res = await api.delete(`/api/farmer/remove-cart/${itemId}/`);
    return res.data;
  },

  // POST /api/farmer/create-order/
  createOrder: async (orderData) => {
    const res = await api.post("/api/farmer/create-order/", orderData);
    return res.data;
  },

  // POST /api/farmer/buy-now/
  buyNow: async (buyNowData) => {
    const res = await api.post("/api/farmer/buy-now/", buyNowData);
    return res.data;
  },
};

// 4. Artificial Intelligence & Contact APIs
export const generalAPI = {
  // POST /api/contactapp/contact/
  submitContact: async (contactData) => {
    const res = await api.post("/api/contactapp/contact/", contactData);
    return res.data;
  },

  // POST /api/ai/chatboat/
  chatBot: async (messageData) => {
    const res = await api.post("/api/ai/chatboat/", messageData);
    return res.data;
  },
};
