const KEYS = { cart: 'atelier_cart_v1', favorites: 'atelier_favorites_v1', pending: 'atelier_pending_order_v1' };
function read(key, fallback) { try { const value = wx.getStorageSync(key); return value === '' || value == null ? fallback : value; } catch (e) { return fallback; } }
function write(key, value) { wx.setStorageSync(key, value); }
module.exports = {
  getCart: () => read(KEYS.cart, []), setCart: value => write(KEYS.cart, value),
  getFavorites: () => read(KEYS.favorites, []), setFavorites: value => write(KEYS.favorites, value),
  getPending: () => read(KEYS.pending, null), setPending: value => write(KEYS.pending, value),
  clearPending: () => wx.removeStorageSync(KEYS.pending)
};
