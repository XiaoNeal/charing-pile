<template>
  <view class="custom-nav-bar" :style="{ 'background-color': bgColor, 'height': navBarHeight + 'px' }">
    <!-- 状态栏占位 -->
    <view :style="{ height: statusBarHeight + 'px' }"></view>

    <view class="nav-content" :style="{ 'height': contentHeight + 'px' }">
      <!-- 返回按钮区域 -->
      <view class="left-btns" v-if="showBack || showHome">
        <!-- 返回按钮 -->
        <view class="back-btn" v-if="showBack" @click="navigateBack"
          :style="{ 'visibility': isFirstPage ? 'hidden' : 'visible' }">
          <uni-icons type="left" size="20" :color="textColor"></uni-icons>
        </view>
        <!-- 首页按钮 -->
        <view class="home-btn" v-if="showHome" @click="goHome">
          <uni-icons type="home" size="20" :color="textColor"></uni-icons>
        </view>
      </view>

      <!-- 添加分界线 -->
      <view class="divider" v-if="showHome && title"></view>

      <!-- 标题 -->
      <view class="title"
        :style="{ 'color': textColor, 'text-align': titleAlign, 'font-size': titleSize + 'px', 'font-weight': titleBold ? 'bold' : 'normal' }">
        <image v-if="showLogo" src="/static/logo.svg" mode="aspectFit" class="logo-icon"></image>
        {{ title }}
      </view>

      <!-- 右侧按钮区域 -->
      <view class="right-btns" v-if="rightBtns.length > 0">
        <view class="right-btn" v-for="(btn, index) in rightBtns" :key="index" @click="handleRightBtnClick(index)">
          <uni-icons :type="btn.type" :size="btn.size || 20" :color="btn.color || textColor"></uni-icons>
        </view>
      </view>

      <!-- 占位元素，用于平衡左侧按钮 -->
      <view class="placeholder" v-if="!showBack && !showHome && rightBtns.length === 0"></view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    // 导航栏标题
    title: { type: String, default: '' },

    // 是否显示logo
    showLogo: { type: Boolean, default: false },

    titleAlign: { type: String, default: 'center' },

    // 是否显示返回按钮
    showBack: { type: Boolean, default: true },

    // 是否显示首页按钮
    showHome: { type: Boolean, default: false },

    // 导航栏背景色
    bgColor: { type: String, default: '#165DFF' },

    // 文字颜色
    textColor: { type: String, default: '#fff' },

    // 标题字体大小
    titleSize: { type: Number, default: 16 },

    // 标题是否加粗
    titleBold: { type: Boolean, default: true },

    isFirstPage: { type: Boolean, default: false },

    // 右侧按钮配置数组
    rightBtns: {
      type: Array,
      default: () => []
      // 每个按钮格式: {type: 'icon类型', size: 20, color: '#fff'}
    },

    // 当前页面路径（用于组件化导航）
    currentPath: { type: String, default: '' },

    // 当前选中的tab索引（用于组件化导航）
    selected: { type: Number, default: 0 }
  },
  emits: ['update:selected'],
  data() {
    return {
      statusBarHeight: 0, // 状态栏高度
      navBarHeight: 0,    // 整个导航栏高度
      contentHeight: 44,  // 导航内容区域高度
      // isFirstPage: false  // 是否为首页
    };
  },
  created() {
    // 获取窗口信息 (替代废弃的getSystemInfoSync)
    try {
      // 优先使用新API
      const windowInfo = wx.getWindowInfo();
      this.statusBarHeight = windowInfo.statusBarHeight || 0;
    } catch (e) {
      // 兼容旧版本
      const systemInfo = uni.getSystemInfoSync();
      this.statusBarHeight = systemInfo.statusBarHeight || 0;
    }

    // 计算导航栏总高度 (状态栏高度 + 内容区域高度)
    this.navBarHeight = this.statusBarHeight + this.contentHeight;

    // 判断是否为首页 (基于页面路径)
    const pages = getCurrentPages();
    // 获取当前页面路径
    const currentPage = pages[pages.length - 1];
    const currentPath = currentPage ? currentPage.route : '';
    // 定义应用入口页面路径 (从pages.json中获取)
    const entryPagePath = 'custom-tab-bar/index';
    // 判断当前页面是否为入口页面
    this.isFirstPage = currentPath === entryPagePath;
  },
  methods: {
    // 返回上一页
    navigateBack() {
      // 获取当前页面路径
      const pages = getCurrentPages();
      const currentPage = pages[pages.length - 1];
      const currentPath = currentPage ? currentPage.route : '';


      console.log('currentPath:', currentPath,this.isFirstPage);
      // 特殊处理充电列表页面（home.vue）
      if (currentPath === 'charging/charging-detail') {
        // 直接跳转到导航首页
        uni.redirectTo({
          url: '/pages/index/index'
        });
      } else if (!this.isFirstPage) {
        uni.navigateBack();
      } else {
        // 如果是首页，可以返回首页或做其他处理
        this.goHome();
      }
    },

    // 直接返回首页
    goHome() {

      uni.redirectTo({
        url: '/pages/index/index'
      });
      return;
      // 获取当前页面路径
      const pages = getCurrentPages();
      const currentPage = pages[pages.length - 1];
      const currentPath = currentPage ? currentPage.route : '';

      // 检查是否已经在charging/index页面
      if (currentPath === 'charging/index') {
        // 如果已经在首页容器中，直接通过事件通知切换到首页内容
        uni.$emit('switchToHome');
      } else {
        // 其他情况，直接跳转到导航首页
        uni.redirectTo({
          url: '/pages/index/index'
        });
      }
    },

    // 右侧按钮点击事件
    handleRightBtnClick(index) {
      this.$emit('rightBtnClick', index);
    }
  }
}
</script>

<style scoped>
.custom-nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
}

.nav-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 15px;
  box-sizing: border-box;
}

/* 修改左侧按钮区域样式 */
.left-btns {
  display: flex;
  align-items: center;
}

/* 修改这部分样式，让两个按钮紧密排列 */
.back-btn,
.home-btn {
  width: 30px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.placeholder {
  width: 44px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.title {
  flex: 1;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0 10px;
  display: flex;
  align-items: center
}

.right-btns {
  display: flex;
  align-items: center;
}

.right-btn {
  width: 44px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-icon {
  width: 28px;
  height: 28px;
  margin-right: 8px;
  vertical-align: middle;
}

/* 分界线样式 */
.divider {
  width: 1px;
  background-color: rgba(0, 0, 0, 0.1);
  height: 20px;
}
</style>