<template>
    <view class="login-page">
        <!-- 登录卡片 -->
        <view class="login-card">
            <!-- 标题区域 -->
            <view class="brand">
                <image class="brand-logo" src="@/static/welcome.svg" mode="aspectFit"></image>
                <image class="brand-title" src="https://iems.neiic.com/wechatImage/images/slogan.png" mode="aspectFit"></image>
            </view>

            <!-- 微信登录方式（仅loginType为wechat且非新用户时显示） -->
            <view class="login-switch" v-if="loginType === 'wechat' && !showWechatRegister">
                <button class="wechat-btn" open-type="getUserInfo" @getuserinfo="handleWechatAuth"
                    :disabled="!agreeAgreement">
                    <image class="wechat-icon" src="@/static/wechat.svg"></image>
                    <text>微信登录</text>
                </button>

                <button class="switch-btn" @click="switchLoginType('sms')">
                    <text>使用短信验证登录</text>
                </button>
            </view>

            <!-- 微信新用户完善信息表单（仅系统识别为新用户后显示） -->
            <view class="wechat-register-form" v-if="showWechatRegister">
                <!-- <view class="form-title">完善信息完成注册</view>
                <view class="form-desc">首次登录，需要补充以下信息</view> -->

                <!-- 昵称输入（带错误提示） -->
                <!-- <view class="input-item">
                    <text class="label">昵称</text>
                    <input type="nickname" placeholder="请输入您的昵称" v-model="wechatUserInfo.nickname"
                        @input="wechatUserInfo.nickname = $event.target.value.trim()" />
                    <text class="error-tip"
                        v-if="wechatUserInfo.nickname !== undefined && wechatUserInfo.nickname.trim() === ''">
                        请输入有效昵称（不能为空格）
                    </text>
                </view> -->

                <!-- 头像上传（带错误提示） -->
                <!-- <view class="input-item avatar-upload">
                    <text class="label">头像</text>
                    <view class="avatar-container">
                        <image class="avatar-img" :src="wechatUserInfo.avatarUrl || '@/static/default-avatar.png'"
                            mode="aspectFill"></image>
                        <button class="upload-btn" open-type="chooseAvatar" @chooseavatar="onChooseAvatar">选择头像</button>
                    </view>
                    <text class="error-tip" v-if="!wechatUserInfo.avatarUrl">请上传头像</text>
                </view> -->

                <!-- 手机号输入（带错误提示） -->
                <view class="input-item">
                    <text class="label">手机号</text>
                    <input type="number" placeholder="请输入手机号" v-model="wechatUserInfo.phone" maxlength="11"
                        @input="validatePhoneForWechat" />
                    <text class="error-tip" v-if="wechatUserInfo.phone && !isWechatPhoneValid">
                        请输入11位有效手机号
                    </text>
                </view>

                <!-- 验证码输入（带错误提示） -->
                <view class="input-item">
                    <text class="label">验证码</text>
                    <input type="number" placeholder="请输入验证码" v-model="wechatUserInfo.verifyCode" maxlength="6" />
                    <button class="get-code-btn" :disabled="wechatCountDown > 0 || !isWechatPhoneValid"
                        @click="getWechatVerifyCode">
                        {{ wechatCountDown > 0 ? `${wechatCountDown}秒后重试` : '获取验证码' }}
                    </button>
                    <text class="error-tip" v-if="wechatUserInfo.verifyCode && wechatUserInfo.verifyCode.length !== 6">
                        请输入6位验证码
                    </text>
                </view>

                <!-- 提交按钮（已移除倒计时限制） -->
                <button class="wechat-btn" :disabled="!isWechatFormValid" style="color:#fff"
                    @click="submitWechatRegister">
                    完成注册
                </button>

                <!-- 返回按钮 -->
                <view class="switch-login-type">
                    <text class="switch-text" @click="cancelWechatRegister">返回登录</text>
                </view>
            </view>

            <!-- 短信登录表单（仅loginType为sms时显示） -->
            <view class="sms-login-form" v-if="loginType === 'sms'">
                <!-- 手机号输入（带错误提示） -->
                <view class="input-item">
                    <text class="label">手机号</text>
                    <input type="number" placeholder="请输入手机号" v-model="phoneNumber" maxlength="11"
                        @input="validatePhone" />
                    <text class="error-tip" v-if="phoneNumber && !isPhoneValid">
                        请输入11位有效手机号
                    </text>
                </view>

                <!-- 验证码输入（带错误提示） -->
                <view class="input-item">
                    <text class="label">验证码</text>
                    <input type="number" placeholder="请输入验证码" v-model="verifyCode" maxlength="6" />
                    <button class="get-code-btn" :disabled="countDown > 0 || !isPhoneValid" @click="getVerifyCode">
                        {{ countDown > 0 ? `${countDown}秒后重试` : '获取验证码' }}
                    </button>
                    <text class="error-tip" v-if="verifyCode && verifyCode.length !== 6">
                        请输入6位验证码
                    </text>
                </view>

                <!-- 协议勾选（带未勾选提示） -->
                <view class="agreement">
                    <checkbox :checked="agreeAgreement" @click="agreeAgreement = !agreeAgreement"
                        @change="onAgreementChange" class="agreement-checkbox"></checkbox>
                    <text class="agreement-text">
                        阅读并同意我们的
                        <text class="link" @click="showAgreement('service')">《服务协议与隐私条款》</text>
                        以及
                        <text class="link" @click="showAgreement('privacy')">《个人信息保护指引》</text>
                    </text>
                    <text class="error-tip agreement-error" v-if="!agreeAgreement && (phoneNumber && verifyCode)">
                        请先同意协议才能登录
                    </text>
                </view>

                <!-- 登录按钮（已移除倒计时限制） -->
                <button class="wechat-btn" :disabled="!isSmsFormValid" style="color:#fff" @click="smsLoginOrRegister">
                    登录
                </button>
            </view>

            <!-- 切换登录方式（仅短信登录时显示） -->
            <view class="switch-login-type" v-if="loginType === 'sms'">
                <text class="switch-text" @click="switchLoginType('wechat')">切换至微信登录</text>
            </view>

            <!-- 协议勾选（仅微信登录非注册状态显示） -->
            <view class="agreement" v-if="loginType === 'wechat' && !showWechatRegister">
                <checkbox :checked="agreeAgreement" @click="agreeAgreement = !agreeAgreement"
                    @change="onAgreementChange" class="agreement-checkbox"></checkbox>
                <text class="agreement-text">
                    阅读并同意我们的
                    <text class="link" @click="showAgreement('service')">《服务协议与隐私条款》</text>
                    以及
                    <text class="link" @click="showAgreement('privacy')">《个人信息保护指引》</text>
                </text>
            </view>
        </view>

        <view class="copyright">
            Copyright © {{ new Date().getFullYear() }} 国创能源互联网创新中心（广东）有限公司
        </view>
    </view>
</template>

<script>
import { wechatLoginByTel, sendSmsCode, wxLoginApi, wxRegisterApi, uploadAvatar } from '@/api/user'
import { decrypt, aesMinEncrypt } from "@/utils/decryptData.js"
export default {
    data() {
        return {
            // 基础状态
            agreeAgreement: false,       // 协议勾选状态
            loginType: 'wechat',         // 登录类型：wechat/sms
            showWechatRegister: false,   // 是否显示微信注册表单（新用户标识）

            // 表单有效性标识（控制按钮禁用）
            isWechatFormValid: false,    // 微信注册表单是否有效
            isSmsFormValid: false,       // 短信登录表单是否有效

            // 短信登录信息
            phoneNumber: '',             // 手机号
            verifyCode: '',              // 验证码
            countDown: 0,                // 倒计时（仅控制获取验证码按钮）
            timer: null,                 // 计时器
            isPhoneValid: false,         // 手机号格式是否有效
            lastCountDown: 0,            // 用于暂停/恢复倒计时

            // 微信注册补充信息（仅新用户使用）
            wechatUserInfo: {
                nickname: '',            // 昵称
                avatarUrl: '',           // 头像URL
                phone: '',               // 手机号
                verifyCode: ''           // 验证码
            },
            wechatCountDown: 0,          // 微信注册验证码倒计时（仅控制获取验证码按钮）
            wechatTimer: null,           // 微信验证码计时器
            isWechatPhoneValid: false,   // 微信注册手机号有效性
            tempWechatCode: '',          // 临时存储微信登录code
            avatarUrl: ''
        };
    },
    watch: {
        // 实时监听微信注册表单字段变化，更新有效性状态
        'wechatUserInfo': {
            deep: true,
            handler() {
                const { nickname, avatarUrl, phone, verifyCode } = this.wechatUserInfo;
                this.isWechatFormValid =
                    nickname.trim() !== '' &&    // 昵称非空（去空格）
                    !!avatarUrl &&               // 头像已上传
                    this.isWechatPhoneValid &&   // 手机号格式正确
                    verifyCode.length === 6;     // 验证码6位（已移除倒计时限制）
            }
        },

        // 短信登录表单字段监听（触发有效性更新）
        'phoneNumber'() { this.updateSmsFormValid(); },
        'verifyCode'() { this.updateSmsFormValid(); },
        'agreeAgreement'() { this.updateSmsFormValid(); },
        'isPhoneValid'() { this.updateSmsFormValid(); }
    },
    methods: {
        // 切换登录方式（重置表单状态）
        switchLoginType(type) {
            this.loginType = type;
            if (type === 'sms') {
                // 切换到短信登录：重置表单+更新有效性
                this.phoneNumber = '';
                this.verifyCode = '';
                this.isPhoneValid = false;
                this.updateSmsFormValid();
            } else {
                // 切换到微信登录：清除倒计时+重置注册表单
                this.clearCountDown();
                this.cancelWechatRegister();
            }
        },

        // 微信授权登录（核心：点击后系统判断是否新用户）
        handleWechatAuth(e) {
            if (!this.agreeAgreement) {
                uni.showToast({ title: '请先同意协议', icon: 'none' });
                return;
            }

            if (e.detail.userInfo) {
                uni.showLoading({ title: '登录中...' });
                // 1. 获取微信登录code
                wx.login({
                    success: (loginRes) => {
                        if (loginRes.code) {
                            // 2. 调用后端接口验证用户状态（新老用户判断）
                            this.checkWechatUserStatus(loginRes.code, e.detail.userInfo);
                        } else {
                            uni.hideLoading();
                            uni.showToast({ title: '获取登录信息失败', icon: 'none' });
                        }
                    },
                    fail: (err) => {
                        uni.hideLoading();
                        uni.showToast({ title: '微信登录失败', icon: 'none' });
                        console.error('微信登录失败:', err);
                    }
                });
            } else {
                uni.showToast({ title: '请授权后再登录', icon: 'none' });
            }
        },

        // 检查微信用户状态（新用户/老用户）
        checkWechatUserStatus(code, userInfo) {
            wxLoginApi(code).then(res => {
                uni.hideLoading();
                if (res.code === 200) {
                    if (res.data.newUser) { // 注：实际项目需删除||true，按后端返回判断
                        // 新用户：显示完善信息表单
                        this.showWechatRegister = true;
                        this.tempWechatCode = code;
                        // 预填微信信息（去空格处理）
                        this.wechatUserInfo.nickname = (userInfo.nickName || '').trim();
                        this.wechatUserInfo.avatarUrl = userInfo.avatarUrl || '';
                    } else {
                        // 老用户：直接登录成功
                         console.log(res, "-------121-----------------")
                        this.saveLoginState(res.data);
                        uni.showToast({ title: '登录成功', icon: 'success' });
                        uni.navigateTo({ url: '/pages/index/index' });
                    }
                } else {
                    uni.showToast({ title: res.message || '登录失败，请重试', icon: 'none' });
                }
            }).catch(err => {
                uni.hideLoading();
                uni.showToast({ title: '网络异常，登录失败', icon: 'none' });
                console.error('微信登录接口错误:', err);
            });
        },

        // 微信新用户-选择头像
        onChooseAvatar(e) {
            const { avatarUrl } = e.detail;
            if (!avatarUrl) {
                return uni.showToast({ title: '头像选择失败，请重试', icon: 'none' });
            }
            // 更新头像
            this.wechatUserInfo.avatarUrl = avatarUrl;
            console.log('头像更新成功:', this.wechatUserInfo.avatarUrl);
        },

        // 微信新用户-验证手机号
        validatePhoneForWechat() {
            this.isWechatPhoneValid = /^1[3-9]\d{9}$/.test(this.wechatUserInfo.phone);
        },

        // 微信新用户-获取验证码
        getWechatVerifyCode() {
            if (!this.isWechatPhoneValid) {
                return uni.showToast({ title: '请输入正确的手机号', icon: 'none' });
            }

            uni.showLoading({ title: '发送中...' });
            sendSmsCode(this.wechatUserInfo.phone).then(res => {
                uni.hideLoading();
                if (res.code == 200) {
                    uni.showToast({ title: '验证码发送成功', icon: 'success' });
                    this.startWechatCountDown();
                } else {
                    uni.showToast({ title: res.message || '发送失败', icon: 'none' });
                }
            }).catch(err => {
                uni.hideLoading();
                uni.showToast({ title: '发送失败，请重试', icon: 'none' });
            });
        },

        // 微信新用户-开始倒计时（仅控制获取验证码按钮）
        startWechatCountDown() {
            this.wechatCountDown = 60;
            this.wechatTimer = setInterval(() => {
                this.wechatCountDown > 0 ? this.wechatCountDown-- : this.clearWechatCountDown();
            }, 1000);
        },

        // 微信新用户-清除倒计时
        clearWechatCountDown() {
            if (this.wechatTimer) {
                clearInterval(this.wechatTimer);
                this.wechatTimer = null;
            }
            this.wechatCountDown = 0;
        },

        // 微信新用户-提交注册信息
        submitWechatRegister() {
            const { nickname, avatarUrl, phone, verifyCode } = this.wechatUserInfo;

            // 兜底校验
            // if (nickname.trim() === '') {
            //     return uni.showToast({ title: '请输入有效昵称', icon: 'none' });
            // }
            // if (!avatarUrl) {
            //     return uni.showToast({ title: '请上传头像', icon: 'none' });
            // }
            if (!this.isWechatPhoneValid) {
                return uni.showToast({ title: '请输入11位有效手机号', icon: 'none' });
            }
            if (verifyCode.length !== 6) {
                return uni.showToast({ title: '请输入6位验证码', icon: 'none' });
            }

            uni.showLoading({ title: '注册中...' });
            wx.login({
                success: (res) => {
                    if (res.code) {
                        this.tempWechatCode = res.code;

                        // 调用微信注册接口（改为普通HTTP请求，不需要头像）
                        uni.request({
                            url: 'https://iems.neiic.com/SsoServer/wechatRegisterFile',
                            method: 'POST',
                            header: {
                                'content-type': 'application/x-www-form-urlencoded'
                            },
                            data: {
                                'code': res.code,
                                // 'wxNickName': this.wechatUserInfo.nickname,
                                'tel': this.wechatUserInfo.phone,
                                'telCode': this.wechatUserInfo.verifyCode
                            },
                            success: (uploadRes) => {
                                try {
                                    let resultData = uploadRes.data;
                                    // 清理首尾多余的引号
                                    if (resultData && typeof resultData === 'string') {
                                        // 去除首尾可能存在的多余引号
                                        resultData = resultData.trim();
                                        if (resultData.startsWith('"') && resultData.endsWith('"')) {
                                            resultData = resultData.substring(1, resultData.length - 1);
                                        } else if (resultData.startsWith('\"') && resultData.endsWith('\"')) {
                                            resultData = resultData.substring(2, resultData.length - 2);
                                        }
                                    }

                                    // 解析返回的JSON数据
                                    const result = JSON.parse(decrypt(resultData));
                                    uni.hideLoading();

                                    console.log(result, 1111111111111111112222, resultData, uploadRes, result.code == 200)
                                    if (result.code == 200) {
                                        uni.showToast({ title: '注册成功', icon: 'success' });
                                        this.saveLoginState(result.data);

                                        uni.navigateTo({ url: '/pages/index/index' });
                                    } else {
                                        uni.showToast({ title: result.message || '注册失败', icon: 'none' });
                                    }
                                } catch (e) {
                                    uni.hideLoading();
                                    console.error('数据解析或解密失败:', e);
                                    uni.showToast({ title: '注册失败，数据解析错误', icon: 'none' });
                                }
                            },
                            fail: (error) => {
                                uni.hideLoading();
                                uni.showToast({ title: '注册失败，请重试', icon: 'none' });
                                console.error('微信注册失败:', error);
                            }
                        });

                        // uni.downloadFile({
                        //     url: this.wechatUserInfo.avatarUrl,
                        //     success: (downloadRes) => {
                        //         console.log(downloadRes)
                        //         if (downloadRes.statusCode === 200) {


                        //             uni.hideLoading();
                        //             if (res.success) {
                        //                 this.saveLoginState(res.data);
                        //                 this.showWechatRegister = false;
                        //                 uni.showToast({ title: '注册成功', icon: 'success' });
                        //                 uni.navigateTo({ url: '/charging/home' });
                        //             } else {
                        //                 uni.showToast({ title: res.message || '注册失败', icon: 'none' });
                        //             }

                        //         }

                        //     }
                        // })
                    }
                },
                fail: (err) => {
                    uni.hideLoading();
                    uni.showToast({ title: '获取微信code失败', icon: 'none' });
                }
            });
        },

        // 取消微信注册（重置表单）
        cancelWechatRegister() {
            this.showWechatRegister = false;
            this.clearWechatCountDown();
            // 重置微信注册表单
            this.wechatUserInfo = {
                nickname: '',
                avatarUrl: '',
                phone: '',
                verifyCode: ''
            };
            this.isWechatFormValid = false;
        },

        // 短信登录-验证手机号格式
        validatePhone() {
            this.isPhoneValid = /^1[3-9]\d{9}$/.test(this.phoneNumber);
        },

        // 短信登录-获取验证码
        getVerifyCode() {
            if (!this.isPhoneValid) {
                return uni.showToast({ title: '请输入正确的手机号', icon: 'none' });
            }

            uni.showLoading({ title: '发送中...' });
            sendSmsCode(this.phoneNumber).then(res => {
                uni.hideLoading();
                if (res.code == 200) {
                    uni.showToast({ title: '验证码发送成功', icon: 'success' });
                    this.startCountDown();
                } else {
                    uni.showToast({ title: res.message || '发送失败', icon: 'none' });
                }
            }).catch(err => {
                uni.hideLoading();
                uni.showToast({ title: '发送失败，请重试', icon: 'none' });
            });
        },

        // 短信登录-开始倒计时（仅控制获取验证码按钮）
        startCountDown() {
            this.countDown = 60;
            this.timer = setInterval(() => {
                this.countDown > 0 ? this.countDown-- : this.clearCountDown();
            }, 1000);
        },

        // 短信登录-清除倒计时
        clearCountDown() {
            if (this.timer) {
                clearInterval(this.timer);
                this.timer = null;
            }
            this.countDown = 0;
        },

        // 短信登录/注册
        smsLoginOrRegister() {
            // 兜底校验
            if (!this.agreeAgreement) {
                return uni.showToast({ title: '请先同意服务协议与隐私条款', icon: 'none' });
            }
            if (!this.isPhoneValid) {
                return uni.showToast({ title: '请输入11位有效手机号', icon: 'none' });
            }
            if (this.verifyCode.length !== 6) {
                return uni.showToast({ title: '请输入6位验证码', icon: 'none' });
            }

            uni.showLoading({ title: '登录中...' });
            wechatLoginByTel(this.phoneNumber, this.verifyCode).then(res => {
                uni.hideLoading();
                if (res.code == 200) {
                    console.log(res, "-------121-----------------")
                    this.saveLoginState(res.data);
                    const message = res.data.newUser ? '注册并登录成功' : '登录成功';
                    uni.showToast({ title: message, icon: 'success' });
                    uni.navigateTo({ url: '/pages/index/index' });
                } else {
                    uni.showToast({ title: res.message || '操作失败', icon: 'none' });
                }
            }).catch(err => {
                uni.hideLoading();
                uni.showToast({ title: '网络异常，登录失败', icon: 'none' });
            });
        },

        // 统一存储登录状态
        saveLoginState(res) {
            try {
                console.log('用户信息:',res, res.data);
                this.$store.commit("SET_LOGIN", {
                    isLogin: true,
                    userId: res.id,
                    userName: res.user_name,
                    mobile_phone: res.mobile_phone,
                    balance: res.accountBalance,
                    avatarUrl: "https://iems.neiic.com" + res.wxAvaterUrl
                });
            } catch (e) {
                console.error('存储登录状态失败:', e);
                uni.showToast({ title: '登录状态存储失败', icon: 'none' });
            }
        },

        // 协议勾选状态变化
        onAgreementChange(e) {
            this.agreeAgreement = e.detail.checked;
        },

        // 展示协议详情
        showAgreement(type) {
            const url = type === 'service'
                ? '/pages/agreement/serviceAgreement'
                : '/pages/agreement/privacyPolicy';
            uni.navigateTo({ url });
        },

        // 短信登录表单有效性更新（已移除倒计时限制）
        updateSmsFormValid() {
            this.isSmsFormValid =
                this.phoneNumber.trim() !== '' &&  // 手机号非空
                this.isPhoneValid &&               // 手机号格式正确
                this.verifyCode.length === 6 &&    // 验证码6位
                this.agreeAgreement;               // 已同意协议
        }
    },

    // 页面生命周期处理
    onHide() {
        // 暂停短信倒计时
        if (this.timer) {
            this.lastCountDown = this.countDown;
            clearInterval(this.timer);
            this.timer = null;
        }
        // 暂停微信注册倒计时
        this.clearWechatCountDown();
    },
    onShow() {
        // 恢复短信倒计时
        if (this.lastCountDown > 0 && !this.timer) {
            this.countDown = this.lastCountDown;
            this.startCountDown();
        }
        // 初始化表单有效性状态
        this.updateSmsFormValid();
        this.$nextTick(() => {
            this.wechatUserInfo = { ...this.wechatUserInfo }; // 触发微信表单校验
        });
    },
    onUnload() {
        // 清除所有倒计时
        this.clearCountDown();
        this.clearWechatCountDown();
    }
};
</script>

<style scoped>
/* 页面基础布局 */
.login-page {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background-color: #f8f8f8;
    padding: 60rpx 0;
}

/* 登录卡片容器 */
.login-card {
    width: 85%;
    max-width: 500px;
    padding: 60rpx 40rpx;
    text-align: center;
}

/* 标题区域 */
.brand {
    display: flex;
    flex-direction: column;
    align-items: center;
   /* // margin-bottom: 80rpx; */
}

.brand-logo {
    width: 120px;
    height: 40px;
    margin-bottom: 30rpx;
}

.brand-title {
    /* width: 190px;
    height: 70px; */
    margin-bottom: 20rpx;
}

/* 微信注册表单 */
.wechat-register-form {
    margin: 40rpx 0;
}

.form-title {
    font-size: 36rpx;
    color: #333;
    font-weight: bold;
    margin-bottom: 10rpx;
    text-align: left;
}

.form-desc {
    font-size: 28rpx;
    color: #666;
    text-align: left;
    margin-bottom: 50rpx;
}

/* 输入项基础样式 */
.input-item {
    position: relative;
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-bottom: 40rpx;
    border-bottom: 2rpx solid #e0e0e0;
    padding-bottom: 20rpx;
}

.label {
    font-size: 30rpx;
    color: #333;
    margin-right: 30rpx;
    font-weight: 500;
    width: 120rpx;
}

input {
    flex: 1;
    font-size: 32rpx;
    color: #333;
    border: none;
    outline: none;
    background: transparent;
    height: 60rpx;
    line-height: 60rpx;
}

input:focus {
    color: #4488FB;
}

/* 头像上传样式 */
.avatar-upload {
    align-items: flex-start;
    padding-top: 10rpx;
}

.avatar-container {
    flex: 1;
    display: flex;
    align-items: center;
}

.avatar-img {
    width: 100rpx;
    height: 100rpx;
    border-radius: 50%;
    margin-right: 30rpx;
}

.upload-btn {
    background: #f0f0f0;
    color: #666;
    font-size: 28rpx;
    padding: 15rpx 30rpx;
    border-radius: 8rpx;
}

/* 验证码按钮样式 */
.get-code-btn {
    width: 220rpx;
    height: 80rpx;
    line-height: 80rpx;
    background: #4488FB;
    color: #fff;
    font-size: 28rpx;
    border-radius: 10rpx;
    border: none;
}

.get-code-btn:disabled {
    background: rgba(68, 136, 251, 0.4);
    color: rgba(255, 255, 255, 0.7);
}

/* 主按钮样式 */
.wechat-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(to left, rgba(196, 222, 255, 0.996), rgb(68, 136, 251));
    color: #fff;
    font-size: 34rpx;
    height: 100rpx;
    line-height: 100rpx;
    border-radius: 24rpx;
    border: none;
    font-weight: 500;
    box-shadow: 0 8rpx 20rpx rgba(68, 136, 251, 0.4);
    margin: 30px 0;
}

.switch-btn {
    background: #D3E2FD;
    border-radius: 12px;
    color: #2d6ed0;
    margin-top: 20rpx;
}

.wechat-icon {
    width: 50rpx;
    height: 50rpx;
    margin-right: 20rpx;
    vertical-align: middle;
}

/* 错误提示样式 */
.error-tip {
    position: absolute;
    bottom: -28rpx;
    left: 120rpx;
    font-size: 24rpx;
    color: #ff4d4f;
    line-height: 1.2;
}

/* 头像上传错误提示位置调整 */
.avatar-upload .error-tip {
    left: 0;
    bottom: -28rpx;
}

/* 协议区域样式 */
.agreement {
    display: flex;
    justify-content: center;
    font-size: 26rpx;
    color: #666;
    margin-top: 40rpx;
    line-height: 1.6;
    /* flex-wrap: wrap; */
}

.agreement-checkbox {
    transform: scale(0.9);
    margin-right: 10rpx;
}

.link {
    color: #1d8afe;
}

/* 协议未勾选提示样式 */
.agreement-error {
    position: relative;
    left: 0;
    top: 10rpx;
    display: block;
    text-align: left;
    margin-left: 40rpx;
    width: 100%;
}

/* 切换登录方式按钮样式 */
.switch-login-type {
    margin: 40rpx 0;
    text-align: center;
}

.switch-text {
    font-size: 30rpx;
    color: #4488FB;
    text-decoration: underline;
    cursor: pointer;
    transition: color 0.3s ease;
}

.switch-text:active {
    color: #2d6ed0;
}

/* 响应式调整 */
@media (max-height: 600px) {
    .login-card {
        padding: 40rpx 30rpx;
    }

    .brand {
        margin-bottom: 50rpx;
    }

    .input-item {
        margin-bottom: 35rpx;
    }

    .agreement {
        margin-top: 40rpx;
    }
}

.copyright {
    font-family: 'FZLTHJW--GB1-0';
    font-size: 24rpx;
    color: #bbbbbb;
    text-align: left;
    padding: 20rpx 30rpx;
    margin-top: 20rpx;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    text-align: center;
    z-index: 10;
}
</style>
