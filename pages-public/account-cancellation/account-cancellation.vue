<template>
	<view class="container">
		<!-- 优化的导航栏 -->
		<u-navbar :title="confirmCancellation ? '手机验证' : '账户注销'" :leftIcon="'arrow-left'" @leftClick="goBack"
			:titleStyle="{ 'color': '#333', 'font-size': '36rpx', 'font-weight': 'bold' }" :placeholder="true"
			:bgColor="'#fff'" :leftIconColor="'#666'"></u-navbar>

		<u-toast ref="uToast"></u-toast>

		<!-- 内容区域 -->
		<view class="content">
			<!-- 注销须知 -->
			<view v-if="!confirmCancellation" class="notice-section">
				<view class="section-title">注销须知</view>
				<view class="notice-content">
					<p>注销国创云充帐号是不可恢复的操作，你应自行备份国创云充帐号相关的信息和数据。操作之前，请确认与国创云充帐号相关的所有服务均已进行妥善处理。</p>
		<p>请谨记：注销国创云充帐号，你将无法再使用国创云充帐号或找回你添加或绑定的任何内容或信息（即使你使用相同的手机号码再次注册并使用国创云充），包括但不限于：</p>
		<p>（1）你将无法登录、使用本国创云充帐号。</p>
		<p>（2）你国创云充帐号的个人资料和历史信息（包含昵称、头像、设备信息、发电报告、用电报告等）都将无法找回。</p>
		<p>（3）在国创云充帐号注销期间，如果你的国创云充帐号被他人投诉、被国家机关调查或者正处于诉讼、仲裁程序中，国创云充有权自行终止你国创云充帐号的注销而无需另行得到你的同意。</p>
				</view>

				<!-- 阅读协议勾选 -->
				<view class="agreement">
					<view class="checkbox-wrapper" @click="toggleAgreement">
						<view class="checkbox" :class="{ 'checked': isRead }">
							<uni-icons v-if="isRead" type="success" size="20" color="#fff"></uni-icons>
						</view>
						<text>我已阅读并知晓注销须知</text>
					</view>
				</view>
			</view>

			<!-- 手机验证 -->
			<view v-if="confirmCancellation" class="verification-section">
				<view class="section-title">手机验证</view>
				<view class="phone-info">
					注销账户将发送验证码至 {{ phone }}
				</view>

				<!-- 验证码输入 -->
				<view class="verification-code">
					<input type="number" placeholder="请输入验证码" v-model="verificationCodePassword" :disabled="!isGetCode"
						class="code-input">
					<text class="get-code-btn" :class="{ 'disabled': !isGetCode }" @click="getCodePassword">
						{{ verificationCodeText }}
					</text>
				</view>
			</view>

			<!-- 操作按钮 -->
			<view class="btn-section">
				<button class="action-btn" :class="{ 'disabled': !isRead && !confirmCancellation }"
					@click="confirmCancellation ? hereWeGo : nextStep">
					{{ confirmCancellation ? '确认注销' : '下一步' }}
				</button>
			</view>
		</view>
	</view>
</template>

<script>
// import {updateUserInfo,sendSmsCode} from "@/api/user.js"
import { sendSmsCode } from '../../api/user.js'
export default {
	data() {
		return {
			isRead: false,
			confirmCancellation: false,
			phone: '',
			verificationCodePassword: '',
			confirmPassword: true,
			countdown: 60,
			isGetCode: true,
			userPhone: '',
			verificationCodeText: '获取验证码',
		}
	},
	mounted() {
		this.phone = this.userPhone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
	},
	methods: {
		goBack() {
			console.log("11111111111111")
			uni.navigateBack()
		},
		toggleAgreement() {
			this.isRead = !this.isRead
		},
		hereWeGo() { //确认注销账户
			if (!this.verificationCodePassword) {
				this.showToast({
					type: 'error',
					icon: false,
					title: '失败主题',
					message: '验证码不能为空',
					iconUrl: 'https://cdn.uviewui.com/uview/demo/toast/error.png'
				})
				return
			}
			uni.showModal({
				content: '点击确认即注销该账号，数据将无法找回',
				title: '温馨提示'
			})
		},
		getCodePassword() { //修改密码时获取的验证码
			if (!this.isGetCode) return
			let timer = setInterval(() => {
				if (this.countdown == 0) {
					clearInterval(timer)
					this.verificationCodeText = '获取验证码'
					this.countdown = 60
					this.isGetCode = true
				} else {
					this.countdown--
					this.verificationCodeText = `${this.countdown}秒后重新获取`
					this.isGetCode = false
				}
			}, 1000)
			sendSmsCode(this.userPhone).then(res => {
			})
			this.confirmPassword = false
		},
		nextStep() {
			if (!this.isRead) {
				this.showToast({
					type: 'error',
					icon: false,
					title: '失败主题',
					message: '请先阅读并勾选同意服务条款',
					iconUrl: 'https://cdn.uviewui.com/uview/demo/toast/error.png'
				})
				return
			}
			this.confirmCancellation = true
		},
		showToast(params) {
			this.$refs.uToast.show({
				...params
			})
		}

	}
}
</script>

<style scoped lang="scss">
.container {
	background-color: #f8f9fa;
	min-height: 100vh;
}

.content {
	padding: 30rpx 30rpx 60rpx;
}

/* 通用样式 */
.section-title {
	font-size: 36rpx;
	font-weight: bold;
	color: #333;
	margin-bottom: 30rpx;
	text-align: center;
}

/* 注销须知区域 */
.notice-section {
	background-color: #fff;
	border-radius: 12rpx;
	padding: 40rpx;
	box-shadow: 0 2rpx 20rpx rgba(0, 0, 0, 0.05);
}

.notice-content {
	color: #666;
	font-size: 28rpx;
	line-height: 48rpx;
}

.notice-content p {
	margin-bottom: 24rpx;
	text-align: justify;
}

/* 协议勾选区域 */
.agreement {
	margin-top: 60rpx;
	text-align: center;
}

.checkbox-wrapper {
	display: flex;
	align-items: center;
	justify-content: center;
	color: #666;
	font-size: 28rpx;
}

.checkbox {
	width: 32rpx;
	height: 32rpx;
	border: 2rpx solid #ddd;
	border-radius: 6rpx;
	margin-right: 16rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	transition: all 0.3s ease;
}

.checkbox.checked {
	background-color: #3A40FF;
	border-color: #3A40FF;
}

/* 验证区域 */
.verification-section {
	background-color: #fff;
	border-radius: 12rpx;
	padding: 40rpx;
	box-shadow: 0 2rpx 20rpx rgba(0, 0, 0, 0.05);
}

.phone-info {
	color: #666;
	font-size: 28rpx;
	margin-bottom: 30rpx;
	text-align: center;
}

.verification-code {
	display: flex;
	align-items: center;
	justify-content: space-between;
	background-color: #f5f7fa;
	border-radius: 8rpx;
	height: 88rpx;
	padding: 0 24rpx;
}

.code-input {
	flex: 1;
	font-size: 28rpx;
	color: #333;
	background-color: transparent;
	border: none;
	outline: none;
}

.code-input::placeholder {
	color: #bbb;
}

.get-code-btn {
	color: #3A40FF;
	font-size: 28rpx;
	padding: 12rpx 0;
	min-width: 160rpx;
	text-align: right;
}

.get-code-btn.disabled {
	color: #bbb;
}

/* 按钮区域 */
.btn-section {
	margin-top: 60rpx;
	padding: 0 30rpx;
}

.action-btn {
	width: 100%;
	height: 96rpx;
	line-height: 96rpx;
	color: #fff;
	font-size: 32rpx;
	font-weight: 500;
	background-image: linear-gradient(-90deg, #3A40FF 0%, #32C7FF 100%);
	border-radius: 48rpx;
	border: none;
	box-shadow: 0 8rpx 20rpx rgba(58, 64, 255, 0.2);
	transition: all 0.3s ease;
}

.action-btn::after {
	border: none;
}

.action-btn.disabled {
	background-image: linear-gradient(-90deg, rgba(58, 64, 255, 0.5) 0%, rgba(50, 199, 255, 0.5) 100%);
	box-shadow: none;
}

.action-btn:active {
	transform: translateY(2rpx);
	box-shadow: 0 4rpx 12rpx rgba(58, 64, 255, 0.3);
}

.action-btn.disabled:active {
	transform: none;
	box-shadow: none;
}
</style>