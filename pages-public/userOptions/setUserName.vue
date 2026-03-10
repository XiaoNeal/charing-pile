<template>
	<view class="content" :style="{ backgroundColor: bGColor }">
		<!-- 导航栏 - 统一标题渲染 -->
		<u-navbar :title="pageTitle" :titleStyle="{ color: fontColor, fontSize: '32rpx', fontWeight: 500 }"
			:leftText="null" :autoBack="true" :placeholder="true" :bgColor="headerTabBg" :leftIconColor="fontColor"
			:leftIconSize="'24rpx'"></u-navbar>

		<u-toast ref="uToast" position="center" />

		<!-- 通用修改容器 - 统一布局 -->
		<view class="modify-container" :style="{ color: fontColor }">
			<!-- 改用户名 -->
			<view class="modify-card" v-if="type == 1">
				<view class="card-header">
					<text class="header-title">更改用户名</text>
					<text class="header-desc">此名称将用于账号登录，请谨慎修改</text>
				</view>
				<view class="form-item">
					<input class="input-text" type="text" v-model="setUserName" placeholder="请输入新用户名"
						placeholder-style="color: #999; font-size: 28rpx" @input="checkUserNameSame" />
					<text class="error-tip" v-if="userNameSameError">{{ userNameSameError }}</text>
				</view>
				<button class="submit-btn" @click="modifyUserName"
					:disabled="loading || !setUserName.trim() || userNameSameError">
					<uni-load-more v-if="loading" status="loading" :icon-size="16" color="#fff" />
					<text v-else>确定</text>
				</button>
			</view>

			<!-- 更改手机号 -->
			<view class="modify-card" v-if="type == 2">
				<view class="card-header">
					<text class="header-title">更改手机号</text>
					<text class="header-desc">验证新手机号后即可完成修改</text>
				</view>
				<view class="form-item">
					<input class="input-text" type="tel" v-model="setUserPhone" placeholder="请输入新手机号"
						placeholder-style="color: #999; font-size: 28rpx" maxlength="11" @blur="validatePhoneFormat" />
					<text class="error-tip" v-if="phoneError">{{ phoneError }}</text>
				</view>
				<view class="form-item code-item">
					<input class="input-text code-input" type="number" placeholder="请输入6位验证码"
						placeholder-style="color: #999; font-size: 28rpx" v-model="verificationCodePhone"
						maxlength="6" />
					<button class="code-btn" @click="getCode"
						:disabled="codeSending || isCounting || !setUserPhone || phoneError">
						<uni-load-more v-if="codeSending" status="loading" :icon-size="14" color="#fff" />
						<text v-else>{{ verificationCodeText }}</text>
					</button>
				</view>
				<button class="submit-btn" @click="modifyPhone"
					:disabled="loading || !setUserPhone || phoneError || !verificationCodePhone || verificationCodePhone.length !== 6">
					<uni-load-more v-if="loading" status="loading" :icon-size="16" color="#fff" />
					<text v-else>确定</text>
				</button>
			</view>

			<!-- 更改密码 -->
			<view class="modify-card password-card" v-if="type == 3">
				<view class="card-header">
					<text class="header-title">修改密码</text>
					<text class="header-desc">验证码将发送至 {{ maskedMobile }}</text>
				</view>

				<!-- 新密码 -->
				<view class="form-item">
					<text class="form-label">新密码</text>
					<view class="input-wrapper">
						<input class="input-text" :type="showPassword ? 'text' : 'password'" placeholder="至少6位字母和数字组合"
							placeholder-style="color: #999; font-size: 28rpx" v-model.trim="newPassword"
							@focus="showPasswordRules = true" @input="validatePasswordStrength" maxlength="20" />
						<uni-icons :type="showPassword ? 'eye-filled' : 'eye-closed-filled'"
							@click="showPassword = !showPassword" class="password-icon" color="#999" size="24rpx" />
					</view>
					<text class="error-tip" v-if="passwordFormatError">{{ passwordFormatError }}</text>
				</view>

				<!-- 密码强度提示 -->
				<transition name="slide-down">
					<view v-if="showPasswordRules" class="password-rules">
						<view class="strength-bar">
							<view class="strength-fill" :style="{ width: progressWidth, background: strengthColor }">
							</view>
						</view>
						<view class="rules-list">
							<view class="rule-item" v-for="(rule, index) in passwordRules" :key="index"
								:class="{ fulfilled: rule.condition }">
								<uni-icons :type="rule.condition ? 'checkbox-filled' : 'circle'" size="20rpx"
									:color="rule.condition ? '#52c41a' : '#999'" />
								<text>{{ rule.text }}</text>
							</view>
						</view>
						<view class="strength-text">
							<text :style="{ color: strengthColor }">{{ passwordStrengthText }}</text>
						</view>
					</view>
				</transition>

				<!-- 确认密码 -->
				<view class="form-item">
					<text class="form-label">确认密码</text>
					<view class="input-wrapper">
						<input class="input-text" :type="showConfirmPassword ? 'text' : 'password'"
							placeholder="再次输入新密码" placeholder-style="color: #999; font-size: 28rpx"
							v-model.trim="confirmNewPassword" @blur="validatePasswordMatch" maxlength="20" />
						<uni-icons :type="showConfirmPassword ? 'eye-filled' : 'eye-closed-filled'"
							@click="showConfirmPassword = !showConfirmPassword" class="password-icon" color="#999"
							size="24rpx" />
					</view>
					<text class="error-tip" v-if="passwordMatchError">两次输入的密码不一致</text>
				</view>

				<!-- 验证码 -->
				<view class="form-item code-item">
					<text class="form-label">短信验证码</text>
					<view class="code-wrapper">
						<input class="input-text code-input" type="number" placeholder="6位验证码"
							placeholder-style="color: #999; font-size: 28rpx" v-model="verificationCode"
							maxlength="6" />
						<button class="code-btn" @click="handleGetCode" :disabled="isCounting || codeSending">
							<uni-load-more v-if="codeSending" status="loading" :icon-size="14" color="#fff" />
							<text v-else>{{ countdown > 0 ? `${countdown}s后重发` : '获取验证码' }}</text>
						</button>
					</view>
				</view>

				<button class="submit-btn" @click="modifyPassword" :disabled="loading || !canSubmitPassword">
					<uni-load-more v-if="loading" status="loading" :icon-size="16" color="#fff" />
					<text v-else>确认修改</text>
				</button>
			</view>
		</view>
	</view>
</template>

<script>
import { updateUserInfo, sendSmsCode, UpdatePasswordBySms } from "@/api/user.js";
import { mapState } from 'vuex';
import md5 from "@/utils/md5.min.js";

export default {
	data() {
		return {
			// 通用
			loading: false,
			codeSending: false,
			countdown: 60,
			isCounting: false,
			timer: null,
			type: '', // 页面类型：1-改用户名，2-改手机号，3-改密码","}}}

			// 用户名
			setUserName: '',
			userNameSameError: '',

			// 手机号
			setUserPhone: '',
			verificationCodePhone: '',
			verificationCodeText: '获取验证码',
			phoneError: '',

			// 密码
			newPassword: '',
			confirmNewPassword: '',
			verificationCode: '',
			showPassword: false,
			showConfirmPassword: false,
			showPasswordRules: false,
			passwordRules: [
				{ text: '至少6个字符', condition: false },
				{ text: '包含字母', condition: false },
				{ text: '包含数字', condition: false }
			],
			passwordStrength: 'weak',
			passwordMatchError: false,
			passwordFormatError: ''
		};
	},
	computed: {
		...mapState('user', ['userName', 'id', 'memberId']),
		...mapState(['userInfo']),

		// 手机号兼容
		mobile() {
			return this.userInfo?.mobile_phone || this.$store.state.user.mobile || '';
		},

		// 脱敏手机号（更严谨的正则）
		maskedMobile() {
			const phone = this.mobile;
			return phone && phone.length === 11
				? phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
				: '未知号码';
		},

		// 页面标题
		pageTitle() {
			const typeMap = {
				'1': '更改用户名',
				'2': '更改手机号',
				'3': '修改密码'
			};
			return typeMap[this.type] || '用户设置';
		},

		// 密码强度宽度
		progressWidth() {
			const strengthMap = { weak: '33%', medium: '66%', strong: '100%' };
			return strengthMap[this.passwordStrength] || '0%';
		},

		// 密码强度颜色
		strengthColor() {
			const colorMap = { weak: '#ff4d4f', medium: '#faad14', strong: '#52c41a' };
			return colorMap[this.passwordStrength] || '#999';
		},

		// 密码强度文本
		passwordStrengthText() {
			const textMap = { weak: '弱', medium: '中', strong: '强' };
			return `密码强度：${textMap[this.passwordStrength]}`;
		},

		// 密码提交条件
		canSubmitPassword() {
			return (
				this.newPassword &&
				this.confirmNewPassword &&
				this.verificationCode &&
				this.verificationCode.length === 6 &&
				!this.passwordMatchError &&
				!this.passwordFormatError &&
				this.passwordRules.every(rule => rule.condition)
			);
		}
	},
	mounted() {
		// 获取页面参数
		const pages = getCurrentPages();
		const currPage = pages[pages.length - 1];
		this.type = currPage.options.type || '';

		// 初始化用户名
		if (this.type === '1') {
			this.setUserName = this.userName || '';
		}
	},
	beforeDestroy() {
		// 清理定时器（更安全的销毁）
		if (this.timer) {
			clearInterval(this.timer);
			this.timer = null;
		}
	},
	methods: {
		/**
		 * 统一Toast提示
		 */
		showToast({ type = 'error', message = '' }) {
			this.$refs.uToast.show({
				type,
				message,
				duration: 2000,
				iconSize: 24
			});
		},

		/**
		 * 统一倒计时方法
		 */
		startCountdown() {
			this.isCounting = true;
			this.countdown = 60;
			this.verificationCodeText = `${this.countdown}秒后重新获取`;

			if (this.timer) clearInterval(this.timer);

			this.timer = setInterval(() => {
				if (this.countdown <= 1) {
					clearInterval(this.timer);
					this.timer = null;
					this.isCounting = false;
					this.verificationCodeText = '获取验证码';
					this.countdown = 60;
				} else {
					this.countdown--;
					this.verificationCodeText = `${this.countdown}秒后重新获取`;
				}
			}, 1000);
		},

		/**
		 * 用户名检查：是否与原用户名一致
		 */
		checkUserNameSame() {
			if (this.setUserName.trim() === this.userName) {
				this.userNameSameError = '新用户名与原用户名一致';
			} else {
				this.userNameSameError = '';
			}
		},

		/**
		 * 手机号格式验证
		 */
		validatePhoneFormat() {
			const phone = this.setUserPhone.trim();
			const reg = /^1[3-9]\d{9}$/; // 更严谨的手机号正则

			if (!phone) {
				this.phoneError = '请输入手机号';
			} else if (!reg.test(phone)) {
				this.phoneError = '请输入正确的手机号';
			} else {
				this.phoneError = '';
			}
		},

		/**
		 * 密码强度验证（即时）
		 */
		validatePasswordStrength() {
			const password = this.newPassword;

			// 更新规则状态
			this.passwordRules = [
				{ text: '至少6个字符', condition: password.length >= 6 },
				{ text: '包含字母', condition: /[a-zA-Z]/.test(password) },
				{ text: '包含数字', condition: /\d/.test(password) }
			];

			// 密码格式错误提示
			if (password && password.length < 6) {
				this.passwordFormatError = '密码长度不能少于6位';
			} else if (password && !/[a-zA-Z]/.test(password) && !/\d/.test(password)) {
				this.passwordFormatError = '密码需包含字母和数字';
			} else {
				this.passwordFormatError = '';
			}

			// 更新强度
			const fulfilledCount = this.passwordRules.filter(r => r.condition).length;
			if (fulfilledCount === 3) {
				this.passwordStrength = 'strong';
			} else if (fulfilledCount === 2) {
				this.passwordStrength = 'medium';
			} else {
				this.passwordStrength = 'weak';
			}

			// 实时验证密码一致性
			if (this.confirmNewPassword) {
				this.passwordMatchError = password !== this.confirmNewPassword;
			}
		},

		/**
		 * 验证密码匹配
		 */
		validatePasswordMatch() {
			if (this.newPassword && this.confirmNewPassword) {
				this.passwordMatchError = this.newPassword !== this.confirmNewPassword;
			}
		},

		/**
		 * 修改用户名
		 */
		async modifyUserName() {
			const userName = this.setUserName.trim();

			// 前置验证
			if (!userName) {
				this.showToast({ message: '用户名不能为空' });
				return;
			}
			if (userName === this.userName) {
				this.showToast({ message: '新用户名与原用户名一致' });
				return;
			}

			this.loading = true;
			try {
				const formData = JSON.stringify({
					userId: this.memberId,
					newUserName: userName
				});

				const res = await updateUserInfo(formData);
				if (res.status === 200) {
					uni.showModal({
						title: '温馨提示',
						content: '修改完成，请重新登录',
						showCancel: false,
						success: () => {
							this.$u.vuex('currentTemplate', 0);
							uni.navigateBack({ delta: 2 });
						}
					});
				} else if (res.status === 500 && res.msg === '用户名已存在,请重新设置') {
					this.showToast({ message: res.msg });
				}
			} catch (err) {
				console.error('修改用户名失败:', err);
				this.showToast({ message: '修改失败，请稍后重试' });
			} finally {
				this.loading = false;
			}
		},

		/**
		 * 修改手机号
		 */
		async modifyPhone() {
			// 最终验证
			this.validatePhoneFormat();
			if (this.phoneError) {
				this.showToast({ message: this.phoneError });
				return;
			}
			if (!this.verificationCodePhone || this.verificationCodePhone.length !== 6) {
				this.showToast({ message: '请输入6位验证码' });
				return;
			}

			this.loading = true;
			try {
				const formData = JSON.stringify({
					userId: this.memberId,
					newPhone: this.setUserPhone.trim(),
					verificationCode: this.verificationCodePhone
				});

				const res = await updateUserInfo(formData);
				if (res.status === 200) {
					uni.showModal({
						title: '温馨提示',
						content: '修改完成，请重新登录',
						showCancel: false,
						success: () => {
							this.$u.vuex('currentTemplate', 0);
							uni.navigateBack({ delta: 2 });
						}
					});
				} else if (res.status === 500 && res.msg === '手机号已存在') {
					this.showToast({ message: res.msg });
				}
			} catch (err) {
				console.error('修改手机号失败:', err);
				this.showToast({ message: '修改失败，请稍后重试' });
			} finally {
				this.loading = false;
			}
		},

		/**
		 * 修改密码
		 */
		async modifyPassword() {
			// 最终验证
			if (this.passwordFormatError) {
				this.showToast({ message: this.passwordFormatError });
				return;
			}
			if (this.passwordMatchError) {
				this.showToast({ message: '两次输入的密码不一致' });
				return;
			}
			if (!this.verificationCode || this.verificationCode.length !== 6) {
				this.showToast({ message: '请输入6位验证码' });
				return;
			}

			this.loading = true;
			try {
				const formData = JSON.stringify({
					userId: this.id,
					tel: this.mobile,
					password: md5(this.newPassword).toString(),
					code: this.verificationCode
				});

				const res = await UpdatePasswordBySms(formData);
				if (res.status === 200) {
					uni.showModal({
						title: '温馨提示',
						content: '修改完成，请重新登录',
						showCancel: false,
						success: () => {
							this.$u.vuex('currentTemplate', 0);
							uni.navigateBack({ delta: 2 });
						}
					});
				} else {
					this.showToast({ message: res.msg || '修改失败，请稍后重试' });
				}
			} catch (err) {
				console.error('修改密码失败:', err);
				this.showToast({ message: '修改失败，请稍后重试' });
			} finally {
				this.loading = false;
			}
		},

		/**
		 * 获取手机号验证码（修改手机号）
		 */
		async getCode() {
			// 前置验证
			this.validatePhoneFormat();
			if (this.phoneError) {
				this.showToast({ message: this.phoneError });
				return;
			}

			this.codeSending = true;
			try {
				const res = await sendSmsCode(this.setUserPhone.trim());
				if (res.code === 200 || res.status === 200) {
					this.startCountdown();
					this.showToast({ type: 'success', message: '验证码已发送' });
				} else {
					this.showToast({ message: res.msg || '验证码发送失败' });
				}
			} catch (err) {
				console.error('发送验证码失败:', err);
				this.showToast({ message: '验证码发送失败，请稍后重试' });
			} finally {
				this.codeSending = false;
			}
		},

		/**
		 * 获取密码验证码
		 */
		async handleGetCode() {
			if (!this.mobile) {
				this.showToast({ message: '未绑定手机号，无法获取验证码' });
				return;
			}

			this.codeSending = true;
			try {
				const res = await sendSmsCode(this.mobile);
				if (res.code === 200 || res.status === 200) {
					this.startCountdown();
					this.showToast({ type: 'success', message: '验证码已发送' });
				} else {
					this.showToast({ message: res.msg || '验证码发送失败' });
				}
			} catch (err) {
				console.error('发送验证码失败:', err);
				this.showToast({ message: '验证码发送失败，请稍后重试' });
			} finally {
				this.codeSending = false;
			}
		}
	}
};
</script>

<style lang="scss" scoped>
// 全局样式变量
$primary-color: #1890ff;
$primary-gradient: linear-gradient(135deg, #1890ff, #096dd9);
$warning-color: #faad14;
$danger-color: #ff4d4f;
$success-color: #52c41a;
$text-main: #333;
$text-secondary: #666;
$text-placeholder: #999;
$border-color: #e8e8e8;
$bg-color: #f5f7fa;
$card-bg: #fff;
$radius-sm: 8rpx;
$radius-md: 12rpx;
$radius-lg: 16rpx;
$shadow-sm: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
$shadow-md: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);

.content {
	min-height: 100vh;
	padding: 0;
	background-color: $bg-color;

	// 通用修改容器
	.modify-container {
		padding: 32rpx;
	}

	// 卡片样式
	.modify-card {
		background: $card-bg;
		border-radius: $radius-lg;
		padding: 40rpx;
		box-shadow: $shadow-md;
		margin-bottom: 32rpx;

		// 卡片头部
		.card-header {
			margin-bottom: 40rpx;

			.header-title {
				display: block;
				font-size: 36rpx;
				font-weight: 600;
				color: $text-main;
				margin-bottom: 12rpx;
			}

			.header-desc {
				font-size: 26rpx;
				color: $text-secondary;
				line-height: 1.5;
			}
		}

		// 表单项
		.form-item {
			margin-bottom: 32rpx;
			position: relative;

			.form-label {
				display: block;
				font-size: 28rpx;
				color: $text-main;
				margin-bottom: 16rpx;
			}

			.input-wrapper {
				position: relative;
				width: 100%;
			}

			.input-text {
				width: 100%;
				height: 96rpx;
				line-height: 96rpx;
				padding: 0 24rpx;
				border: 2rpx solid $border-color;
				border-radius: $radius-md;
				font-size: 28rpx;
				color: $text-main;
				transition: all 0.3s ease;

				&:focus {
					border-color: $primary-color;
					box-shadow: 0 0 8rpx rgba(24, 144, 255, 0.15);
				}
			}

			// 错误提示
			.error-tip {
				display: block;
				font-size: 24rpx;
				color: $danger-color;
				margin-top: 8rpx;
				line-height: 1.4;
				animation: shake 0.3s ease;
			}

			// 密码图标
			.password-icon {
				position: absolute;
				right: 24rpx;
				top: 50%;
				transform: translateY(-50%);
				pointer-events: auto;
			}

			// 验证码项
			&.code-item {
				.code-wrapper {
					display: flex;
					gap: 20rpx;
					align-items: center;
				}

				.code-input {
					flex: 1;
				}

				.code-btn {
					min-width: 200rpx;
					height: 96rpx;
					line-height: 96rpx;
					background: $primary-gradient;
					color: #fff;
					border-radius: $radius-md;
					font-size: 26rpx;
					transition: all 0.2s ease;

					&[disabled] {
						background: #e5e5e5;
						color: $text-placeholder;
						opacity: 0.7;
					}

					&:active:not([disabled]) {
						transform: scale(0.98);
					}
				}
			}
		}

		// 密码强度提示
		.password-rules {
			margin: -16rpx 0 24rpx 0;
			padding: 20rpx;
			background: #f8f9fa;
			border-radius: $radius-sm;

			.strength-bar {
				height: 8rpx;
				background: #e5e5e5;
				border-radius: 4rpx;
				overflow: hidden;
				margin-bottom: 16rpx;

				.strength-fill {
					height: 100%;
					transition: width 0.3s ease;
				}
			}

			.rules-list {
				margin-bottom: 12rpx;

				.rule-item {
					display: flex;
					align-items: center;
					margin-bottom: 8rpx;
					font-size: 24rpx;
					color: $text-secondary;

					&.fulfilled {
						color: $success-color;
					}

					uni-icons {
						margin-right: 12rpx;
					}
				}
			}

			.strength-text {
				font-size: 24rpx;
				color: $text-secondary;
				text-align: right;
			}
		}

		// 提交按钮
		.submit-btn {
			width: 100%;
			height: 100rpx;
			line-height: 100rpx;
			background: $primary-gradient;
			color: #fff;
			border-radius: $radius-lg;
			font-size: 32rpx;
			font-weight: 500;
			margin-top: 20rpx;
			transition: all 0.2s ease;
			display: flex;
			align-items: center;
			justify-content: center;

			&[disabled] {
				background: #e5e5e5;
				color: $text-placeholder;
				opacity: 0.7;
			}

			&:active:not([disabled]) {
				transform: scale(0.98);
				box-shadow: 0 4rpx 12rpx rgba(24, 144, 255, 0.2);
			}
		}
	}
}

// 动画
@keyframes shake {

	0%,
	100% {
		transform: translateX(0);
	}

	25% {
		transform: translateX(-6rpx);
	}

	75% {
		transform: translateX(6rpx);
	}
}

// 过渡动画
.slide-down-enter-active,
.slide-down-leave-active {
	transition: all 0.3s ease;
}

.slide-down-enter-from {
	opacity: 0;
	transform: translateY(-20rpx);
}

.slide-down-leave-to {
	opacity: 0;
	transform: translateY(-20rpx);
}
</style>