/**
 * 店铺数据配置（可直接替换为你的真实数据，后续也可迁移到云数据库）。
 * 图片请使用你有版权或已获授权的素材，不要使用未经授权的网络图片。
 * 示例真实地址格式：https://example.com/img/food1.jpg
 */
const shops = {
  breakfast: [
    {
      id: 'bf-1',
      name: '晨光豆浆铺',
      desc: '主打现磨豆浆和手工油条，出餐快，适合通勤早饭。',
      images: [
        'https://via.placeholder.com/750x420/fef3c7/7c2d12?text=%E6%97%A9%E9%A4%901',
        'https://via.placeholder.com/750x420/ffedd5/7c2d12?text=%E6%97%A9%E9%A4%902',
        'https://via.placeholder.com/750x420/fef9c3/7c2d12?text=%E6%97%A9%E9%A4%903',
      ],
    },
    {
      id: 'bf-2',
      name: '轻食能量站',
      desc: '全麦三明治搭配水果杯，清爽不腻，开启元气一天。',
      images: [
        'https://via.placeholder.com/750x420/d1fae5/065f46?text=%E8%BD%BB%E9%A3%9F1',
        'https://via.placeholder.com/750x420/a7f3d0/065f46?text=%E8%BD%BB%E9%A3%9F2',
        'https://via.placeholder.com/750x420/ecfccb/365314?text=%E8%BD%BB%E9%A3%9F3',
      ],
    },
    {
      id: 'bf-3',
      name: '老街汤粉馆',
      desc: '热腾腾骨汤粉，口味地道，适合想吃点热乎的早晨。',
      images: [
        'https://via.placeholder.com/750x420/fee2e2/7f1d1d?text=%E6%B1%A4%E7%B2%891',
        'https://via.placeholder.com/750x420/fecaca/7f1d1d?text=%E6%B1%A4%E7%B2%892',
      ],
    },
  ],
  lunch: [
    {
      id: 'lu-1',
      name: '午餐门店 1',
      desc: '使用你提供的第 1 家门店菜单图。点击“随机选一家”会在午餐门店间切换。',
      dishes: [
        {
          id: 'lu-1-dish-1',
          name: '门店 1 菜单',
          desc: '导入自外链菜单图 1',
          images: ['https://img.remit.ee/api/file/BQACAgUAAyEGAASHRsPbAAETuJdp8LVNxu47k2pEKfwf2MVxQOOadgACySUAAgYIiVcChkdHmlKUnjsE.png'],
        },
      ],
    },
    {
      id: 'lu-2',
      name: '午餐门店 2',
      desc: '使用你提供的第 2 家门店菜单图。点击“随机选一家”会在午餐门店间切换。',
      dishes: [
        {
          id: 'lu-2-dish-1',
          name: '门店 2 菜单',
          desc: '导入自外链菜单图 2',
          images: ['https://img.remit.ee/api/file/BQACAgUAAyEGAASHRsPbAAETuJhp8LWFxPfBCsC2t34hJfH-ec_s7gACyiUAAgYIiVcy6rObLYD1czsE.png'],
        },
      ],
    },
  ],
  dinner: [
    {
      id: 'di-1',
      name: '深夜食堂面屋',
      desc: '豚骨拉面和炸物组合，暖胃又满足。',
      images: [
        'https://via.placeholder.com/750x420/e9d5ff/4c1d95?text=%E6%99%9A%E9%A4%901',
        'https://via.placeholder.com/750x420/ddd6fe/4c1d95?text=%E6%99%9A%E9%A4%902',
        'https://via.placeholder.com/750x420/c4b5fd/4c1d95?text=%E6%99%9A%E9%A4%903',
      ],
    },
    {
      id: 'di-2',
      name: '炭烤小馆',
      desc: '烤鸡翅和烤蔬菜是热门搭配，晚餐氛围感拉满。',
      images: [
        'https://via.placeholder.com/750x420/ffedd5/7c2d12?text=%E7%82%AD%E7%83%A41',
        'https://via.placeholder.com/750x420/fed7aa/7c2d12?text=%E7%82%AD%E7%83%A42',
      ],
    },
    {
      id: 'di-3',
      name: '番茄锅物',
      desc: '酸甜番茄汤底配牛肉卷，适合两人或多人聚餐。',
      images: [
        'https://via.placeholder.com/750x420/fecaca/7f1d1d?text=%E9%94%85%E7%89%A91',
        'https://via.placeholder.com/750x420/fca5a5/7f1d1d?text=%E9%94%85%E7%89%A92',
      ],
    },
  ],
};

module.exports = {
  shops,
};
