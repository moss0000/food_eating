const { shops } = require('../../data/shops');

Page({
  data: {
    currentMeal: 'breakfast',
    currentMealLabel: '早餐',
    currentShop: null,
    currentDish: null,
    showResult: false,
    hasPicked: false,
    centerShiftPx: 190,
    isSelecting: false,
    activeButton: '',
  },

  onLoad() {
    this.mealMap = {
      breakfast: '早餐',
      lunch: '午餐',
      dinner: '晚餐',
    };

    const { windowHeight } = wx.getSystemInfoSync();
    const centerShiftPx = Math.max(120, Math.min(280, Math.round(windowHeight * 0.25)));
    this.setData({ centerShiftPx });

    this.shopData = this.buildShopData(shops);
    this.lastShopId = '';
  },

  onShow() {
    const tabBar = this.getTabBar && this.getTabBar();
    if (tabBar) {
      tabBar.setData({
        value: 'home',
      });
    }
  },

  onMealTap(e) {
    if (this.data.isSelecting) return;
    const meal = e.currentTarget.dataset.meal;
    if (!meal || this.data.currentMeal === meal) return;

    this.setData({
      currentMeal: meal,
      currentMealLabel: this.mealMap[meal],
      currentShop: null,
      currentDish: null,
      showResult: false,
      hasPicked: false,
    });
  },

  onRandomTap() {
    if (this.data.isSelecting) return;
    this.startSelect('shop');
  },

  onShuffleTap() {
    if (this.data.isSelecting || !this.data.showResult) return;
    this.startSelect('dish');
  },

  startSelect(mode) {
    this.setData({
      isSelecting: true,
      hasPicked: true,
    });
    if (mode === 'dish') {
      this.pickRandomDish();
    } else {
      this.pickRandomShop(this.data.currentMeal);
    }
    setTimeout(() => {
      this.setData({ isSelecting: false });
    }, 220);
  },

  pickRandomShop(meal) {
    const mealShops = this.shopData[meal] || [];
    if (!mealShops.length) {
      this.setData({
        currentShop: null,
        currentDish: null,
        showResult: false,
      });
      return;
    }

    let index = Math.floor(Math.random() * mealShops.length);
    const maxTry = mealShops.length * 2;
    let tries = 0;

    while (mealShops.length > 1 && mealShops[index].id === this.lastShopId && tries < maxTry) {
      index = Math.floor(Math.random() * mealShops.length);
      tries += 1;
    }

    const selectedShop = mealShops[index];
    const selectedDish = this.getRandomDishFromShop(selectedShop);
    this.lastShopId = selectedShop.id;

    this.setData({
      currentShop: selectedShop,
      currentDish: selectedDish,
      showResult: true,
      currentMealLabel: this.mealMap[meal],
    });
  },

  pickRandomDish() {
    const { currentShop, currentDish } = this.data;
    if (!currentShop) return;

    const selectedDish = this.getRandomDishFromShop(currentShop, currentDish ? currentDish.id : '');
    if (!selectedDish) return;

    this.setData({
      currentDish: selectedDish,
      showResult: true,
    });
  },

  getRandomDishFromShop(shop, excludeDishId = '') {
    const dishes = shop.dishes || [];
    if (!dishes.length) return null;
    if (dishes.length === 1) return dishes[0];

    let index = Math.floor(Math.random() * dishes.length);
    const maxTry = dishes.length * 2;
    let tries = 0;
    while (dishes[index].id === excludeDishId && tries < maxTry) {
      index = Math.floor(Math.random() * dishes.length);
      tries += 1;
    }
    return dishes[index];
  },

  buildShopData(rawShops) {
    const result = {};
    Object.keys(rawShops).forEach((mealKey) => {
      result[mealKey] = (rawShops[mealKey] || []).map((shop) => {
        if (shop.dishes && shop.dishes.length) return shop;

        const fallbackImages = (shop.images || []).length ? shop.images : ['https://via.placeholder.com/750x420/f0f0f0/999999?text=%E9%A3%9F%E7%89%A9'];
        return {
          ...shop,
          dishes: fallbackImages.map((image, idx) => ({
            id: `${shop.id}-dish-${idx + 1}`,
            name: `推荐菜${idx + 1}`,
            desc: `${shop.name}热门菜品`,
            images: [image],
          })),
        };
      });
    });
    return result;
  },

  onPressIn(e) {
    if (this.data.isSelecting) return;
    const key = e.currentTarget.dataset.btn;
    this.setData({ activeButton: key });
  },

  onPressOut() {
    if (!this.data.activeButton) return;
    this.setData({ activeButton: '' });
  },
});
