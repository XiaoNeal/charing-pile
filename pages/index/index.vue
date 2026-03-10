<template>
  <view class="container">
    <!-- 动态加载对应组件页面 -->
    <view v-if="selected === 0" class="page-content">
      <ChargeIndex></ChargeIndex>
    </view>
    <view v-else-if="selected === 1" class="page-content">
      <ChargeScan :selected="selected" @update:selected="selected = $event"></ChargeScan>
    </view>
    <view v-else-if="selected === 2" class="page-content">
      <ChargeMy :selected="selected" @update:selected="selected = $event"></ChargeMy>
    </view>



    <!-- 自定义tabBar - 扫码界面不显示 -->
    <view v-if="selected !== 1" class="custom-tab-bar">
      <view class="tab-bar-item" v-for="(item, index) in tabList" :key="index" :class="{ active: selected === index }"
        :data-index="index" @click="switchTab">
        <view v-if="index !== 1" class="icon-wrapper">
          <image :src="selected === index ? item.selectedIcon : item.icon" class="tab-icon" mode="aspectFit"></image>
          <text>{{ item.text }}</text>
        </view>
        <view v-else @click.stop="switchTabByIndex(index)">
          <image src="/static/充电button.svg" class="scan-btn-img" mode="aspectFit"></image>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import ChargeIndex from '@/pages/home.vue';
import ChargeScan from '@/pages/scan.vue';
import ChargeMy from '@/pages/my.vue';
export default {
  name: 'CustomTabBarIndex',
  components: {
    ChargeIndex,
    ChargeScan,
    ChargeMy,
  },
  data() {
    return {
      selected: 0,
      tabList: [
        {
          pagePath: 'pages/home',
          text: '首页',
          icon: '/static/home-un.svg',
          selectedIcon: '/static/home.svg'
        },
        {
          pagePath: 'pages/scan',
          text: '码上充电'
        },
        {
          pagePath: 'pages/my',
          text: '我',
          icon: '/static/me-un.svg',
          selectedIcon: '/static/me.svg'
        }
      ]
    }
  },
  created() {
    // 监听切换到首页的事件
    uni.$on('switchToHome', () => {
      this.selected = 0;
    });

    // 监听切换到我的页面的事件
    uni.$on('switchToMy', () => {
      this.selected = 2;
    });
  },
  onLoad(options) {
    console.log('options:', options);
    // 从options或options.query中获取参数
    const query = options.query || options;

    // 根据传入的参数切换到指定页面
    if (query && query.tab) {
      const tabIndex = parseInt(query.tab);
      if (!isNaN(tabIndex) && tabIndex >= 0 && tabIndex < this.tabList.length) {
        this.selected = tabIndex;
      }
    }

    // 检查是否是扫码进入的场景（场景值1011、1047、1048、1049）
    const scanSceneValues = [1011, 1047, 1048, 1049];
    if ((options && options.scene && scanSceneValues.includes(parseInt(options.scene))) ||
      query.q) { // 如果有q参数，也认为是扫码场景
      console.log('检测到扫码进入场景，场景值:', options.scene);

      // 尝试从不同位置获取qrId
      let qrId = '';

      // 方法1：直接从query中获取qrId
      if (query && query.qrId) {
        qrId = query.qrId;
      }
      // 方法2：从query.q参数（URL编码）中解析qrId
      else if (query && query.q) {
        try {
          // 解码URL
          const decodedUrl = decodeURIComponent(query.q);
          console.log('解码后的URL:', decodedUrl);

          // 使用自定义方法从URL中提取qrId参数
          qrId = this.extractParamFromUrl(decodedUrl, 'qrId');
          console.log('从URL中解析的qrId:', qrId);
        } catch (error) {
          console.error('解析URL参数失败:', error);
        }
      }

      // 如果获取到了qrId，验证二维码并跳转到home页面
      if (qrId) {
        console.log('成功获取qrId，开始验证:', qrId);
        this.verifyQrCodeWithServer(qrId).then(isValid => {
          if (isValid) {
            console.log('二维码验证成功，跳转到home页面:', qrId);
            uni.redirectTo({
              url: `/charging/charging-detail?step=2&qrId=${qrId}`
            });
          } else {
            console.warn('二维码验证失败:', qrId);
          }
        }).catch(error => {
          console.error('验证二维码失败:', error);
        });
      } else {
        console.warn('未能从扫码参数中提取qrId');
      }
    }
  },
  onUnload() {
    // 移除事件监听
    uni.$off('switchToHome');
    uni.$off('switchToMy');
  },
  methods: {
    switchTab(e) {
      const index = e.currentTarget.dataset.index
      if (index === this.selected) return
      this.selected = index
    },
    switchTabByIndex(index) {
      if (index === this.selected) return
      this.selected = index
    },

    // 验证二维码是否有效
    verifyQrCodeWithServer(qrId) {
      return new Promise((resolve) => {
        // 导入必要的API
        import('@/api/devices.js').then(({ getPileInfoByQrId }) => {
          // 获取用户信息
          const userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo') || {};
          const userId = userInfo.userId || userInfo.id || '';

          if (!userId) {
            console.error('用户未登录，无法验证二维码');
            resolve(false);
            return;
          }

          // 调用接口验证二维码
          getPileInfoByQrId(qrId, userId).then(res => {
            console.log('查询充电桩信息:', res);
            // 检查是否返回"充电桩已被占用"的状态
            if ((res && res.status == 400) || (res.message && res.message.includes('当前桩正在充电'))) {
              console.log('充电桩已被占用');
              uni.showToast({ title: '充电桩已被占用', icon: 'error', duration: 2000 });
              resolve(false);
              return;
            }
            // 检查是否返回"当前桩故障"的状态
            if (res && res.status == 300) {
              console.log('充电桩故障');
              uni.showToast({ title: '充电桩故障', icon: 'error', duration: 2000 });
              resolve(false);
              return;
            }

            const isValid = res && res.status === 200;

            if (isValid && res.data) {
              // 存储充电桩信息到store
              if (this.$store && typeof this.$store.commit === 'function') {
                try {
                  this.$store.commit('$uStore', {
                    name: 'scannedPileInfo',
                    value: res.data
                  });
                  console.log('存储充电桩信息到store成功:', res.data);
                } catch (error) {
                  console.error('存储充电桩信息到store失败:', error);
                }
              }
            }

            resolve(isValid);
          }).catch(error => {
            console.error('查询充电桩信息失败:', error);
            resolve(false);
          });
        }).catch(error => {
          console.error('导入API失败:', error);
          resolve(false);
        });
      });
    },

    // 加载用户信息
    loadUserInfo() {
      // 从store或本地存储中获取用户信息
      const userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo') || {};
      if (userInfo.userId || userInfo.id) {
        console.log('用户信息已存在:', userInfo);
        // 调用新接口获取用户充电桩信息
        this.loadPileInfoByUserId(userInfo.userId || userInfo.id);
      } else {
        console.log('用户未登录');
      }
    },

    // 加载用户充电桩信息
    loadPileInfoByUserId(userId) {
      // 导入必要的API
      import('@/api/devices.js').then(({ getPileInfoByUserId }) => {
        // 调用接口获取用户充电桩信息
        getPileInfoByUserId(userId).then(res => {
          console.log('获取用户充电桩信息成功:', res);
          // 处理返回的数据
          if (res && res.status === 200 && res.data) {
            console.log('用户信息:', res.data);
            console.log('车辆数据:', res.data.carData);
          }
        }).catch(error => {
          console.error('获取用户充电桩信息失败:', error);
        });
      }).catch(error => {
        console.error('导入API失败:', error);
      });
    },

    // 加载充电数据
    loadChargingData() {
      // 导入必要的API
      import('@/api/devices.js').then(({ getNowChargingRecordByUserId }) => {
        // 获取用户信息
        const userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo') || {};
        const userId = userInfo.userId || userInfo.id || '';

        if (!userId) {
          console.error('用户未登录，无法加载充电数据');
          return;
        }

        // 调用接口获取当前充电记录
        getNowChargingRecordByUserId(userId).then(res => {
          console.log('获取充电记录成功:', res);

          // 检查是否有充电记录且endTime为空字符串（表示充电中）
          if (res && res.status === 200 && res.data && res.data.chargingRecord && res.data.chargingRecord.endTime === '') {
            console.log('检测到有进行中的充电订单，显示悬浮标签');
            // 显示悬浮标签
            this.showChargingNotice = true;
          }
        }).catch(error => {
          console.error('获取充电记录失败:', error);
        });
      }).catch(error => {
        console.error('导入API失败:', error);
      });
    },
    // 跳转到充电详情页面
    navigateToChargingDetail() {
      uni.navigateTo({
        url: '/charging/charging-detail?step=2'
      });
      // 跳转后隐藏悬浮标签
      this.showChargingNotice = false;
    },

    // 提取URL中的参数值（兼容微信小程序的自定义方法）
    extractParamFromUrl(url, paramName) {
      if (!url || !paramName) return '';
      // 查找URL中的查询参数部分
      const queryStartIndex = url.indexOf('?');
      if (queryStartIndex === -1) return '';

      const queryString = url.substring(queryStartIndex + 1);
      // 分割查询参数
      const params = queryString.split('&');

      // 遍历参数查找目标参数
      for (let i = 0; i < params.length; i++) {
        const param = params[i];
        // 分割参数名和参数值
        const equalsIndex = param.indexOf('=');

        if (equalsIndex !== -1) {
          const key = param.substring(0, equalsIndex).trim();
          const value = param.substring(equalsIndex + 1).trim();

          // 如果找到目标参数，返回其值
          if (key === paramName) {
            return value;
          }
        }
      }

      // 未找到目标参数，返回空字符串
      return '';
    }
  }
}
</script>

<style scoped>
.container {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f5f5f5;
}

.page-content {
  flex: 1;
  overflow: hidden;
}

/* 底部导航栏样式 - 固定在绝对底部 */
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
  z-index: 998;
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
}

.icon-wrapper .tab-icon {
  width: 40rpx;
  height: 40rpx;
  margin-bottom: 8rpx;
}

.icon-wrapper text {
  color: #666666;
  font-size: 24rpx;
}

.tab-bar-item.active .icon-wrapper uni-icons,
.tab-bar-item.active .icon-wrapper text {
  color: #1677ff;
}

.scan-btn-img {
  width: 110px;
  height: 110px;
  z-index: 1000;
}

.btn-text {
  color: #ffffff;
  font-size: 20rpx;
  font-weight: normal;
  pointer-events: none;
}
</style>