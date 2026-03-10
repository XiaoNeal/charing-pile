<template>
  <view class="sub-page">
    <!-- 自定义导航栏 - 设置更高z-index确保不被遮挡 -->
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
                <!-- 首页按钮 -->
                <view class="home-btn" @click="goHome">
                    <uni-icons type="home" size="20" color="#000"></uni-icons>
                </view>
            </view>
            <!-- 添加分界线 -->
            <view class="divider"></view>
            <!-- 标题 -->
            <view class="title">
                设置
            </view>
            <!-- 右侧按钮区域 -->
            <view class="right-btns">
                <view class="right-btn" v-for="(btn, index) in rightBtns" :key="index" @click="handleRightBtnClick(index)">
                    <uni-icons :type="btn.type" :size="btn.size || 20" :color="btn.color || '#000'"></uni-icons>
                </view>
            </view>
        </view>
    </view>

    <!-- 顶部背景（优化定位，避免覆盖内容） -->
    <view class="top-bg">
      <image class="bg-img" src="/static/bg.svg" mode="aspectFill"></image>
    </view>

    <!-- 用户信息区域（优化层级和样式） -->
    <view class="user-info-section">
      <view class="avatar-container" @click="goToPersonalInfo">
        <image class="avatar" :src="userInfo.avatar || '/static/logo.png'" mode="aspectFill"></image>
        <!-- 编辑图标 -->
        <view class="edit-icon">
          <uni-icons type="compose" size="16" color="#fff"></uni-icons>
        </view>
      </view>
      <view class="username">{{ userInfo.username || userInfo.mobile_phone || '未登录' }}</view>
      <view class="user-desc" v-if="userInfo.mobile_phone">手机号：{{ hideMobile(userInfo.mobile_phone) }}</view>
    </view>


    <view class="demand-response-container">
      <view class="demand-response-header">
        <view class="title-with-icon">
          <uni-icons type="energy" size="36" color="#4285f4"></uni-icons>
          <text class="demand-response-title">需求响应</text>
        </view>
        <view class="custom-switch" :class="{ 'active': demandResponseEnabled }" @click="toggleSwitch">
          <view class="switch-track"></view>
          <view class="switch-thumb"></view>
        </view>
      </view>
      <view class="demand-response-note">
        <uni-icons type="info-circle" size="24" color="#4488fb"></uni-icons>
        <text>选择开启默认响应调峰，将不再发送通知询问</text>
      </view>
    </view>

    <!-- 核心设置区（卡片化，参考滴滴充电布局） -->
    <view class="settings-card">
      <!-- 需求响应开关（核心功能） -->
      <!-- <view class="setting-item demand-response-item" @click="toggleDemandResponse"
        :class="{ 'updating': isUpdatingResponseSetting }">
        <view class="item-left">
          <uni-icons type="switch" size="24" color="#4285f4"></uni-icons>
          <text class="item-title">需求响应</text>
        </view>
        <view class="item-right">
          <uni-switch v-model="demandResponseEnabled" color="#4285f4" @change="onDemandResponseChange"
            :disabled="isUpdatingResponseSetting"></uni-switch>
          <uni-icons v-if="isUpdatingResponseSetting" type="spinner-cycle" size="20" color="#4285f4"
            class="loading-icon"></uni-icons>
        </view>
      </view> -->




      <!-- 通知设置 -->
      <view class="setting-section">
        <!-- <view class="section-title">通知设置</view> -->

        <!-- 充电完成通知 -->
        <view class="setting-item">
          <view class="item-left">
            <uni-icons type="download" size="24" color="#4285f4"></uni-icons>
            <view class="item-content">
              <text class="item-title">充电完成通知</text>
              <!-- <text class="item-desc">充电完成后及时提醒</text> -->
            </view>
          </view>
          <view class="item-right">
            <view class="custom-switch" :class="{ 'active': notificationSettings.chargeComplete }"
              @click="toggleNotification('充电完成通知')">
              <view class="switch-track"></view>
              <view class="switch-thumb"></view>
            </view>
          </view>
        </view>

        <!-- 账单提醒 -->
        <view class="setting-item">
          <view class="item-left">
            <uni-icons type="wallet" size="24" color="#4285f4"></uni-icons>
            <view class="item-content">
              <text class="item-title">账单提醒</text>
              <!-- <text class="item-desc">生成新账单时通知</text> -->
            </view>
          </view>
          <view class="item-right">
            <view class="custom-switch" :class="{ 'active': notificationSettings.billReminder }"
              @click="toggleNotification('账单提醒')">
              <view class="switch-track"></view>
              <view class="switch-thumb"></view>
            </view>
          </view>
        </view>

        <!-- 活动通知 -->
        <view class="setting-item">
          <view class="item-left">
            <uni-icons type="gift" size="24" color="#4285f4"></uni-icons>
            <view class="item-content">
              <text class="item-title">活动通知</text>
              <!-- <text class="item-desc">优惠活动和促销信息</text> -->
            </view>
          </view>
          <view class="item-right">
            <view class="custom-switch" :class="{ 'active': notificationSettings.activity }"
              @click="toggleNotification('活动通知')">
              <view class="switch-track"></view>
              <view class="switch-thumb"></view>
            </view>
          </view>
        </view>


      </view>

      <!-- 缓存清理 -->
      <view class="setting-item" @click="clearCache">
        <view class="item-left">
          <uni-icons type="trash" size="24" color="#4285f4"></uni-icons>
          <text class="item-title">清理缓存</text>
        </view>
        <view class="item-right">
          <text class="cache-size">{{ cacheSize }}</text>
          <uni-icons type="arrowright" size="18" color="#ccc"></uni-icons>
        </view>
      </view>

      <!-- 账号安全 -->
      <view class="setting-item" @click="goToAccountSecurity">
        <view class="item-left">
          <uni-icons type="locked" size="24" color="#4285f4"></uni-icons>
          <text class="item-title">账号安全</text>
        </view>
        <view class="item-right">
          <uni-icons type="arrowright" size="18" color="#ccc"></uni-icons>
        </view>
      </view>

      <!-- 关于我们 -->
      <view class="setting-item" @click="goToAbout">
        <view class="item-left">
          <uni-icons type="info" size="24" color="#4285f4"></uni-icons>
          <text class="item-title">关于我们</text>
        </view>
        <view class="item-right">
          <text class="version-text">{{ version }}</text>
          <uni-icons type="arrowright" size="18" color="#ccc"></uni-icons>
        </view>
      </view>
    </view>

    <!-- 底部容器 -->
    <view class="bottom-container">
      <!-- 退出登录（独立卡片，参考滴滴充电样式） -->
      <view class="logout-card" v-if="userInfo.mobile_phone">
        <button class="logout-btn" @click="logout">
          <uni-icons type="sign-out" size="20" color="#ff4d4f"></uni-icons>
          <text>退出登录</text>
        </button>
      </view>

      <!-- 未登录提示 -->
      <view class="login-tip" v-else @click="goToLogin">
        <text class="tip-text">点击登录</text>
      </view>

      <!-- 版权信息 -->
      <view class="copyright">
        Copyright © {{ new Date().getFullYear() }} 国创能源互联网创新中心（广东）有限公司
      </view>
    </view>
  </view>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import manifest from '../../manifest.json'
import {
  updateUserIsAgreeControl,
  getUserIsAgreeControl
} from '@/api/devices.js'

export default {
  components: {},
  data() {
    return {
      demandResponseEnabled: false, // 需求响应开关状态
      cacheSize: '0MB', // 缓存大小
      version: 'V1.0.0', // 版本号
      saveSuccess: false, // 保存状态
      rightBtns: [ // 导航栏右侧按钮
        { type: 'setting', size: 20, color: '#000' }
      ],
      isClearing: false, // 缓存清理中
      isUpdatingResponseSetting: false, // 需求响应设置更新中
      // 通知设置
      notificationSettings: {
        chargeComplete: true, // 充电完成通知
        billReminder: true, // 账单提醒
        activity: true // 活动通知
      },
      // 通知类型映射
      notificationTypeMap: {
        '充电完成通知': 'chargeComplete',
        '账单提醒': 'billReminder',
        '活动通知': 'activity'
      },
      // 导航栏高度相关
      statusBarHeight: 0,
      navBarHeight: 0,
      contentHeight: 44
    }
  },
  computed: {
    ...mapState(['userInfo'])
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
  },
  onLoad() {
    // 初始化版本号
    this.version = 'V' + (manifest.versionName || '1.0.0')
    // 计算缓存大小
    this.calculateCacheSize()
    // 获取需求响应设置
    this.fetchDemandResponseSetting()
    // 检查版本更新
    this.checkVersionUpdate()
    // 加载通知设置
    this.loadNotificationSettings()
  },
  methods: {
    ...mapMutations(['SET_LOGOUT']),

    // 隐藏手机号中间4位
    hideMobile(mobile) {
      return mobile.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
    },

    // 获取需求响应设置（缓存+接口）
    // async fetchDemandResponseSetting() {
    //   try {
    //     // 1. 优先从缓存获取
    //     const cachedSetting = uni.getStorageSync('demandResponseSetting')
    //     if (cachedSetting !== undefined && cachedSetting !== null) {
    //       this.demandResponseEnabled = cachedSetting
    //       return
    //     }

    //     // 2. 缓存无数据则调用接口
    //     if (!this.userInfo.userId) return
    //     const response = await getUserIsAgreeControl(this.userInfo.userId)
    //     if (response?.status === 200) {
    //       this.demandResponseEnabled = response.data === 1
    //       // 更新缓存
    //       uni.setStorageSync('demandResponseSetting', this.demandResponseEnabled)
    //     }
    //   } catch (error) {
    //     console.error('获取需求响应设置失败:', error)
    //   }
    // },


    async fetchDemandResponseSetting() {
      try {
        // 1. 先尝试从缓存获取
        const cachedSetting = uni.getStorageSync('demandResponseSetting');
        console.log('从缓存获取到的需求响应设置:', cachedSetting, typeof cachedSetting);
        // 确保cachedSetting不是undefined、null、空字符串或空值
        if (cachedSetting !== undefined && cachedSetting !== null && cachedSetting !== '') {
          this.demandResponseEnabled = cachedSetting;
          console.log('从缓存加载需求响应设置:', cachedSetting);
          // return; // 如果缓存中有值，直接返回，不再调用接口
        }

        // 2. 缓存中没有，从接口获取
        // console.log('缓存中没有需求响应设置，尝试从接口获取');

        // 获取用户ID
        const userId = this.userInfo?.userId;

        // 调用接口获取设置
        const response = await getUserIsAgreeControl(userId);

        console.log('接口返回原始数据:', response);

        if (response && response.status === 200 && response.data !== undefined) {
          // 将0/1转换为布尔值，1表示开启，0表示关闭
          const settingValue = response.data === 1;
          this.demandResponseEnabled = settingValue;
          console.log('从接口加载需求响应设置:', settingValue);

          // 更新缓存
          uni.setStorageSync('demandResponseSetting', settingValue);
          console.log('需求响应设置已保存到缓存:', settingValue);
        } else {
          console.log('接口返回数据无效或失败，使用默认值');
        }
      } catch (error) {
        console.error('获取需求响应设置失败:', error);
        // 出错时使用默认值
      }
    },
    // back() {
    //   uni.navigateBack()
    // },

    // 需求响应开关变更
    async onDemandResponseChange(value) {
      if (this.isUpdatingResponseSetting) return // 防止重复操作

      // 确认对话框配置
      const confirmConfig = value ? {
        title: '开启需求响应',
        content: '\n确认开启需求响应，将不再发送通知询问。',
        confirmText: '确认开启',
        cancelText: '再想想'
      } : {
        title: '关闭需求响应',
        content: '确定要关闭需求响应吗？',
        confirmText: '确认关闭',
        cancelText: '取消'
      }

      // 使用回调方式显示确认对话框，避免Promise返回值结构问题
      uni.showModal(confirmConfig).then(confirmRes => {
        console.log('用户点击确认:', confirmRes)
        if (!confirmRes.confirm) {
          // 用户取消，恢复原来的状态
          this.demandResponseEnabled = !value
          return
        }

        // 调用接口保存设置
        this.saveDemandResponseSetting(value)
      }).catch(error => {
        console.error('showModal出错:', error)
        // 出错时恢复原来的状态
        this.demandResponseEnabled = !value
      })
    },

    // 兼容旧的开关点击事件
    toggleSwitch() {
      this.demandResponseEnabled = !this.demandResponseEnabled
      // this.onDemandResponseChange(this.demandResponseEnabled)
      this.showDemandResponseConfirmation(this.demandResponseEnabled)
    },


    // 显示需求响应确认对话框
    showDemandResponseConfirmation(enabled) {
      // 根据开启/关闭状态设置不同的对话框内容
      const modalConfig = enabled ? {
        title: '开启需求响应',
        content: '\n确认开启需求响应，将不再发送通知询问。',
        successToast: '需求响应已开启',
        cancelState: false,
        failState: false
      } : {
        title: '关闭需求响应',
        content: '确定要关闭需求响应通知吗？',
        successToast: '需求响应已关闭',
        cancelState: true,
        failState: true
      };

      uni.showModal({
        title: modalConfig.title,
        content: modalConfig.content,
        success: async (res) => {
          if (res.confirm) {
            // 用户确认后，调用接口更新状态
            this.demandResponseEnabled = enabled;
            await this.saveDemandResponseSetting(enabled);

            if (this.saveSuccess) {
              uni.showToast({
                title: modalConfig.successToast,
                icon: 'success',
                duration: 2000
              });
            } else {
              // 保存失败，恢复为相反状态
              this.demandResponseEnabled = !enabled;
            }
          } else {
            // 用户取消操作，恢复为取消状态
            this.demandResponseEnabled = modalConfig.cancelState;
          }
        },
        fail: () => {
          // 对话框失败时，恢复为失败状态
          this.demandResponseEnabled = modalConfig.failState;
        }
      });
    },



    // 需求响应开关点击事件
    toggleDemandResponse() {
      if (this.isUpdatingResponseSetting) return // 防止重复点击
      this.demandResponseEnabled = !this.demandResponseEnabled
      this.onDemandResponseChange(this.demandResponseEnabled)
    },

    // 保存需求响应设置到服务器
    async saveDemandResponseSetting(enabled) {
      try {
        // 显示加载状态
        this.isUpdatingResponseSetting = true

        if (!this.userInfo.userId) {
          uni.showToast({ title: '请先登录', icon: 'none' })
          this.demandResponseEnabled = !enabled
          return
        }

        const isAgreeControl = enabled ? 1 : 0
        // 更新用户是否同意控制时，传入flexibilityRatio参数（响应程度参数，0-1范围）
        const response = await updateUserIsAgreeControl(this.userInfo.userId, isAgreeControl, 1)

        if (response?.status === 200) {
          // 更新缓存
          uni.setStorageSync('demandResponseSetting', enabled)

          // 显示成功提示
          uni.showToast({
            title: enabled ? '需求响应已开启' : '需求响应已关闭',
            icon: 'success',
            duration: 2000
          })
          this.saveSuccess = true
        } else {
          throw new Error(response?.message || '保存失败')
        }
      } catch (error) {
        console.error('保存需求响应设置失败:', error)
        // 恢复原来的状态
        this.demandResponseEnabled = !enabled
        this.saveSuccess = false

        // 显示错误提示
        uni.showToast({
          title: error.message || '保存失败，请重试',
          icon: 'none',
          duration: 2000
        })
      } finally {
        // 隐藏加载状态
        this.isUpdatingResponseSetting = false
      }
    },

    // 计算缓存大小
    calculateCacheSize() {
      try {
        uni.getStorageInfo({
          success: (res) => {
            const size = res.currentSize || 0
            this.updateCacheSizeDisplay(size)
          },
          fail: () => {
            this.cacheSize = '0MB'
          }
        })
      } catch (error) {
        this.cacheSize = '0MB'
      }
    },

    // 格式化缓存大小显示
    updateCacheSizeDisplay(bytes) {
      const size = Number(bytes)
      if (isNaN(size)) {
        this.cacheSize = '0MB'
        return
      }
      if (size < 1024) {
        this.cacheSize = `${size}B`
      } else if (size < 1024 * 1024) {
        this.cacheSize = `${(size / 1024).toFixed(1)}KB`
      } else {
        this.cacheSize = `${(size / (1024 * 1024)).toFixed(1)}MB`
      }
    },

    // 清理缓存
    async clearCache() {
      if (this.isClearing) return
      if (this.cacheSize === '0MB') {
        uni.showToast({ title: '暂无缓存可清理', icon: 'none' })
        return
      }

      const confirmRes = await uni.showModal({
        title: '清理缓存',
        content: `确定要清理${this.cacheSize}的缓存吗？`,
        confirmText: '清理',
        cancelText: '取消'
      })

      if (confirmRes.confirm) {
        this.isClearing = true
        try {
          // 保存通知设置
          const notificationCache = {}
          for (const [displayName] of Object.entries(this.notificationTypeMap)) {
            const cacheKey = `app_notification_${displayName}`
            notificationCache[cacheKey] = uni.getStorageSync(cacheKey)
          }

          // 清理本地存储
          uni.clearStorage()
          // 清理临时文件（如图片缓存）
          uni.getSavedFileList({
            success: (res) => {
              res.fileList.forEach(file => {
                uni.removeSavedFile({ filePath: file.filePath })
              })
            }
          })

          // 恢复通知设置
          for (const [key, value] of Object.entries(notificationCache)) {
            uni.setStorageSync(key, value)
          }

          // 更新缓存显示
          this.cacheSize = '0MB'
          uni.showToast({ title: '缓存清理成功', icon: 'success' })
        } catch (error) {
          console.error('清理缓存失败:', error)
          uni.showToast({ title: '清理失败，请重试', icon: 'none' })
        } finally {
          this.isClearing = false
        }
      }
    },

    // 加载通知设置
    loadNotificationSettings() {
      // 遍历所有通知类型，从缓存加载状态
      for (const [displayName, key] of Object.entries(this.notificationTypeMap)) {
        const cacheKey = `app_notification_${displayName}`
        const cachedValue = uni.getStorageSync(cacheKey)
        // 只有明确设置为false才关闭，否则默认为true
        if (cachedValue === false) {
          this.notificationSettings[key] = false
        }
      }
    },

    // 切换通知开关
    toggleNotification(displayName) {
      const key = this.notificationTypeMap[displayName]
      if (!key) return

      // 切换状态
      this.notificationSettings[key] = !this.notificationSettings[key]

      // 保存到缓存
      const cacheKey = `app_notification_${displayName}`
      uni.setStorageSync(cacheKey, this.notificationSettings[key])

      // 显示操作结果
      uni.showToast({
        title: `${displayName.replace('通知', '')}已${this.notificationSettings[key] ? '开启' : '关闭'}`,
        icon: 'success',
        duration: 1500
      })
    },

    // 检查版本更新
    checkVersionUpdate() {
      // 获取当前运行平台
      // const platform = uni.getSystemInfoSync().platform

      // console.log('当前运行平台:', platform)


      uni.getSystemInfo({
        success: (res) => {
          console.log('当前平台信息:', res)
          if (res.uniPlatform === "mp-weixin" && typeof wx !== 'undefined') {

          } else {
            // 模拟版本检测接口调用
            // 实际项目中替换为真实的版本检测接口
            setTimeout(() => {
              // 假设最新版本是V1.0.1
              const latestVersion = 'V1.0.1'
              if (this.version !== latestVersion) {
                uni.showModal({
                  title: '版本更新',
                  content: `检测到新版本${latestVersion}，是否立即更新？`,
                  confirmText: '更新',
                  cancelText: '稍后',
                  success: (res) => {
                    if (res.confirm) {
                      // 跳转到更新页面或下载地址
                      uni.showToast({ title: '正在跳转更新...', icon: 'none' })
                    }
                  }
                })
              }
            }, 1000)
          }
        }
      });
    },

    // 退出登录
    async logout() {
      // 为了使用 await 关键字，需要将 success 回调函数改为 async 函数
      uni.showModal({
        title: '提示',
        content: '确定要退出登录吗？',
        success: async (res) => {
          if (res.confirm) {

            uni.reLaunch({
              url: '/pages/login/login'
            });
            uni.clearStorageSync();
            this.$store.commit('SET_LOGOUT');
            await this.$store.dispatch('user/logout');

          }
        }
      });
    },

    // 导航栏右侧按钮点击
    handleRightBtnClick(index) {
      if (index === 0) {
        uni.showToast({ title: '更多设置待开发', icon: 'none' })
      }
    },
    
    // 返回上一页
    navigateBack() {
      uni.navigateBack();
    },

    // 直接返回首页
    goHome() {
      uni.redirectTo({
        url: '/pages/index/index'
      });
    },

    // 跳转页面方法
    goToPersonalInfo() {
      if (!this.userInfo.mobile_phone) {
        this.goToLogin()
        return
      }
      uni.navigateTo({ url: '/pages/setting/personal-info' })
    },
    goToAccountSecurity() {
      if (!this.userInfo.mobile_phone) {
        this.goToLogin()
        return
      }
      uni.navigateTo({ url: '/pages/profile/security' })
    },
    goToAbout() {
      uni.navigateTo({
        url: `/pages/profile/about?version=${this.version}`
      })
    },
    goToLogin() {
      uni.navigateTo({ url: '/pages/login/login' })
    }
  }
}
</script>

<style scoped lang="scss">
.sub-page {
  height: 100vh;
  min-height: 100vh;
  background: linear-gradient(to bottom, #f5f7fa, #ffffff);
  padding-bottom: 30rpx;
  overflow-y: auto;
  box-sizing: border-box;
}

/* 自定义导航栏样式 */
.custom-nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  // background-color: #fff;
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
  align-items: center;
  //justify-content: center;
  color: #000;
  font-size: 18px;
  font-weight: bold;
}

/* 右侧按钮区域样式 */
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

/* 分界线样式 */
.divider {
  width: 1px;
  background-color: rgba(0, 0, 0, 0.1);
  height: 20px;
}

// 顶部背景
.top-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 30%;
  z-index: 0;
  pointer-events: none;

  .bg-img {
    width: 100%;
    height: 100%;
    opacity: 0.8;
  }
}

// 用户信息区域
.user-info-section {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 15rpx 0 20rpx;
  margin-top: 0;

  .avatar-container {
    position: relative;
    width: 140rpx;
    height: 140rpx;
    border-radius: 50%;
    overflow: hidden;
    border: 5rpx solid rgba(255, 255, 255, 0.8);
    margin-bottom: 12rpx;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);

    .avatar {
      width: 100%;
      height: 100%;
    }

    .edit-icon {
      position: absolute;
      bottom: 0;
      right: 0;
      width: 34rpx;
      height: 34rpx;
      background: #4285f4;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  .username {
    font-size: 32rpx;
    color: #333;
    margin-bottom: 6rpx;
    line-height: 1.2;
  }

  .user-desc {
    font-size: 22rpx;
    color: #666;
    line-height: 1.2;
  }
}

// 设置卡片
.settings-card {
  margin: 0 30rpx 200rpx; /* 增加底部边距，确保内容不被底部固定区域遮挡 */
  background: #fff;
  border-radius: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  overflow: hidden;

  .setting-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18rpx 30rpx;
    border-bottom: 1px solid #f5f5f5;
    transition: all 0.2s ease;
    line-height: 1.2;

    &:last-child {
      border-bottom: none;
    }

    &:active {
      background-color: #f8f9fa;
      transform: translateX(2rpx);
    }

    .item-left {
      display: flex;
      align-items: center;
      gap: 20rpx;
      flex: 1;

      .item-title {
        font-size: 30rpx;
        color: #333;
        font-weight: 500;
        line-height: 1.2;
      }
    }

    .item-content {
      margin-left: 0;
      flex: 1;
    }

    .item-desc {
      font-size: 22rpx;
      color: #999;
      margin-top: 3rpx;
      line-height: 1.2;
    }

    .item-right {
      display: flex;
      align-items: center;
      gap: 15rpx;
    }

    .cache-size {
      font-size: 26rpx;
      color: #999;
    }

    .version-text {
      font-size: 26rpx;
      color: #999;
    }
  }
}

// 底部容器
.bottom-container {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #fff;
  z-index: 99;
  padding-bottom: env(safe-area-inset-bottom, 20rpx);
}

// 退出登录卡片
.logout-card {
  position: relative;
  margin: 12rpx 30rpx 0;
  z-index: 1;

  .logout-btn {
    width: 100%;
    height: 80rpx;
    line-height: 80rpx;
    background: #fff;
    border: 1px solid #ff4d4f;
    border-radius: 16rpx;
    font-size: 30rpx;
    color: #ff4d4f;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10rpx;
    box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);

    &:active {
      background: #fef0f0;
    }
  }
}

// 未登录提示
.login-tip {
  position: relative;
  margin: 12rpx 30rpx 0;
  height: 80rpx;
  background: #fff;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
  z-index: 1;

  .tip-text {
    font-size: 30rpx;
    color: #4285f4;
  }
}

/* 需求响应样式 */
.demand-response-container {
  margin: 88rpx 30rpx 20rpx;
  padding: 20rpx;
  background: linear-gradient(135deg, #ffffff 0%, #f8faff 100%);
  border-radius: 24rpx;
  box-shadow: 0 6rpx 24rpx rgba(0, 0, 0, 0.1);
  z-index: 1;
  position: relative;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid #f0f5ff;
}

.demand-response-container:active {
  box-shadow: 0 8rpx 30rpx rgba(0, 0, 0, 0.15);
  transform: translateY(-3rpx);
}

.demand-response-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12rpx;
  padding: 0;
}

.title-with-icon {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.demand-response-title {
  font-size: 34rpx;
  color: #2c3e50;
  font-weight: 600;
  letter-spacing: 0.5rpx;
  line-height: 1.2;
}

.demand-response-note {
  display: flex;
  align-items: flex-start;
  gap: 14rpx;
  padding: 16rpx;
  background: #f8fbff;
  border-radius: 16rpx;
  border-left: 4rpx solid #4488fb;
  font-size: 24rpx;
  color: #5470c6;
  line-height: 1.4;
  margin-top: 8rpx;
}

.demand-response-note uni-icons {
  margin-top: 2rpx;
  flex-shrink: 0;
}

/* 通知设置样式 */
.setting-section {
  margin: 0;
  background-color: #fff;
  border-radius: 0;
  padding: 0;
  box-shadow: none;
  border-bottom: 1px solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }
}

.section-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #333;
  padding: 16rpx 30rpx 10rpx;
  background-color: #fafafa;
  border-bottom: 1px solid #f0f0f0;
  line-height: 1.2;
}

/* 确保内容不遮挡导航栏 */
.sub-page {
  padding-top: 91px;
  /* 导航栏高度，确保内容从导航栏下方开始 */
  min-height: 100vh;
  background-color: #f8f9fa;
  box-sizing: border-box;
  /* 确保padding不会增加容器总高度 */
}

/* 自定义开关样式 */
.custom-switch {
  position: relative;
  display: inline-block;
  width: 110rpx;
  height: 56rpx;
  cursor: pointer;
  transition: all 0.3s ease;
  margin: 0;
  z-index: 2;
}

.custom-switch:active .switch-track {
  transform: scale(1.05);
  transition: transform 0.15s ease;
}

.switch-track {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #e0e0e0;
  border-radius: 56rpx;
  transition: background-color 0.3s ease, transform 0.15s ease;
  box-shadow: inset 0 2rpx 6rpx rgba(0, 0, 0, 0.15);
}

.custom-switch.active .switch-track {
  background-color: #4285f4;
  box-shadow: 0 3rpx 12rpx rgba(66, 133, 244, 0.4), inset 0 2rpx 6rpx rgba(0, 0, 0, 0.1);
}

.switch-thumb {
  position: absolute;
  top: 5rpx;
  left: 5rpx;
  width: 46rpx;
  height: 46rpx;
  background-color: white;
  border-radius: 50%;
  box-shadow: 0 3rpx 12rpx rgba(0, 0, 0, 0.2);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease;
  z-index: 1;
}

.custom-switch.active .switch-thumb {
  transform: translateX(54rpx);
  box-shadow: 0 5rpx 16rpx rgba(66, 133, 244, 0.3);
}

// 版权信息
.copyright {
  position: relative;
  bottom: 0;
  left: 0;
  width: 100%;
  text-align: center;
  font-size: 20rpx;
  color: #999;
  padding: 12rpx 30rpx 0;
  box-sizing: border-box;
  background-color: #fff;
  z-index: 1;
  margin-top: 10rpx;
  line-height: 1.2;
}
</style>