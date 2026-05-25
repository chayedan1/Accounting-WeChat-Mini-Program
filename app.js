App({
  onLaunch() {
    // 初始化本地存储
    if (!wx.getStorageSync('bills')) {
      wx.setStorageSync('bills', []);
    }
    // 初始化分类
    if (!wx.getStorageSync('categories')) {
      const defaultCategories = {
        expense: [
          { name: '餐饮', icon: '🍱' },
          { name: '购物', icon: '🛒' },
          { name: '交通', icon: '🚌' },
          { name: '居住', icon: '🏠' },
          { name: '娱乐', icon: '🎮' },
          { name: '医疗', icon: '🏥' },
          { name: '教育', icon: '📚' }
        ],
        income: [
          { name: '工资', icon: '💼' },
          { name: '理财', icon: '📈' },
          { name: '兼职', icon: '💰' },
          { name: '礼金', icon: '🧧' },
          { name: '其他', icon: '➕' }
        ]
      };
      wx.setStorageSync('categories', defaultCategories);
    }

    // 检查登录状态
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.globalData.userInfo = userInfo;
      this.globalData.isLoggedIn = true;
    }

    // 检查主题设置
    const theme = wx.getStorageSync('theme') || 'light';
    this.globalData.theme = theme;
  },
  globalData: {
    userInfo: null,
    isLoggedIn: false,
    theme: 'light'
  }
})
