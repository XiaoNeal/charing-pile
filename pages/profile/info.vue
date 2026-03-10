<template>
  <view class="container">
    <!-- 导航栏 - 使用custom-nav-bar组件 -->
    <custom-nav-bar title="个人信息" :showBack="true" :showHome="true" :bgColor="'#f5f8fe'" titleAlign="center"
      textColor="#333" :titleSize="18"></custom-nav-bar>

    <!-- 个人信息模块 -->
    <view class="info-card">
      <!-- 头像 -->
      <view class="avatar-section">
        <text class="info-label">头像</text>
        <view class="right-content">
          <image :src="userInfo.avatar || '/static/logo.png'" mode="aspectFill" class="avatar"></image>
          <button class="arrow-button" type="button" open-type="chooseAvatar" @chooseavatar="onChooseAvatar"><uni-icons
              type="right" size="25" color="#999" class="arrow-icon"></uni-icons></button>
        </view>
      </view>

      <!-- 昵称 -->
      <!-- <view class="info-item" @click="showModifyDialog(1)"> -->
      <view class="info-item" @click="showModifyDialog(1)">
        <text class="info-label">昵称</text>
        <view class="right-content">
          <text class="info-value">{{ userInfo.nickname || userInfo.userName }}</text>
          <uni-icons type="right" size="25" color="#999" class="arrow-icon"></uni-icons>
        </view>
      </view>

      <!-- 手机号 -->
      <view class="info-item" style="border-bottom: unset">
        <text class="info-label">手机号</text>
        <view class="right-content">
          <text class="info-value">{{ formatPhone(userInfo.mobile_phone) }}</text>
          <!-- <uni-icons type="right" size="16" color="#999" class="arrow-icon"></uni-icons> -->
        </view>
      </view>
    </view>

    <!-- 修改信息弹窗 - 美化后 -->
    <uni-popup ref="modifyPopup" type="center" :mask-click="false" mask-opacity="0.5">
      <view class="popup-content">
        <view class="popup-header">
          <text class="popup-title">{{ dialogTitle }}</text>
          <uni-icons type="close" size="20" color="#999" class="close-icon" @click="closeModifyDialog"></uni-icons>
        </view>

        <!-- 昵称修改 -->
        <view v-if="currentDialogType === 1" class="form-content">
          <text class="form-tip">请输入新用户名（2-20个字符，支持中英文）</text>
          <div class="input-container">
            <uni-icons type="user" size="24" color="#007aff" class="input-icon"></uni-icons>
            <input class="form-input" type="nickname" v-model="tempUserName" placeholder="请输入新昵称" maxlength="20">
          </div>
          <view class="button-group">
            <button class="cancel-btn" @click="closeModifyDialog">取消</button>
            <button class="confirm-btn" @click="confirmModify">确定</button>
          </view>
        </view>

        <!-- 手机号修改 -->
        <view v-if="currentDialogType === 2" class="form-content">
          <div class="input-container">
            <!-- <uni-icons type="phone" size="24" color="#007aff" class="input-icon"></uni-icons> -->
            <input class="form-input" type="text" v-model="tempPhone" placeholder="请输入新手机号" maxlength="11"
              inputmode="tel">
          </div>
          <div class="input-container code-container">
            <uni-icons type="code" size="24" color="#007aff" class="input-icon"></uni-icons>
            <input class="form-input code-input" type="text" v-model="verificationCode" placeholder="请输入6位验证码"
              maxlength="6" inputmode="numeric">
            <button class="code-btn" :disabled="isCounting || !tempPhone || tempPhone.length !== 11"
              @click="getVerificationCode">
              {{ verificationCodeText }}
            </button>
          </div>
          <view class="button-group">
            <button class="cancel-btn" @click="closeModifyDialog">取消</button>
            <button class="confirm-btn"
              :disabled="!tempPhone || tempPhone.length !== 11 || !verificationCode || verificationCode.length !== 6"
              @click="confirmModify">
              确定
            </button>
          </view>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script>
import { mapState } from 'vuex';
import customNavBar from './components/custom-nav-bar.vue';
import { updateUserInfo, sendSmsCode, updateWxUserInfo } from '@/api/user.js';
import uniPopup from '@dcloudio/uni-ui/lib/uni-popup/uni-popup.vue';
// 1. 首先在文件顶部导入解密工具
import { decrypt } from '@/utils/decryptData.js';
export default {
  components: {
    customNavBar,
    uniPopup
  },
  data() {
    return {
      setUserName: '',
      setUserPhone: '',
      setUserPassword: '',
      isOK: true,
      oldPassword: '',
      isAdmin: null,
      // 弹窗相关数据
      currentDialogType: null, // 1: 昵称, 2: 手机号
      dialogTitle: '',
      tempUserName: '',
      tempPhone: '',
      verificationCode: '',
      verificationCodeText: '获取验证码',
      countdown: 0,
      isCounting: false,
      timer: null
    }
  },
  computed: {
    ...mapState(['userInfo']), // 直接从根state获取userInfo
  },
  onLoad: function (option) {

    console.log(this.userInfo, "00000000000000001")
    console.log()
    this.isAdmin = option && option.admin
  },
  onUnload() {
    // 清除定时器
    if (this.timer) {
      clearInterval(this.timer)
    }
  },
  methods: {
    navigateBack() {
      uni.navigateBack()
    },
    // 显示修改弹窗
    showModifyDialog(type) {
      this.currentDialogType = type
      this.dialogTitle = type === 1 ? '更改用户名' : '更改手机号'

      // 重置表单数据
      this.tempUserName = this.userInfo.nickname || this.userInfo.userName || ''
      this.tempPhone = ''
      this.verificationCode = ''

      // 显示弹窗
      this.$refs.modifyPopup.open()
    },
    // 关闭修改弹窗
    closeModifyDialog() {
      this.$refs.modifyPopup.close()
    },
    // 获取验证码
    getVerificationCode() {
      if (!this.tempPhone || this.tempPhone.length !== 11) {
        uni.showToast({
          title: '请输入正确的手机号',
          icon: 'none'
        })
        return
      }

      // 修复：直接传入手机号字符串，而不是对象
      sendSmsCode(this.tempPhone).then(res => {
        // 修复：根据API返回的code字段判断成功状态
        if (res && res.code === 200) {
          uni.showToast({
            title: res.msg || '验证码发送成功',
            icon: 'success'
          })
          this.startCountdown()
        } else {
          uni.showToast({
            title: res.msg || '验证码发送失败',
            icon: 'none'
          })
        }
      }).catch(() => {
        uni.showToast({
          title: '验证码发送失败',
          icon: 'none'
        })
      })
    },
    // 开始倒计时
    startCountdown() {
      this.isCounting = true
      this.countdown = 60
      this.verificationCodeText = `${this.countdown}s后重发`

      this.timer = setInterval(() => {
        this.countdown--
        this.verificationCodeText = `${this.countdown}s后重发`

        if (this.countdown <= 0) {
          clearInterval(this.timer)
          this.isCounting = false
          this.verificationCodeText = '获取验证码'
        }
      }, 1000)
    },
    // 确认修改
    confirmModify() {
      if (this.currentDialogType === 1) {
        // 修改昵称
        if (!this.tempUserName.trim()) {
          uni.showToast({
            title: '昵称不能为空',
            icon: 'none'
          })
          return
        }

        // 调用修改昵称API
        updateWxUserInfo(this.tempUserName, this.userInfo.userId).then(res => {
          console.log('昵称修改响应:', res);
          if (res.code === 200 || res.success) {
            // 更新本地用户信息
            this.userInfo.userName = this.tempUserName;
            // 更新store中的用户信息
            this.$store.commit('updateUserInfo', {
              ...this.$store.state.userInfo,
              userName: this.tempUserName
            });

            uni.showToast({
              title: '昵称修改成功',
              icon: 'success'
            })
            this.closeModifyDialog()
            // 可触发事件通知其他组件更新用户信息
          } else {
            uni.showToast({
              title: res.message || '昵称修改失败',
              icon: 'none'
            })
          }
        }).catch(err => {
          console.error('昵称修改失败:', err);
          uni.showToast({
            title: '网络异常，修改失败',
            icon: 'none'
          })
        })
      }
    },
    // 头像上传方法实现
    changeAvatar() {
      uni.showActionSheet({
        itemList: ['从相册选择', '拍照'],
        success: (res) => {
          let sourceType = [];
          if (res.tapIndex === 0) {
            sourceType = ['album'];
          } else if (res.tapIndex === 1) {
            sourceType = ['camera'];
          }

          uni.chooseImage({
            count: 1,
            sizeType: ['compressed'],
            sourceType: sourceType,
            success: (res) => {
              const tempFilePaths = res.tempFilePaths;
              const tempFilePath = tempFilePaths[0];

              // 显示上传中提示
              uni.showLoading({
                title: '上传中...'
              });

              // 构造请求参数
              const form = JSON.stringify({
                CodeId: this.userInfo.userId, // 从用户信息或store中获取userId
              });

              console.log('上传参数:', form);

              // 调用实际的头像上传接口
              uni.uploadFile({
                url: 'https://iems.neiic.com/SsoServer/upload/imageByCodeId',
                filePath: tempFilePath,
                name: 'file',
                header: {

                },
                formData: {
                  'CodeId': this.userInfo.userId
                },
                success: (uploadFileRes) => {
                  uni.hideLoading();
                  try {
                    const data = JSON.parse(uploadFileRes.data);
                    if (data.code === 200 && data.data && data.data.imagePath) {
                      // 上传成功，更新头像
                      this.avatarUrl = data.data.imagePath;
                      // 更新用户信息中的头像
                      this.userInfo.avatar = data.data.imagePath;
                      // 更新store中的用户头像
                      this.$store.commit('SET_AVATAR', data.data.imagePath);

                      uni.showToast({
                        title: '头像更新成功',
                        icon: 'success'
                      });
                    } else {
                      uni.showToast({
                        title: data.message || '上传失败',
                        icon: 'none'
                      });
                    }
                  } catch (e) {
                    console.error('头像上传响应解析失败:', e);
                    uni.showToast({
                      title: '上传失败，请重试',
                      icon: 'none'
                    });
                  }
                },
                fail: (err) => {
                  uni.hideLoading();
                  console.error('头像上传失败:', err);
                  uni.showToast({
                    title: '网络异常，上传失败',
                    icon: 'none'
                  });
                }
              });
            },
            fail: () => {
              uni.showToast({
                title: '选择图片失败',
                icon: 'none'
              });
            }
          });
        }
      });
    },

    // 添加在methods中
    onChooseAvatar(e) {
      // 获取微信返回的头像临时文件路径
      const { avatarUrl } = e.detail;

      // 显示上传中提示
      uni.showLoading({
        title: '上传中...'
      });

      // 构造请求参数
      const userId = this.userInfo.memberId || this.userInfo.id || this.userInfo.userName;

      if (!userId) {
        uni.hideLoading();
        uni.showToast({
          title: '用户信息缺失，请重新登录',
          icon: 'none'
        });
        return;
      }

      console.log('上传参数 userId:', avatarUrl);

      // 调用实际的头像上传接口
      uni.uploadFile({
        url: 'https://iems.neiic.com/SsoServer/upload/imageByCodeId',
        filePath: avatarUrl,
        name: 'file',
        header: {
          // 可以根据需要添加token等认证信息
          // 'Authorization': 'Bearer ' + this.userInfo.token
        },
        formData: {
          'CodeId': this.userInfo.userId,
        },


        // 2. 在onChooseAvatar方法中修改数据处理逻辑
        success: (uploadFileRes) => {
          uni.hideLoading();
          try {
            // 去除uploadFileRes.data前后的字符串
            let rawData = uploadFileRes.data;
            // 移除前后的双引号
            const cleanData = rawData.replace(/^"+|"+$/g, '');

            // 直接对清理后的数据进行解密
            const decryptedData = decrypt(cleanData);
            console.log('解密后数据:', decryptedData, cleanData, uploadFileRes);
            const data = JSON.parse(decryptedData);

            console.log('上传成功:', data, uploadFileRes);
            if (data.status === 200) {
              // 上传成功，使用服务端返回的图片路径更新头像
              this.avatarUrl = 'https://iems.neiic.com' + data.data;
              // 更新用户信息中的头像
              this.userInfo.avatar = this.avatarUrl;
              // 更新store中的用户头像
              this.$store.commit('SET_AVATAR', this.avatarUrl);

              uni.showToast({
                title: '头像更新成功',
                icon: 'success'
              });
            } else {
              uni.showToast({
                title: data.message || '上传失败',
                icon: 'none'
              });
            }
          } catch (e) {
            console.error('头像上传响应解析失败:', e);
            uni.showToast({
              title: '上传失败，请重试',
              icon: 'none'
            });
          }
        },
        fail: (err) => {
          uni.hideLoading();
          console.error('头像上传失败:', err);
          uni.showToast({
            title: '网络异常，上传失败',
            icon: 'none'
          });
        }
      });
    },
    formatPhone(phone) {
      // 格式化手机号，中间四位用*代替
      try {
        const phoneStr = String(phone || '');
        console.log('格式化手机号:', phoneStr, typeof phoneStr);

        // 验证11位手机号格式
        if (phoneStr.length === 11 && /^\d{11}$/.test(phoneStr)) {
          return phoneStr.substring(0, 3) + '****' + phoneStr.substring(7);
        }

        // 非标准格式返回原始字符串
        return phoneStr;
      } catch (error) {
        console.error('格式化手机号时出错:', error);
        return '';
      }
    }
  }
}
</script>

<style scoped lang="scss">
.container {
  height: 100%;
  // background-color: #f5f8fe;
}

.info-card {
  background-color: #fff;
  margin: 15px;
  border-radius: 12px;
  overflow: hidden;
  margin-top: 91px;
  padding: 10px;
}

.avatar-section {
  display: flex;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #f5f5f5;
}

.right-content {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  margin-right: 10px;
}

.info-label {
  font-size: 16px;
  color: #333;
  min-width: 80px;
}

.arrow-icon {
  margin-left: 5px;
}

.info-item {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 60px;
  padding: 15px;
  border-bottom: 1px solid #f5f5f5;
}

/* 弹窗核心样式 - 美化后 */
.popup-content {
  width: 90%;
  max-width: 700rpx;
  background-color: #fff;
  border-radius: 24rpx;
  overflow: hidden;
  box-shadow: 0 10rpx 40rpx rgba(0, 0, 0, 0.12);
  transform: translateY(-20rpx);
  animation: popupSlideIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

/* 弹窗入场动画 */
@keyframes popupSlideIn {
  from {
    opacity: 0;
    transform: translateY(-40rpx) scale(0.96);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* 弹窗头部 */
.popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 36rpx 30rpx;
  background: linear-gradient(135deg, #f8fafc, #f1f5f9);
  position: relative;
}

/* 头部底部渐变分割线 */
.popup-header::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 30rpx;
  right: 30rpx;
  height: 1rpx;
  background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
}

/* 弹窗标题 */
.popup-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #1e293b;
  letter-spacing: 1rpx;
}

/* 关闭按钮交互 */
.close-icon {
  padding: 12rpx;
  border-radius: 50%;
  transition: all 0.2s ease;
}

.close-icon:hover {
  background-color: #f1f5f9;
}

.close-icon:active {
  transform: rotate(90deg) scale(0.9);
  background-color: #e2e8f0;
}

/* 表单内容区 */
.form-content {
  padding: 50rpx 40rpx;
  display: flex;
  flex-direction: column;
  gap: 36rpx;
}

/* 表单提示文本 */
.form-tip {
  font-size: 28rpx;
  color: #64748b;
  padding: 0 4rpx;
  font-weight: 500;
  line-height: 1.4;
}

/* 输入框容器 */
.input-container {
  position: relative;
  background-color: #fff;
  border: 2rpx solid #e2e8f0;
  border-radius: 16rpx;
  box-shadow: inset 0 2rpx 4rpx rgba(0, 0, 0, 0.02);
  transition: all 0.3s ease;
}

/* 输入框聚焦状态 */
.input-container:focus-within {
  border-color: #007aff;
  box-shadow: inset 0 2rpx 4rpx rgba(0, 122, 255, 0.05), 0 0 0 8rpx rgba(0, 122, 255, 0.08);
}

/* 输入框图标 */
.input-icon {
  position: absolute;
  left: 30rpx;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1;
  transition: color 0.3s ease;
}

.input-container:focus-within .input-icon {
  color: #007aff;
}

/* 输入框样式 */
.form-input {
  width: 100%;
  height: 100rpx;
  padding: 0 10rpx 0 10rpx;
  font-size: 32rpx;
  color: #1e293b;
  background-color: transparent;
  box-sizing: border-box;
  letter-spacing: 0.5rpx;
}

.form-input::placeholder {
  color: #a5b4fc;
  font-size: 30rpx;
  letter-spacing: 0;
}

.form-input:focus {
  outline: none;
}

/* 验证码输入框容器 */
.code-container {
  display: flex;
  align-items: center;
  padding-right: 12rpx;
}

.code-input {
  flex: 1;
  padding-right: 20rpx;
}

/* 验证码按钮样式 */
.code-btn {
  min-width: 220rpx;
  height: 80rpx;
  line-height: 80rpx;
  margin-left: 12rpx;
  border-radius: 12rpx;
  font-size: 28rpx;
  font-weight: 500;
  transition: all 0.3s ease;
  background-color: linear-gradient(to left, rgba(196, 222, 255, 0.996), rgb(68, 136, 251));
  color: #fff;
  border: none;
}

.code-btn:not(:disabled) {
  background-color: linear-gradient(to left, rgba(196, 222, 255, 0.996), rgb(68, 136, 251));
  box-shadow: 0 4rpx 12rpx rgba(0, 122, 255, 0.2);
}

.code-btn:not(:disabled):hover {
  background-color: linear-gradient(to left, rgba(196, 222, 255, 0.996), rgb(68, 136, 251));
}

.code-btn:not(:disabled):active {
  transform: scale(0.96);
  box-shadow: 0 2rpx 6rpx rgba(0, 122, 255, 0.15);
}

.code-btn:disabled {
  background-color: #f1f5f9;
  color: #94a3b8;
  box-shadow: none;
  cursor: not-allowed;
}

/* 底部按钮组 */
.button-group {
  display: flex;
  gap: 24rpx;
  margin-top: 12rpx;
}

/* 取消按钮 */
.cancel-btn {
  flex: 1;
  height: 104rpx;
  line-height: 104rpx;
  border-radius: 16rpx;
  font-size: 34rpx;
  font-weight: 600;
  transition: all 0.3s ease;
  border: 2rpx solid #e2e8f0;
  background-color: #fff;
  color: #64748b;
}

.cancel-btn:hover {
  background-color: #f8fafc;
}

.cancel-btn:active {
  background-color: #f1f5f9;
  transform: scale(0.98);
}

/* 确认按钮 */
.confirm-btn {
  flex: 1;
  height: 104rpx;
  line-height: 104rpx;
  border-radius: 16rpx;
  font-size: 34rpx;
  font-weight: 600;
  transition: all 0.3s ease;
  border: none;
  background: linear-gradient(135deg, #007aff, #0056b3);
  color: #fff;
  box-shadow: 0 6rpx 20rpx rgba(0, 122, 255, 0.25);
}

.confirm-btn:not(:disabled):hover {
  background: linear-gradient(135deg, #0066cc, #004aa8);
}

.confirm-btn:not(:disabled):active {
  transform: scale(0.98);
  box-shadow: 0 4rpx 12rpx rgba(0, 122, 255, 0.15);
}

.confirm-btn:disabled {
  background: linear-gradient(135deg, #e2e8f0, #cbd5e1);
  color: #94a3b8;
  box-shadow: none;
  cursor: not-allowed;
}

.arrow-button {
  width: 16px;
  height: 16px;
  background-color: transparent;
  border: none;
  padding: 0;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.arrow-button:active {
  opacity: 0.7;
}

.arrow-button::after {
  border: none;
  border-radius: unset;
}
</style>
