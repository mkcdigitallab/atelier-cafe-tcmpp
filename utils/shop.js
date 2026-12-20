const storage = require('./storage');
function ids() { return storage.getCart().map(x => x.productId); }
function add(productId, quantity = 1) { const cart=storage.getCart(); const item=cart.find(x=>String(x.productId)===String(productId)); if(item)item.quantity=Math.min(99,item.quantity+quantity);else cart.push({productId:Number(productId),quantity}); storage.setCart(cart); }
function change(productId, quantity) { let cart=storage.getCart(); if(quantity<=0)cart=cart.filter(x=>String(x.productId)!==String(productId));else cart=cart.map(x=>String(x.productId)===String(productId)?Object.assign({},x,{quantity:Math.min(99,quantity)}):x); storage.setCart(cart); }
function toggleFavorite(id) { let list=storage.getFavorites(); const exists=list.some(x=>String(x)===String(id)); list=exists?list.filter(x=>String(x)!==String(id)):list.concat(Number(id)); storage.setFavorites(list); return !exists; }
function money(value) { return Number(value||0).toLocaleString('fr-FR').replace(/\u202f/g,' ') + ' FCFA'; }
module.exports={ids,add,change,toggleFavorite,money};
