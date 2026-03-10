<template>
  <view class="custom-tab-bar">
    <view class="tab-bar-item" v-for="(item, index) in list" :key="index"
      :class="{ active: selected === index }"
      @click="switchTab(index)">
      <view v-if="index !== 1" class="icon-wrapper">
        <text>{{ item.text }}</text>
      </view>
      <view v-else class="scan-btn">
        <text class="btn-text">{{ item.text }}</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'custom-tab-bar',
  props: {
    selected: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      list: [
        {
          pagePath: 'charging/home',
          text: '首页'
        },
        {
          pagePath: 'charging/scan',
          text: '码上充电'
        },
        {
          pagePath: 'charging/my',
          text: '我'
        }
      ]
    }
  },
  methods: {
    switchTab(index) {
      if (index === this.selected) return
      const item = this.list[index]
      uni.switchTab({
        url: `/${item.pagePath}`
      })
    }
  }
}
</script>

<style scoped>
.custom-tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 120rpx;
  background-color: #ffffff;
  border-top: 1rpx solid #e5e5e5;
  display: flex;
  align-items: center;
  justify-content: space-around;
  z-index: 999;
}

.tab-bar-item {
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.icon-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #666666;
}

.tab-bar-item.active .icon-wrapper {
  color: #1677ff;
}

.scan-btn {
  width: 140rpx;
  height: 140rpx;
  background-color: #1677ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 50rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.btn-text {
  color: #ffffff;
  font-size: 24rpx;
  font-weight: bold;
}
</style>