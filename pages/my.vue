<template>
  <view class="container">
    <!-- 自定义导航栏 -->
    <view class="custom-nav-bar" :style="{ 'height': navBarHeight + 'px' }">
      <!-- 状态栏占位 -->
      <view :style="{ 'height': statusBarHeight + 'px' }"></view>
      <view class="nav-content" :style="{ 'height': contentHeight + 'px' }">
        <!-- 占位元素，用于平衡左侧 -->
        <view class="placeholder"></view>
        <!-- 标题 -->
        <view class="title">
          我的
        </view>
        <!-- 右侧占位 -->
        <view class="placeholder"></view>
      </view>
    </view>

    <view class="content">
      <!-- 用户信息卡片 -->
      <view class="user-card">
        <view class="user-header">
          <image class="avatar" :src="userInfo.avatar || '/static/logo.png'" mode="aspectFill"></image>
          <view class="user-info">
            <view class="user-main-info">
              <!-- 添加点击容器和箭头 -->
              <view class="user-name-container" @click="navigateToInfo">
                <text class="user-name">{{ formatPhone(userInfo.mobile_phone) }}</text>
                <uni-icons type="right" size="20" color="#000"></uni-icons>
              </view>
              <image v-if="userDataLoaded" :src="memberLevelImage" @click="navigateToMemberLevel"
                style="cursor: pointer; width: 100px; height: 30px;" mode="aspectFit"></image>
              <view v-else style="width: 100px; height: 30px;"></view> <!-- 占位元素保持布局 -->
            </view>
            <view class="balance-section">
              <view class="balance">
                <image class="coin-icon" src="/static/coin.svg" mode="aspectFit"></image>{{ userInfo && userInfo.balance
                  !== undefined ? userInfo.balance.toFixed(2) : '0.00'
                }}
              </view>
              <button class="recharge-btn" @click="navigateToRecharge">去充值</button>
            </view>
          </view>
        </view>

        <!-- 统计数据 -->
        <view class="statistics">
          <view class="stat-item">
            <text class="stat-value">{{ statistics.totalCharged }}</text>
            <text class="stat-label">总充电量(度)</text>
          </view>
          <view class="stat-item">
            <text class="stat-value">{{ statistics.chargeCount }}</text>
            <text class="stat-label">充电次数</text>
          </view>
          <view class="stat-item">
            <text class="stat-value">{{ formattedTotalCost }}</text>
            <text class="stat-label">总消费(币)</text>
          </view>
        </view>
      </view>

      <!-- 功能列表 -->
      <view class="function-list">
        <view class="function-item" @click="navigateToRecords">
          <view class="item-left">
            <image src="/static/icon-charging.svg" mode="aspectFit" style="width: 22px; height: 22px;"
              class="function-icon"></image>
            <text class="item-text">充电记录</text>
          </view>
          <uni-icons type="right" size="16" color="#999"></uni-icons>
        </view>

        <view class="function-item" @click="navigateToRechargeRecords">
          <view class="item-left">
            <image src="/static/icon-recharge.svg" mode="aspectFit" style="width: 22px; height: 22px;"
              class="function-icon"></image>
            <text class="item-text">充值记录</text>
          </view>
          <uni-icons type="right" size="16" color="#999"></uni-icons>
        </view>

        <view class="function-item" @click="navigateToCustomerService">
          <view class="item-left">
            <image src="/static/icon-service.svg" mode="aspectFit" style="width: 22px; height: 22px;"
              class="function-icon"></image>
            <text class="item-text">智能客服</text>
          </view>
          <uni-icons type="right" size="16" color="#999"></uni-icons>
        </view>

        <view class="function-item" @click="navigateToVehicles">
          <view class="item-left">
            <image src="/static/icon-car.svg" mode="aspectFit" style="width: 22px; height: 22px;" class="function-icon">
            </image>
            <text class="item-text">我的车辆</text>
          </view>
          <uni-icons type="right" size="16" color="#999"></uni-icons>
        </view>

        <!-- 运维管理功能 - 仅管理员可见 -->
        <view class="function-item" @click="navigateToOperationManagement" v-if="isAdmin">
          <view class="item-left">
            <image src="/static/icon-settings.svg" mode="aspectFit" style="width: 22px; height: 22px;"
              class="function-icon">
            </image>
            <text class="item-text">运维管理</text>
          </view>
          <uni-icons type="right" size="16" color="#999"></uni-icons>
        </view>

        <view class="function-item" @click="navigateToNotifications">
          <view class="item-left">
            <image src="/static/icon-notice.svg" mode="aspectFit" style="width: 22px; height: 22px;"
              class="function-icon"></image>
            <text class="item-text">系统通知</text>
          </view>
          <view class="item-right">
            <view v-if="unreadNotificationCount > 0" class="notification-badge">{{ unreadNotificationCount }}</view>
            <uni-icons type="right" size="16" color="#999"></uni-icons>
          </view>
        </view>

        <view class="function-item" @click="navigateToV2GService" v-if="isAdmin">
          <view class="item-left">
            <image src="/static/v2g.svg" mode="aspectFit" style="width: 22px; height: 22px;" class="function-icon">
            </image>
            <text class="item-text">V2G服务</text>
          </view>
          <uni-icons type="right" size="16" color="#999"></uni-icons>
        </view>

        <view class="function-item" @click="navigateToSettings">
          <view class="item-left">
            <image src="/static/icon-settings.svg" mode="aspectFit" style="width: 22px; height: 22px;"
              class="function-icon"></image>
            <text class="item-text">设置</text>
          </view>
          <uni-icons type="right" size="16" color="#999"></uni-icons>
        </view>
      </view>
    </view>
    <!-- 微信客服弹窗 -->
    <view class="popup-mask" v-if="showCustomerServicePopup">
      <view class="popup-content">
        <text class="popup-title">联系客服充值</text>
        <text class="popup-desc">长按扫描二维码，添加微信客服进行充值操作</text>
        <view class="qrcode-container">
          <image :src="wechatQrCodeUrl" mode="widthFix" class="qrcode" show-menu-by-longpress="true"></image>
        </view>
        <!-- <text class="wechat-id">微信号：EVChargeService</text> -->
        <button class="close-btn" @click="showCustomerServicePopup = false">关闭</button>
      </view>
    </view>

    <!-- 版权信息区域 -->
    <!-- <view class="copyright">
      Copyright © {{ new Date().getFullYear() }} 国创能源互联网创新中心（广东）有限公司
    </view> -->
  </view>
</template>

<script>
import { getUserBalance, getUserControlSuggestionsByUserId } from '@/api/devices.js';
import { getWechatCustomerServiceQrCode } from '@/api/user.js';
export default {
  components: {
  },
  data() {
    return {
      statistics: {
        totalCharged: 0,
        chargeCount: 0,
        totalCost: 0
      },
      showCustomerServicePopup: false,
      userDataLoaded: false, // 添加加载状态变量
      unreadNotificationCount: 0, // 未读通知数量
      wechatQrCodeUrl: '', // 存储微信客服二维码URL
      isAdmin: false, // 是否为管理员
      // 导航栏高度相关
      statusBarHeight: 0,
      navBarHeight: 0,
      contentHeight: 44,
      // 事件处理函数引用
      fetchUnreadNotificationCountBound: null
    };
  },
  computed: {
    // 从store获取用户信息，确保能响应变化
    userInfo() {
      return this.$store.state.userInfo || {};
    },
    // 计算会员等级
    memberLevel() {
      const totalCharged = this.statistics.totalCharged || 0;
      if (totalCharged < 20) {
        return '绿色先锋';
      } else if (totalCharged < 1000) {
        return '乐充达人';
      } else if (totalCharged < 5000) {
        return '绿电智尊';
      } else {
        return '绿能宗师';
      }
    },
    // 格式化总消费金额
    formattedTotalCost() {
      if (typeof this.statistics.totalCost === 'number') {
        return this.statistics.totalCost.toFixed(2);
      }
      return this.statistics.totalCost;
    },
    // 根据会员等级返回对应的样式类
    memberLevelClass() {
      const totalCharged = this.statistics.totalCharged || 0;
      if (totalCharged < 20) {
        return 'green-pioneer-badge';
      } else if (totalCharged < 1000) {
        return 'happy-charger-badge';
      } else if (totalCharged < 5000) {
        return 'green-master-badge';
      } else {
        return 'green-energy-master-badge';
      }
    },
    // 获取会员等级对应的图片路径
    memberLevelImage() {
      const totalCharged = this.statistics.totalCharged || 0;
      if (totalCharged < 20) {
        return '/static/LV1.svg';
      } else if (totalCharged < 1000) {
        return '/static/LV2.svg';
      } else if (totalCharged < 5000) {
        return '/static/LV3.svg';
      } else {
        return '/static/LV4.svg';
      }
    }
  },
  onLoad() {
    // console.log(111111111111111111111111111111111111111111111111111111111111111112232)
    // this.loadUserInfo();
    // // 页面加载时预加载微信客服二维码
    // this.fetchWechatQrCode();
    // // 获取未读通知数量
    // this.fetchUnreadNotificationCount();

    // // 添加应用显示事件监听
    // this.addAppShowListener();

    // 监听通知已读事件，更新未读通知数量
    
  },

  onUnload() {
    // 移除事件监听，避免内存泄漏
    if (this.fetchUnreadNotificationCountBound) {
      uni.$off('notificationRead', this.fetchUnreadNotificationCountBound);
    }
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

    this.loadUserInfo();
    // 页面加载时预加载微信客服二维码
    this.fetchWechatQrCode();
    // 获取未读通知数量
    this.fetchUnreadNotificationCount();
    
    // 绑定 this 上下文并添加事件监听
    this.fetchUnreadNotificationCountBound = this.fetchUnreadNotificationCount.bind(this);
    uni.$on('notificationRead', this.fetchUnreadNotificationCountBound);
  },
 
  methods: {

    // 加载用户充电桩信息
    loadPileInfoByUserId(userId) {
      return new Promise((resolve, reject) => {
        // 导入必要的API
        import('@/api/devices.js').then(({ getPileInfoByUserId }) => {
          // 调用接口获取用户充电桩信息
          getPileInfoByUserId(userId).then(res => {
            console.log('获取用户充电桩信息成功:', res);
            // 处理返回的数据
            if (res && res.status === 200 && res.data) {
              console.log('用户信息:', res.data);
              console.log('车辆数据:', res.data.carData);
              resolve(res.data);
            } else {
              reject(new Error('获取用户信息失败'));
            }
          }).catch(error => {
            console.error('获取用户充电桩信息失败:', error);
            reject(error);
          });
        }).catch(error => {
          console.error('导入API失败:', error);
          reject(error);
        });
      });
    },

    loadUserInfo() {
      // 从API获取用户信息
      try {
        // 从store获取用户信息
        const userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo') || {};
        console.log('userInfo:', this.userInfo);
        if (userInfo && userInfo.userId) {
          // 调用getUserBalance接口获取余额和统计数据
          const getUserBalance = require('@/api/devices.js').getUserBalance;

          getUserBalance(userInfo.userId).then(response => {
            if (response && response.status === 200 && response.data) {
              console.log('获取用户余额和统计数据成功:', response.data);

              // 更新用户余额 - 改为使用accountBalance字段
              if (response.data.accountBalance !== undefined) {
                // 通过store更新用户余额
                this.$store.commit('updateUserInfo', {
                  ...this.$store.state.userInfo,
                  balance: response.data.accountBalance
                });
              }

              // 更新统计数据 - 改为使用对应的接口返回字段
              if (response.data.totalChargingCapacity !== undefined) {
                this.statistics.totalCharged = response.data.totalChargingCapacity;
              }
              if (response.data.totalChargingCount !== undefined) {
                this.statistics.chargeCount = response.data.totalChargingCount;
              }
              if (response.data.totalConsumption !== undefined) {
                this.statistics.totalCost = response.data.totalConsumption;
              }

              // 数据加载完成，设置状态为已加载
              this.userDataLoaded = true;
            }
          }).catch(error => {
            console.error('获取用户余额和统计数据失败:', error);
            // 即使获取失败，也继续使用本地缓存的数据
          });

          // 调用接口获取用户详细信息，判断是否为管理员
          this.loadPileInfoByUserId(userInfo.userId).then(userDetail => {
            // 根据roleId判断用户角色：1是超管，2是管理员，3是普通用户
            const roleId = userDetail?.roleId || 3;
            this.isAdmin = roleId === 1 || roleId === 2;
          }).catch(error => {
            console.error('获取用户角色信息失败，默认使用普通用户权限:', error);
            this.isAdmin = false;
          });
        } else {
          console.warn('未找到用户ID，无法获取统计数据');
        }
      } catch (error) {
        console.error('加载用户信息时出错:', error);
      }
    },

    formatPhone(phone) {
      if (!phone) return '';

      // 移除非数字字符
      const cleanPhone = phone.replace(/\D/g, '');

      if (cleanPhone.length === 11) {
        // 标准11位手机号，显示前3位和后4位，中间4位用*代替
        return cleanPhone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
      } else if (cleanPhone.length > 7) {
        // 非标准手机号但长度足够，显示前3位和后4位
        const prefix = cleanPhone.substring(0, 3);
        const suffix = cleanPhone.substring(cleanPhone.length - 4);
        const masked = '*'.repeat(cleanPhone.length - 7);
        return `${prefix}${masked}${suffix}`;
      } else {
        // 手机号太短，保持原样
        return phone;
      }
    },

    navigateToRecharge() {
      // 获取微信客服二维码
      this.fetchWechatQrCode();

      // 显示客服弹窗
      this.showCustomerServicePopup = true;


      return;
      // 检测是否为微信小程序环境
      if (typeof wx !== 'undefined' && wx.canIUse('openUrl')) {
        const wechatUserId = 'Nealden'; // 替换为实际客服微信号
        const addFriendUrl = `weixin://contacts/profile/${wechatUserId}`;

        // 显示加载提示
        wx.showLoading({
          title: '正在打开微信...',
          mask: true
        });

        // 使用小程序的openUrl方法打开微信协议
        wx.openUrl({
          url: addFriendUrl,
          success: (res) => {
            wx.hideLoading();
            console.log('跳转微信成功', res);
          },
          fail: (err) => {
            wx.hideLoading();
            console.error('跳转微信失败:', err);

            // 失败时显示二维码弹窗作为备用方案
            this.showCustomerServicePopup = true;

            // 根据错误类型显示不同提示
            if (err.errMsg.includes('no permission')) {
              wx.showToast({
                title: '请允许打开微信',
                icon: 'none',
                duration: 2000
              });
            } else {
              wx.showToast({
                // title: '跳转失败，请长按二维码添加',
                icon: 'none',
                duration: 2000
              });
            }
          }
        });
      } else {
        // 非小程序环境处理
        this.showCustomerServicePopup = true;
        wx.showToast({
          title: '请在微信小程序中使用此功能',
          icon: 'none',
          duration: 2000
        });
      }
    },
    navigateToMemberLevel() {
      uni.navigateTo({
        url: '/charging/member-level?statistics=' + JSON.stringify(this.statistics)
      });
    },

    navigateToNotifications() {
      // 导航到系统通知页面
      uni.navigateTo({
        url: '/charging/notifications'
      });
    },

    // 获取未读通知数量
    async fetchUnreadNotificationCount() {
      try {

        console.log('开始获取未读通知数量，“----------------------------------”');
        // 从store或本地存储获取用户ID
        const userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo') || {};
        const userId = userInfo.userId || userInfo.id; // 默认使用811

        // 调用API获取用户控制建议列表
        const response = await getUserControlSuggestionsByUserId(userId);
        const notifications = response.data || [];

        // 统计未读通知数量（isRead为0或未定义的通知）
        const newCount = notifications.filter(notification =>
          notification.isRead !== 1
        ).length;

        // 只有当新获取的数量与当前数量不同时才更新，避免不必要的UI闪烁
        if (newCount !== this.unreadNotificationCount) {
          this.unreadNotificationCount = newCount;
        }

        console.log('未读通知数量:', this.unreadNotificationCount,response);
      } catch (error) {
        console.error('获取未读通知数量失败:', error);
        // 出错时不更新数量，保持当前状态，避免闪烁
      }
    },

    navigateToRecords() {
      // 跳转到充电记录页面
      uni.navigateTo({
        url: '/charging/records'
      });
    },

    navigateToRechargeRecords() {
      // 跳转到充值记录页面
      uni.navigateTo({
        url: '/charging/recharge-records'
      });
    },

    // 添加跳转到个人信息页面的方法
    navigateToInfo() {
      uni.navigateTo({
        url: '/pages/profile/info'
      });
    },

    navigateToSettings() {
      // 跳转到设置页面
      uni.navigateTo({
        url: '/pages/profile/settings'
      });
    },

    navigateToCustomerService() {
      // 跳转到智能客服页面
      uni.navigateTo({
        url: '/charging/customer-service'
      });
    },

    // 跳转到车辆管理页面
    navigateToVehicles() {
      // 跳转到车辆管理页面
      uni.navigateTo({
        url: '/charging/vehicles'
      });
    },

    // 跳转到运维管理页面
    navigateToOperationManagement() {
      // 跳转到运维管理页面
      uni.navigateTo({
        url: '/charging/operation-management'
      });
    },

    // 跳转到V2G服务页面
    navigateToV2GService() {
      uni.navigateTo({
        url: '/charging/v2g-service'
      });
    },

    // 获取微信客服二维码
    fetchWechatQrCode() {
      // 从store或本地存储获取用户ID
      const userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo') || {};
      const userId = userInfo.userId || userInfo.id || '';

      // 如果没有用户ID，使用默认值811
      const finalUserId = userId;

      // 使用导入的接口函数获取二维码
      getWechatCustomerServiceQrCode(finalUserId)
        .then(res => {
          // 正确处理API返回格式: {"status":200,"msg":"...","data":"..."}
          if (res.data) {
            // 添加完整域名前缀
            this.wechatQrCodeUrl = `https://iems.neiic.com${res.data}`;
          } else {
            // 失败时使用默认二维码URL
            this.wechatQrCodeUrl = `https://iems.neiic.com/handleWechatImageFile?userId=${finalUserId}`;
          }
        })
        .catch(error => {
          console.error('获取微信客服二维码失败:', error);
          // 失败时使用默认二维码URL
          this.wechatQrCodeUrl = `/handleWechatImageFile?userId=${finalUserId}`;
        })
        .finally(() => {
          console.log('微信客服二维码URL:', this.wechatQrCodeUrl);
        });
    },


  }
};

</script>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(to bottom, #c4deff, #ffffff);
  padding-bottom: 120rpx;
  /* 适配底部导航栏高度 */
  box-sizing: border-box;
  overflow: hidden;
}

/* 自定义导航栏样式 */
.custom-nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  background: linear-gradient(to bottom, #c4deff, #c4deff);
}

.nav-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 15px;
  box-sizing: border-box;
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
  justify-content: center;
  color: #333;
  font-size: 18px;
  font-weight: bold;
}

.content {
  padding: 0;
  margin-top: 91px;
  flex: 1;
  overflow-y: auto;
}

/* 用户信息卡片 */
.user-card {
  background: linear-gradient(120deg, #c4deff, #4488fb);
  ;
  padding: 20px 15px;
  color: #fff;
  margin: 15px;
  border-radius: 10px
}

.user-header {
  display: flex;
  align-items: center;
  margin-bottom: 30px;
}

.avatar {
  width: 110rpx;
  height: 110rpx;
  border-radius: 50% !important;
  background-color: rgba(255, 255, 255, 0.2);
  margin-right: 15px;
  display: block;
  /* 确保是块级元素 */
  overflow: hidden;
  /* 防止内容溢出 */
}

.user-info {
  flex: 1;
}

.user-main-info {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  justify-content: space-between;
}

/* 添加用户名称容器和箭头样式 */
.user-name-container {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.arrow-icon {
  margin-left: 5px;
  font-size: 14px;
  color: #fff;
}

/* 添加balance-section样式定义 */
.balance-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 10px;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 28px;
}


.balance-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0px 0px 0 5px;
  background: linear-gradient(to right, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0));
  border-radius: 28px;
}

.user-name {
  font-size: 18px;
  font-weight: bold;
  margin-right: 5px;
  color: #000000
}

/* 会员等级徽章样式 */
.green-pioneer-badge {
  font-size: 12px;
  background: linear-gradient(120deg, #e6f7ef, #22c55e);
  color: #fff;
  padding: 2px 10px;
  border-radius: 12px;
  display: inline-block;
  border: none;
  font-weight: 500;
}

.happy-charger-badge {
  font-size: 12px;
  background: linear-gradient(120deg, #e6f0ff, #60a5fa);
  color: #fff;
  padding: 2px 10px;
  border-radius: 12px;
  display: inline-block;
  border: none;
  font-weight: 500;
}

.green-master-badge {
  font-size: 12px;
  background: linear-gradient(120deg, #fff9e6, #f59e0b);
  color: #fff;
  padding: 2px 10px;
  border-radius: 12px;
  display: inline-block;
  border: none;
  font-weight: 500;
}

.green-energy-master-badge {
  font-size: 12px;
  background: linear-gradient(120deg, #e6f0ff, #3b82f6);
  color: #fff;
  padding: 2px 10px;
  border-radius: 12px;
  display: inline-block;
  border: none;
  font-weight: 500;
}

.coin-icon {
  width: 18px;
  height: 18px;
  margin-right: 4px;
  vertical-align: middle;
  margin: 10px 5px
}

.balance {
  font-size: 18px;
  font-weight: bold;
  color: #4488fb;
}

.recharge-btn {
  background: linear-gradient(90deg,
      #468afb,
      #a3ccff 50%,
      #468afb);
  ;
  color: #fff;
  border-radius: 25px;
  /* padding: 8px 20px; */
  font-size: 14px;
  font-weight: bold;
  border: none;
  margin: unset
}

/* 统计数据 */
.statistics {
  display: flex;
  justify-content: space-around;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.stat-item {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 5px;
}

.stat-label {
  display: block;
  font-size: 12px;
  opacity: 0.8;
}

/* 功能列表 */
.function-list {
  background-color: #fff;
  margin: 15px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  max-height: calc(100vh - 200px);
  overflow-y: auto;
}

.function-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 15px;
  border-bottom: 1px solid #f5f5f5;
}

.function-item:last-child {
  border-bottom: none;
}

.function-item:active {
  background-color: #f9f9f9;
}

.item-left {
  display: flex;
  align-items: center;
}

.item-text {
  margin-left: 12px;
  font-size: 16px;
  color: #333;
}

/* 微信客服弹窗样式 */
.popup-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.popup-content {
  background-color: white;
  border-radius: 16px;
  padding: 24px;
  width: 80%;
  max-width: 320px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.popup-title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 12px;
}

.popup-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  display: block;
  margin-bottom: 20px;
}

.qrcode-container {
  margin: 20px 0;
  padding: 16px;
  background-color: #f8f8f8;
  border-radius: 12px;
}

.qrcode {
  width: 160px;
  height: 160px;
}

.wechat-id {
  font-size: 14px;
  color: #333;
  display: block;
  margin: 12px 0 24px;
}

.close-btn {
  background-color: #4488fb;
  color: white;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 500;
  border: none;
  width: 60%;
  /* padding: 12px; */
  margin-top: 8px;
}

.close-btn:active {
  background-color: #3a76e0;
}

/* 版权信息样式 */
.copyright {
  font-family: 'FZLTHJW--GB1-0';
  font-size: 24rpx;
  color: #bbbbbb;
  text-align: left;
  padding: 20rpx 30rpx;
  margin-top: 20rpx;
  position: fixed;
  bottom: 120rpx;
  left: 0;
  right: 0;
  text-align: center;
  z-index: 10;
  background-color: #fff;
}

.notification-badge {
  background-color: #ff4d4f;
  color: white;
  border-radius: 10px;
  min-width: 20px;
  height: 20px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 6px;
  margin-right: 8px;
}

.item-right {
  display: flex;
  align-items: center;
}
</style>
