const config = require('./config');
function request(path, options = {}) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: config.BASE_URL + path, method: options.method || 'GET',
      data: options.data || {}, timeout: config.REQUEST_TIMEOUT,
      header: Object.assign({ 'content-type': 'application/json' }, options.headers || {}),
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) resolve(res.data);
        else {
          const err = new Error((res.data && res.data.message) || 'Une erreur est survenue.');
          err.statusCode = res.statusCode; err.payload = res.data; reject(err);
        }
      },
      fail(err) { reject(new Error(err.errMsg || 'Connexion impossible. Vérifiez votre réseau.')); }
    });
  });
}
function unwrap(payload) { return payload && payload.data !== undefined ? payload.data : payload; }
module.exports = {
  categories: () => request('/categories').then(unwrap),
  products: params => request('/products' + (params && Object.keys(params).length ? '?' + Object.keys(params).filter(k => params[k] !== '' && params[k] != null).map(k => encodeURIComponent(k)+'='+encodeURIComponent(params[k])).join('&') : '')).then(p => ({ data: unwrap(p), meta: p.meta || null })),
  product: id => request('/products/' + encodeURIComponent(id)).then(unwrap),
  createOrder: body => request('/orders', { method: 'POST', data: body, headers: { 'X-Msisdn': require('./config').MSISDN } }).then(unwrap),
  orders: () => request('/orders', { headers: { 'X-Msisdn': config.MSISDN } }).then(unwrap),
  order: id => request('/orders/' + encodeURIComponent(id), { headers: { 'X-Msisdn': config.MSISDN } }).then(unwrap)
};
