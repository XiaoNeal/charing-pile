<template>
  <view class="detail-user-container">
    <!-- 自定义导航栏 -->
    <view class="custom-nav-bar" :style="{ 'height': navBarHeight + 'px' }">
      <!-- 状态栏占位 -->
      <view :style="{ 'height': statusBarHeight + 'px' }"></view>
      <view class="nav-content" :style="{ 'height': contentHeight + 'px' }">
        <!-- 左侧按钮区域 -->
        <view class="left-btns">
          <!-- 返回按钮 -->
          <view class="back-btn" @click="navigateBack">
            <uni-icons type="left" size="20" color="#000"></uni-icons>
          </view>
        </view>
        <!-- 添加分界线 -->
        <view class="divider"></view>
        <!-- 标题 -->
        <view class="title">
          {{ navBarTitle }}
        </view>
        <!-- 右侧占位 -->
        <view class="placeholder"></view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view class="loading-mask" v-if="loading">
      <view class="loading-content">
        <text class="loading-text">加载中...</text>
      </view>
    </view>

    <!-- 顶部操作栏 -->
    <!-- <view class="top-actions">
      <view class="action-icons">
        <text class="star-icon" :class="{ 'starred': isStarred }" @click="toggleStar">{{ isStarred ? '★' : '☆' }}</text>
        <text class="share-icon" @click="shareStation">...</text>
      </view>
    </view> -->

    <!-- 场站图片 -->
    <view class="station-images">
      <image class="main-image" :src="stationImages[0] || 'https://iems.neiic.com/wechatImage/images/splash_animation.gif'" mode="aspectFill"></image>
      <view class="image-thumbs" v-if="stationImages.length > 1">
        <image class="thumb" v-for="(img, index) in stationImages" :key="index" :src="img" mode="aspectFill"></image>
      </view>
    </view>

    <!-- 场站信息 -->
    <view class="station-info">
      <view class="info-header">
        <text class="station-name">{{ stationName }}</text>
        <view class="tags" v-if="stationTags.length > 0">
          <text class="tag" v-for="(tag, index) in stationTags" :key="index" :class="['tag', getTagClass(tag)]">{{ tag }}</text>
        </view>
      </view>
      <view class="status-info">
        <text class="status" :class="{ 'open': stationStatus === '营业中', 'closed': stationStatus === '已关闭' }">{{ stationStatus }}</text>
        <text class="divider" v-if="stationStatus && stationHours">|</text>
        <text class="time" v-if="stationHours">{{ stationHours }}</text>
        <text class="status-separator" v-if="(stationStatus || stationHours) && statusText">|</text>
        <text class="status-tag" :class="status">{{ statusText }}</text>
      </view>
      <view class="address-info">
        <view class="address-content">
          <text class="address-label">地址：</text>
          <text class="address">{{ locationType }}</text>
        </view>
        <!-- <view class="location-info" v-if="locationType">
          <text class="distance">{{ locationType }}</text>
          <text class="distance" v-if="distance"> · 距离您{{ distance }}</text>
        </view> -->
      </view>
    </view>

    <!-- 站点特色 -->
    <view class="features">
      <view class="feature-item" v-for="(feature, index) in stationFeatures" :key="index">
        <text class="feature-icon">{{ feature.icon }}</text>
        <text class="feature-text">{{ feature.text }}</text>
      </view>
    </view>

    <!-- 充电枪信息 -->
    <!-- <view class="guns-info">
      <view class="guns-header">
        <text class="guns-title">{{ gunType }}</text>
        <text class="guns-status" :class="status">{{ statusText }}</text>
        <text class="power-info">最高功率{{ maxPower }}kW</text>
      </view>
    </view> -->

    <!-- 充电费信息 -->
    <view class="price-info">
      <view class="price-header">
        <text class="price-title">充电费</text>
        <text class="time-info">分时电价 | 当前 {{ currentTimeRange }}</text>
        <text class="price-hint" @click="showPriceDescription">价格说明 ›</text>
      </view>
      <!-- <view class="price-section">
        <text class="price-symbol">¥</text>
        <text class="price-num">{{ currentPrice }}</text>
        <text class="price-unit">/度</text>
      </view> -->

      <!-- 调试信息 -->
      <!-- <view class="debug-info">
        <text>Debug: electricityPrices length = {{ electricityPrices.length }}</text>
        <text>Debug: electricityPrices = {{ JSON.stringify(electricityPrices) }}</text>
      </view> -->

      <!-- 价格表格 - 始终显示，即使只有一个时段 -->
      <view class="price-table" v-if="electricityPrices && electricityPrices.length >= 0">
        <view class="table-header">
          <text class="table-cell">充电时段</text>
          <text class="table-cell">充电费(币/度)</text>
        </view>
        <view class="table-body">
          <view class="table-row" :class="{ 'current': price.timeRange === currentTimeRange }"
            v-for="(price, index) in electricityPrices" :key="index">
            <text class="table-cell">{{ price.timeRange }}</text>
            <text class="table-cell">{{ price.price }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="price-section">
        <text class="price-symbol">¥</text>
        <text class="price-num">{{ currentPrice }}</text>
        <text class="price-unit">币/度</text>
      </view>
      <view class="action-button" @click="scanToCharge" :class="{ 'disabled': stationStatus !== '营业中' || statusText !== '空闲' }">
        <text class="button-text">扫码充电</text>
      </view>
    </view>
  </view>
</template>

<script>
import { getAllPileInfo } from '@/api/devices';

export default {
  components: {},
  name: 'DetailUser',
  created() {
    // 计算导航栏高度
    try {
      const windowInfo = wx.getWindowInfo();
      this.statusBarHeight = windowInfo.statusBarHeight || 0;
    } catch (e) {
      const systemInfo = uni.getSystemInfoSync();
      this.statusBarHeight = systemInfo.statusBarHeight || 0;
    }
    this.navBarHeight = this.statusBarHeight + this.contentHeight;
  },
  data() {
    return {
      // 导航栏配置
      navBarTitle: '场站详情页',
      // 导航栏高度相关
      statusBarHeight: 0,
      navBarHeight: 0,
      contentHeight: 44,
      // 页面加载状态
      loading: false,

      // 基本信息
      id: '',
      stationName: '',
      qrId: '',
      deviceId: '',
      address: '',
      barCode: '',
      typeCode: '',
      pileNo: '',

      // 场站状态
      stationStatus: '营业中',
      stationHours: '周一至周日 00:00-24:00',

      // 地址信息
      locationType: '广东省珠海市香洲区金鸡路西路789号格力电器九期旁光伏未来屋',
      distance: '',

      // 图片信息
      stationImages: ['https://iems.neiic.com/wechatImage/images/splash_animation.gif'],

      // 标签信息
      stationTags: ['快充', '电池防护'],

      // 特色功能
      stationFeatures: [
        { icon: '🚗', text: '直流柔性智能桩' },
        { icon: '⚡', text: '更快·更稳·更安全' }
      ],

      // 充电枪信息
      gunType: '超充',
      totalGuns: 1,
      idleGuns: 1,
      maxPower: 250,
      
      // 充电桩状态
      status: 'online',
      statusText: '空闲',
      chargingStationStatus: 1,

      // 电价信息
      consumptionElectricityPrices: [],
      electricityPrices: [],
      currentPrice: '1.33',
      currentTimeRange: '00:00-24:00',
      priceTimer: null,

      // 用户交互
      isStarred: false
    }
  },
  onLoad(options) {
    // 解析传递的参数
    this.id = options.id || '';
    this.stationName = decodeURIComponent(options.name || '');
    this.qrId = options.qrId || '';
    this.deviceId = options.deviceId || '';
    this.address = decodeURIComponent(options.address || '');
    this.barCode = options.barCode || '';
    this.typeCode = options.typeCode || '';
    this.pileNo = options.pileNo || '';
    this.speed = options.speed === 'true';
    
    // 解析从home页面传递过来的状态信息
    if (options.status) {
      this.status = options.status;
    }
    if (options.statusText) {
      this.statusText = decodeURIComponent(options.statusText || '');
    }
    if (options.chargingStationStatus !== undefined) {
      this.chargingStationStatus = parseInt(options.chargingStationStatus, 10);
    }
    
    // 根据speed参数更新stationTags
    if (this.speed) {
      // 确保stationTags中包含'快充'标签
      if (!this.stationTags.includes('快充')) {
        this.stationTags.push('快充');
      }
    } else {
      // 如果不是快充，移除'快充'标签
      this.stationTags = this.stationTags.filter(tag => tag !== '快充');
    }

    // 解析电价信息
    console.log('onLoad options:', options);

    if (options.consumptionElectricityPrices) {
      try {
        console.log('options.consumptionElectricityPrices:', options.consumptionElectricityPrices);
        this.consumptionElectricityPrices = JSON.parse(decodeURIComponent(options.consumptionElectricityPrices));
        console.log('Parsed consumptionElectricityPrices:', this.consumptionElectricityPrices);
        this.parseElectricityPrices();
        this.getCurrentPrice();
      } catch (e) {
        console.error('解析电价信息失败:', e);
        this.consumptionElectricityPrices = [];
        this.setDefaultPrices();
      }
    } else {
      console.log('No consumptionElectricityPrices in options');
      this.setDefaultPrices();
    }

    // 初始化价格定时器
    this.initPriceTimer();

    // 监听充电桩状态通知事件
    uni.$off('onlineNotification');
    uni.$on('onlineNotification', (data) => {
        this.handleChargingStatusNotification(data);
    });

    // 模拟加载数据
    this.loadStationData();
  },

  onUnload() {
    // 清理定时器
    this.clearPriceTimer();
    
    // 清理事件监听器
    uni.$off('onlineNotification');
  },
  methods: {
    // 返回上一页
    navigateBack() {
      uni.navigateBack();
    },
    
    // 处理充电桩状态通知
    handleChargingStatusNotification(data) {
      // 验证数据完整性
      if (!data || data.chargingStationStatus === undefined) {
        console.error('充电桩状态通知数据不完整:', data);
        return;
      }

      // 格式化桩编号，确保匹配的一致性
      let notificationPileNo = (data.pileNo || '').trim().toUpperCase();

      if (!notificationPileNo) {
        console.error('充电桩状态通知缺少桩编号:', data);
        return;
      }

      // 检查是否是当前充电桩的状态更新
      if (notificationPileNo === this.pileNo.trim().toUpperCase()) {
        // 更新充电桩状态
        // 确保状态类型一致，都转为数字类型进行比较
        const oldStatus = parseInt(this.chargingStationStatus || this.status, 10);
        const newStatus = parseInt(data.chargingStationStatus, 10);

        if (oldStatus !== newStatus) {
          console.log(`充电桩 ${notificationPileNo} 状态更新: ${oldStatus} -> ${newStatus}`);

          // 更新充电桩状态
          this.chargingStationStatus = newStatus;
          
          // 根据新状态更新status和statusText
          if (newStatus === 0) {
            // 离网
            this.status = 'offline';
            this.statusText = '离网';
          } else if (newStatus === 2) {
            // 忙碌（充电中）
            this.status = 'busy';
            this.statusText = '忙碌';
          } else if (newStatus === 1) {
            // 空闲
            this.status = 'online';
            this.statusText = '空闲';
          } else if (newStatus === 3) {
            // 故障
            this.status = 'fault';
            this.statusText = '故障';
          } else {
            // 其他情况
            this.status = 'offline';
            this.statusText = '离网';
          }
        } else {
          // 状态相同，无需更新
          console.log(`充电桩 ${notificationPileNo} 状态未变化`);
        }
      } else {
        // 不是当前充电桩的状态更新，忽略
        console.log(`忽略非当前充电桩 ${notificationPileNo} 的状态更新`);
      }
    },

    // 加载场站数据
    async loadStationData() {
      this.loading = true;
      
      try {
        console.log('当前充电桩ID:', this.id);
        console.log('当前充电桩pileNo:', this.pileNo);
        
        // 获取所有充电桩信息
        const result = await getAllPileInfo();
        
        console.log('API返回结果:', result);
        
        if (result && result.status === 200 && Array.isArray(result.data)) {
          console.log('充电桩数据数量:', result.data.length);
          
          // 找到与当前id匹配的充电桩
          let matchedItem = result.data.find(item => {
            const chargingPile = item.chargingPile || {};
            console.log('检查充电桩:', {
              id: chargingPile.id,
              pileId: chargingPile.pileId,
              pileNo: chargingPile.pileNo,
              name: chargingPile.pileName || chargingPile.name
            });
            return (chargingPile.id || chargingPile.pileId) === this.id;
          });
          
          // 如果根据id没有找到，尝试根据pileNo匹配
          if (!matchedItem && this.pileNo) {
            console.log('根据id未找到，尝试根据pileNo匹配:', this.pileNo);
            matchedItem = result.data.find(item => {
              const chargingPile = item.chargingPile || {};
              return chargingPile.pileNo === this.pileNo;
            });
          }
          
          // 如果根据pileNo也没有找到，尝试使用第一个充电桩
          if (!matchedItem && result.data.length > 0) {
            console.log('根据id和pileNo均未找到，使用第一个充电桩');
            matchedItem = result.data[0];
          }
          
          if (matchedItem) {
            console.log('找到匹配的充电桩:', matchedItem);
            const chargingPile = matchedItem.chargingPile || {};
            
            // 更新场站基本信息
            if (chargingPile.address) {
              this.address = chargingPile.address;
            }
            if (chargingPile.pileName || chargingPile.name) {
              this.stationName = chargingPile.pileName || chargingPile.name;
            }
            if (chargingPile.pileNo) {
              this.pileNo = chargingPile.pileNo;
            }
            // console.log('chargingPile.chargingStationStatus:', chargingPile.chargingStationStatus);
            // 更新充电枪状态（这里使用充电桩状态作为参考）
            const chargingStationStatus = matchedItem.hasOwnProperty('chargingStationStatus') && matchedItem.chargingStationStatus !== null ? parseInt(matchedItem.chargingStationStatus, 10) : 1;
            this.totalGuns = 1; // 单个充电桩
            this.idleGuns = chargingStationStatus === 1 ? 1 : 0;
            
            // 更新充电桩状态
            this.chargingStationStatus = chargingStationStatus;
            
            if (chargingStationStatus === 0) {
              // 离网
              this.status = 'offline';
              this.statusText = '离网';
            } else if (chargingStationStatus === 2) {
              // 忙碌（充电中）
              this.status = 'busy';
              this.statusText = '忙碌';
            } else if (chargingStationStatus === 1) {
              // 空闲
              this.status = 'online';
              this.statusText = '空闲';
            } else if (chargingStationStatus === 3) {
              // 故障
              this.status = 'fault';
              this.statusText = '故障';
            } else {
              // 其他情况
              this.status = 'offline';
              this.statusText = '离网';
            }
            
            // 更新电价数据
            if (matchedItem.consumptionElectricityPrices && matchedItem.consumptionElectricityPrices.length > 0) {
              this.consumptionElectricityPrices = matchedItem.consumptionElectricityPrices;
              this.parseElectricityPrices();
              this.getCurrentPrice();
            } else if (!this.consumptionElectricityPrices || this.consumptionElectricityPrices.length <= 1) {
              // 如果API返回的电价数据为空，使用默认电价
              this.setDefaultPrices();
              this.getCurrentPrice();
            }
          } else {
            console.error('未找到匹配的充电桩信息');
            this.setDefaultPrices();
            this.getCurrentPrice();
          }
        } else {
          // API请求失败，使用默认数据
          console.error('获取充电桩信息失败:', result);
          this.setDefaultPrices();
          this.getCurrentPrice();
        }
      } catch (error) {
        console.error('加载场站数据异常:', error);
        // 异常时使用默认数据
        this.setDefaultPrices();
        this.getCurrentPrice();
      } finally {
        this.loading = false;
      }
    },

    // 设置默认电价
    setDefaultPrices() {
      this.electricityPrices = [
        {
          timeRange: '00:00-24:00',
          price: '1.33'
        }
      ];
    },

    // 解析电价数据
    parseElectricityPrices() {
      // 清空现有数据
      this.electricityPrices = [];

      if (!this.consumptionElectricityPrices || this.consumptionElectricityPrices.length === 0) {
        this.setDefaultPrices();
        return;
      }

      try {
        // 手动构建electricityPrices数组，确保每个时段都被正确添加
        for (let i = 0; i < this.consumptionElectricityPrices.length; i++) {
          const price = this.consumptionElectricityPrices[i];

          // 计算总价格（价格 + 服务费）
          const basePrice = parseFloat(price.price || 0);
          const serviceFee = parseFloat(price.serviceFee || 0);
          const totalPrice = parseFloat((basePrice + serviceFee).toFixed(2));

          // 格式化时间为 HH:MM-HH:MM 格式
          const [startHour, startMinute] = price.startTime.split(':').map(Number);
          const [endHour, endMinute] = price.endTime.split(':').map(Number);
          const formattedStartTime = `${startHour}:${startMinute.toString().padStart(2, '0')}`;
          const formattedEndTime = `${endHour}:${endMinute.toString().padStart(2, '0')}`;

          // 构建电价对象
          const electricityPriceItem = {
            timeRange: `${formattedStartTime}-${formattedEndTime}`,
            price: totalPrice.toFixed(2)
          };

          // 添加到electricityPrices数组
          this.electricityPrices.push(electricityPriceItem);
        }
      } catch (e) {
        console.error('Error in parseElectricityPrices:', e);
        this.setDefaultPrices();
      }
    },

    // 获取当前电价
    getCurrentPrice() {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const currentTime = currentHour * 60 + currentMinute;

      for (let i = 0; i < this.consumptionElectricityPrices.length; i++) {
        const price = this.consumptionElectricityPrices[i];
        const [startHour, startMinute] = price.startTime.split(':').map(Number);
        const [endHour, endMinute] = price.endTime.split(':').map(Number);
        const startTime = startHour * 60 + startMinute;
        const endTime = endHour * 60 + endMinute;

        if (currentTime >= startTime && currentTime <= endTime) {
          // 计算总价格（价格 + 服务费）
          const basePrice = parseFloat(price.price || 0);
          const serviceFee = parseFloat(price.serviceFee || 0);
          const totalPrice = parseFloat((basePrice + serviceFee).toFixed(2));
          this.currentPrice = totalPrice.toFixed(2);
          this.currentTimeRange = `${startHour}:${startMinute.toString().padStart(2, '0')}-${endHour}:${endMinute.toString().padStart(2, '0')}`;
          return;
        }
      }

      // 默认使用第一个电价
      if (this.electricityPrices.length > 0) {
        this.currentPrice = this.electricityPrices[0].price;
        this.currentTimeRange = this.electricityPrices[0].timeRange;
      }
    },

    // 初始化定时器，每分钟检查一次时间变化
    initPriceTimer() {
      // 每分钟检查一次时间变化
      this.priceTimer = setInterval(() => {
        this.getCurrentPrice();
      }, 60000); // 60000毫秒 = 1分钟
    },

    // 清理定时器
    clearPriceTimer() {
      if (this.priceTimer) {
        clearInterval(this.priceTimer);
        this.priceTimer = null;
      }
    },

    // 判断是否为当前时段
    isCurrentTimeRange(price) {
      return price.timeRange === this.currentTimeRange;
    },

    // 获取标签样式类
    getTagClass(tag) {
      const tagMap = {
        '快充': 'power',
        '电池防护': 'feature',
        '慢充': 'slow',
        '通用': 'general'
      };
      return tagMap[tag] || 'default';
    },



    // 切换收藏状态
    // toggleStar() {
    //   this.isStarred = !this.isStarred;
    //   uni.showToast({
    //     title: this.isStarred ? '收藏成功' : '取消收藏',
    //     icon: 'success',
    //     duration: 1500
    //   });
    // },

    // 分享场站
    // shareStation() {
    //   uni.share({
    //     title: this.stationName,
    //     content: `快来看看这个充电站：${this.stationName}`,
    //     path: `/charging/detail-user?id=${this.id}`,
    //     success: () => {
    //       uni.showToast({
    //         title: '分享成功',
    //         icon: 'success',
    //         duration: 1500
    //       });
    //     },
    //     fail: () => {
    //       uni.showToast({
    //         title: '分享失败',
    //         icon: 'none',
    //         duration: 1500
    //       });
    //     }
    //   });
    // },

    // 导航到位置
    navigateToLocation() {
      uni.openLocation({
        name: '珠海格力电器股份有限公司',
        address: this.address,
        success: () => {
          console.log('打开地图成功');
        },
        fail: () => {
          uni.showToast({
            title: '打开地图失败',
            icon: 'none',
            duration: 1500
          });
        }
      });
    },

    // 扫码充电
    scanToCharge() {
      if (this.stationStatus !== '营业中') {
        uni.showToast({
          title: '该站点暂不营业',
          icon: 'none',
          duration: 1500
        });
        return;
      }

      // 跳转到扫码充电页面
      uni.navigateTo({
        url: `/pages/scan?id=${this.id}&name=${encodeURIComponent(this.stationName)}&qrId=${this.qrId}&deviceId=${this.deviceId}`
      });
    },

    // 显示价格说明
    showPriceDescription() {
      uni.showModal({
        title: '价格说明',
        content: '1. 价格包含电费和服务费\n2. 具体价格以实际充电时为准',
        showCancel: false,
        confirmText: '我知道了'
      });
    }
  }
}
</script>

<style scoped>
/* 自定义导航栏样式 */
.custom-nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  background-color: #fff;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.nav-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 15px;
  box-sizing: border-box;
}

/* 左侧按钮区域样式 */
.left-btns {
  display: flex;
  align-items: center;
}

.back-btn {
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
  align-items: center;
  color: #000;
  font-size: 18px;
  font-weight: bold;
}

/* 分界线样式 */
.divider {
  width: 1px;
  background-color: rgba(0, 0, 0, 0.1);
  height: 20px;
}

/* 加载遮罩 */
.loading-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.loading-content {
  background-color: #ffffff;
  padding: 40rpx 60rpx;
  border-radius: 12rpx;
  box-shadow: 0 0 20rpx rgba(0, 0, 0, 0.2);
}

.loading-text {
  font-size: 32rpx;
  color: #333333;
}

/* 主容器 */
.detail-user-container {
  width: 100%;
  min-height: 100vh;
  background: #f5f5f5;
  padding-top: 64px; /* 导航栏高度（44px） + 状态栏高度（20px），与动态计算保持一致 */
  padding-bottom: 130rpx;
  box-sizing: border-box;
}

/* 顶部操作栏 */
.top-actions {
  display: flex;
  justify-content: flex-end;
  padding: 15rpx 30rpx;
  background-color: #ffffff;
}

.action-icons {
  display: flex;
  align-items: center;
  gap: 30rpx;
}

.star-icon,
.share-icon {
  font-size: 36rpx;
  color: #333333;
  cursor: pointer;
}

.star-icon.starred {
  color: #FFB800;
}

/* 场站图片 */
.station-images {
  background-color: #ffffff;
}

.main-image {
  width: 100%;
  height: 500rpx;
  background-color: #e5e5e5;
}

.image-thumbs {
  display: flex;
  padding: 20rpx;
  gap: 20rpx;
}

.thumb {
  width: 180rpx;
  height: 120rpx;
  border-radius: 8rpx;
  background-color: #e5e5e5;
}

/* 场站信息 */
.station-info {
  padding: 30rpx;
  background-color: #ffffff;
  margin-top: 20rpx;
}

.info-header {
  margin-bottom: 20rpx;
}

.station-name {
  font-size: 36rpx;
  font-weight: 600;
  color: #333333;
  display: block;
  margin-bottom: 15rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tags {
  display: flex;
  gap: 15rpx;
  flex-wrap: wrap;
}

.tag {
  padding: 8rpx 16rpx;
  border-radius: 20rpx;
  font-size: 24rpx;
  color: #ffffff;
}

.tag.power {
  background-color: #4488FB;
}

.tag.brand {
  background-color: #5FB878;
}

.tag.feature {
  background-color: #FFB800;
}

.tag.slow {
  background-color: #FF7256;
}

.tag.general {
  background-color: #909399;
}

.tag.default {
  background-color: #909399;
}

.status-info {
  display: flex;
  align-items: center;
  margin-bottom: 24rpx;
  font-size: 28rpx;
  color: #666666;
  flex-wrap: wrap;
  gap: 8rpx;
}

.status {
  font-weight: 600;
}

.status.open {
  color: #5FB878;
}

.status.closed {
  color: #FF7256;
}

.divider {
  margin: 0 10rpx;
  color: #cccccc;
}

.status-separator {
  margin: 0 10rpx;
  color: #cccccc;
}

.address-info {
  font-size: 28rpx;
  color: #666666;
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.address-content {
  display: flex;
  align-items: flex-start;
  gap: 8rpx;
}

.address-label {
  font-weight: 600;
  color: #333333;
  min-width: 80rpx;
}

.address {
  flex: 1;
  line-height: 1.4;
  word-break: break-all;
}

.location-info {
  display: flex;
  align-items: center;
  gap: 4rpx;
  margin-top: 8rpx;
  font-size: 26rpx;
  color: #909399;
}

.distance {
  color: #999999;
  display: block;
}

.navigate-icon {
  font-size: 32rpx;
  color: #cccccc;
  margin-left: 20rpx;
}

/* 站点特色 */
.features {
  display: flex;
  padding: 30rpx;
  background-color: #ffffff;
  margin-top: 20rpx;
  border-bottom: 1rpx solid #f0f0f0;
  flex-wrap: wrap;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 10rpx;
  font-size: 28rpx;
  color: #333333;
  margin-right: 50rpx;
  margin-bottom: 20rpx;
}

.feature-icon {
  font-size: 36rpx;
}

/* 充电枪信息 */
.guns-info {
  padding: 30rpx;
  background-color: #ffffff;
  margin-top: 20rpx;
}

.guns-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.guns-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333333;
}

.status-tag {
  font-size: 22rpx;
  padding: 4rpx 12rpx;
  border-radius: 12rpx;
  font-weight: 600;
}

.status-tag.idle,
.status-tag.online {
  background-color: #e6f7ff;
  color: #1890ff;
}

.status-tag.busy {
  background-color: #fff2e8;
  color: #ff7d00;
}

.status-tag.offline {
  background-color: #f5f5f5;
  color: #999;
}

.power-info {
  font-size: 24rpx;
  color: #999999;
}

/* 充电费信息 */
.price-info {
  padding: 30rpx;
  background-color: #ffffff;
  margin-top: 20rpx;
  /* margin-bottom: 120rpx; */
}

.price-header {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10rpx;
  margin-bottom: 20rpx;
}

.price-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333333;
  flex-shrink: 0;
}

.time-info {
  font-size: 24rpx;
  color: #999999;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.price-hint {
  font-size: 24rpx;
  color: #4488FB;
  cursor: pointer;
  flex-shrink: 0;
}

/* 调试信息 */
.debug-info {
  padding: 10rpx;
  background-color: #f0f0f0;
  border: 1rpx solid #e0e0e0;
  border-radius: 4rpx;
  margin: 10rpx 0;
  font-size: 20rpx;
  color: #666666;
  overflow-x: auto;
  white-space: nowrap;
}

.debug-info text {
  display: block;
  margin: 5rpx 0;
}

/* 价格表格 */
.price-table {
  width: 100%;
  border: 1rpx solid #e0e0e0;
  border-radius: 8rpx;
  margin-top: 20rpx;
  /* max-height: 400rpx; */
  /* overflow-y: auto; */
}

.table-header {
  display: flex;
  background-color: #f5f5f5;
  padding: 20rpx;
  border-bottom: 1rpx solid #e0e0e0;
}

.table-body {
  background-color: #ffffff;
}

.table-row {
  display: flex;
  padding: 20rpx;
  border-bottom: 1rpx solid #e0e0e0;
}

.table-row:last-child {
  border-bottom: none;
}

.table-row.current {
  background-color: rgba(68, 136, 251, 0.05);
}

.table-cell {
  flex: 1;
  text-align: center;
  font-size: 28rpx;
  color: #333333;
}

.table-row.current .table-cell {
  color: #4488FB;
  font-weight: 600;
}

/* 底部操作栏 */
.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 120rpx;
  background-color: #ffffff;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30rpx;
}

.price-section {
  flex: 1;
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: 24rpx;
  color: #ff4d4f;
  margin-right: 4rpx;
}

.price-num {
  font-size: 36rpx;
  font-weight: bold;
  color: #ff4d4f;
  margin-right: 4rpx;
}

.price-unit {
  font-size: 22rpx;
  color: #999;
}

.action-button {
  width: 200rpx;
  height: 80rpx;
  background-color: #4488FB;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.3s;
}

.action-button:hover {
  background-color: #3377ee;
}

.action-button.disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.action-button.disabled:hover {
  background-color: #cccccc;
}

.button-text {
  font-size: 32rpx;
  font-weight: 600;
  color: #ffffff;
}
</style>