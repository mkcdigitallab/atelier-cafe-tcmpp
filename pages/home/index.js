const api=require('../../utils/api'); const shop=require('../../utils/shop');
Page({
 data:{loading:true,categories:[],best:[],error:''},
 onShow(){this.load();},
 onPullDownRefresh(){this.load().finally(()=>wx.stopPullDownRefresh());},
 load(){this.setData({loading:true,error:''});return Promise.all([api.categories(),api.products({sort:'popular',limit:6})]).then(([categories,best])=>this.setData({categories:Array.isArray(categories)?categories:categories.items||[],best:best.data||[],loading:false})).catch(e=>this.setData({loading:false,error:e.message}));},
 openProduct(e){wx.navigateTo({url:'/pages/product/index?id='+e.currentTarget.dataset.id});},
 openCategory(e){wx.navigateTo({url:'/pages/catalog/index?category='+e.currentTarget.dataset.slug});},
 money(v){return shop.money(v);}
});
