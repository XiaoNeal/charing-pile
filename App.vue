<script>
import { decrypt } from "@/utils/decryptData.js"
import { getPileInfoByQrId } from '@/api/devices.js'
import realtimeDataProvider from '@/service/socket/realtime-data-provider.js'
export default {

	data() {
		return {
			scanQrId: '',
			scannedInfo: null,
			peakValleyData: [],
			errorType: '',
			realTimeService: realtimeDataProvider,
		}
	},
	onLaunch: function (options) {
		console.log('APP.vue onLaunch options:', options)
		// 安全地获取query参数
		const query = options.query || {}
		console.log('原始query参数:', query)

		// 处理微信扫码进入的场景
		// #ifdef MP-WEIXIN
		// 检查是否是扫码进入的场景（场景值1011、1047、1048、1049）
		const scanSceneValues = [1011, 1047, 1048, 1049]
		if (options && options.scene && scanSceneValues.includes(parseInt(options.scene))) {
			console.log('检测到扫码进入场景，场景值:', options.scene)

			// 尝试从不同位置获取qrId
			let qrId = ''

			// 方法1：直接从query中获取qrId
			if (query && query.qrId) {
				qrId = query.qrId
			}
			// 方法2：从query.q参数（URL编码）中解析qrId
			else if (query && query.q) {
				try {
					// 解码URL
					const decodedUrl = decodeURIComponent(query.q)
					console.log('解码后的URL:', decodedUrl)

					// 使用自定义方法从URL中提取qrId参数
					qrId = this.extractParamFromUrl(decodedUrl, 'qrId')
					console.log('从URL中解析的qrId:', qrId)
				} catch (error) {
					console.error('解析URL参数失败:', error)
				}
			}

			// 如果获取到了qrId，保存到组件data中
			if (qrId) {

				this.handleScanQrCode(this.scanQrId)
				// this.scanQrId = qrId
				console.log('成功保存qrId到组件data:', qrId)
			} else {
				console.warn('未能从扫码参数中提取qrId')
			}
		}

		const updateManager = wx.getUpdateManager()

		updateManager.onCheckForUpdate(function (res) {
			// 请求完新版本信息的回调
			// console.log(res.hasUpdate)
		})

		updateManager.onUpdateReady(function () {
			wx.showModal({
				title: '更新提示',
				content: '新版本已经准备好，是否重启应用？',
				success: function (res) {
					if (res.confirm) {
						// 新的版本已经下载好，调用 applyUpdate 应用新版本并重启
						updateManager.applyUpdate()
					}
				}
			})
		})

		updateManager.onUpdateFailed(function () {
			// 新版本下载失败
		})
		// #endif

		//#ifdef APP-PLUS  
		plus.runtime.getProperty(plus.runtime.appid, (widgetInfo) => {
			let version = widgetInfo.version
			let osName = plus.os.name;
			var server = `https://serviceiems.gree.com/appletAPI/downloadAPK?version=${version}&osName=${osName}&AppName=国创云充`; //检查新地址
			uni.request({
				url: server,
				// data: req,
				header: {
					"token": this.token
				},
				success: (res) => {
					res = JSON.parse(decrypt(res.data))
					if (res.status == 200 && res.data.updateStatus == 3) {
						return
					} else if (res.status == 200 && res.data.updateStatus === 1) {
						// 整包更新
						if (this.newVersion === res.data.versione) {
							return
						}
						let downapk = 'https://serviceiems.gree.com/home/springboot_service/mobile_service/mobile_apk/国创云充.apk'
						uni.showModal({ //提醒用户更新  
							title: "更新提示",
							content: `${res.data.note}`,
							success: (sus) => {
								if (sus.confirm) {
									plus.runtime.openURL(downapk);
								}
								if (sus.cancel) {
									this.$u.vuex('notUpdated', true);
									this.$u.vuex('newVersion', res.data.version);
								}

							}
						})
					} else if (res.status == 200 && res.data.updateStatus === 2) {
						uni.downloadFile({
							url: res.data.url,
							success: (downloadResult) => {
								if (downloadResult.status === 200) {
									plus.runtime.install(downloadResult.tempFilePath, {
										force: false
									},
										function () {
											plus.runtime.restart();
										},
										function (e) { });
								}
							}
						});
					}


				}
			})
		})

		//#endif 
	},
	onShow: function (options) {
		// 检查用户是否登录
		const isLoggedIn = this.userInfo?.isLogin

		// console.log('isLoggedIn:', isLoggedIn, this.userInfo)
		const pages = getCurrentPages()
		// 如果未登录，无论如何都跳转到登录页面
		if (!isLoggedIn) {
			// 避免重复跳转登录页
			const currentPage = pages.length > 0 ? pages[pages.length - 1] : null
			if (!currentPage || currentPage.route !== 'pages/login/login') {
				uni.reLaunch({
					url: '/pages/login/login'
				})
			}
			return
		}

		// 应用显示时连接socket
		try {
			this.realTimeService.getConnectedSocket()
			console.log('应用显示，已调用getConnectedSocket连接socket')
		} catch (error) {
			console.error('调用getConnectedSocket失败:', error)
		}
	},
	methods: {
		// 提取URL中的参数值（兼容微信小程序的自定义方法）
		extractParamFromUrl(url, paramName) {
			if (!url || !paramName) return ''

			// 查找URL中的查询参数部分
			const queryStartIndex = url.indexOf('?')
			if (queryStartIndex === -1) return ''

			const queryString = url.substring(queryStartIndex + 1)
			// 分割查询参数
			const params = queryString.split('&')

			// 遍历参数查找目标参数
			for (let i = 0; i < params.length; i++) {
				const param = params[i]
				// 分割参数名和参数值
				const equalsIndex = param.indexOf('=')

				if (equalsIndex !== -1) {
					const key = param.substring(0, equalsIndex).trim()
					const value = param.substring(equalsIndex + 1).trim()

					// 如果找到目标参数，返回其值
					if (key === paramName) {
						return value
					}
				}
			}

			return ''
		},

		// 处理扫码进入的逻辑
		async handleScanQrCode(qrId) {
			if (!qrId || !this.userInfo?.userId) {
				console.log('缺少必要参数:', { qrId, userId: this.userInfo?.userId })
				return
			}

			try {
				console.log('开始调用接口，qrId:', qrId, 'userId:', this.userInfo.userId)


				// 验证二维码并获取充电桩信息
				const isValid = await this.verifyQrCodeWithServer(qrId);
				if (isValid && this.scannedInfo) {
					// 处理有效的充电桩信息
					this.handleValidStation(qrId);
				}
			} catch (error) {
				console.error('处理扫码进入失败:', error);
			}
		},



		// 与服务器验证二维码
		verifyQrCodeWithServer(qrId) {
			return new Promise((resolve) => {

				getPileInfoByQrId(qrId, this.userInfo.userId).then(res => {
					const result = res;

					// 检查是否返回错误状态
					if ((result && result.status === 400) || (result.message && result.message.includes('当前桩正在充电'))) {
						this.errorType = 'occupied';
						uni.hideLoading();
						uni.showToast({
							title: '充电桩已被占用',
							icon: 'none',
							duration: 2000
						});
						resolve(false);
						return;
					}

					const isValid = result && result.status === 200;

					if (result.status === 200 && result.data) {
						// 检查充电桩状态是否为"已被占用"
						if (result.data && result.data.status === 'occupied') {
							this.errorType = 'occupied';
							uni.hideLoading();
							uni.showToast({
								title: '充电桩已被占用',
								icon: 'none',
								duration: 2000
							});
							resolve(false);
							return;
						}

						if (result.data.chargingPile) {
							this.scannedInfo = {
								...result.data.chargingPile,
								pileNumber: result.data.chargingPile.pileNo || qrId,
								qrId: result.data.qrId
							};

							console.log('查询充电桩信息成功:', result.data, this.scannedInfo);

							if (result.data.consumptionElectricityPrices) {
								this.peakValleyData = result.data.consumptionElectricityPrices;
							}
						} else {
							this.scannedInfo = result.data;
							if (!this.scannedInfo.pileNumber) {
								this.scannedInfo.pileNumber = qrId;
							}
						}

						if (this.peakValleyData && this.$store && typeof this.$store.commit === 'function') {
							try {
								this.$store.commit('$uStore', {
									name: 'peakValleyData',
									value: this.peakValleyData
								});
							} catch (error) {
								console.error('存储谷平峰数据到store失败:', error);
							}
						}
					}

					resolve(isValid);
				}).catch(error => {
					console.error('查询充电桩信息失败:', error);
					this.errorType = 'invalid';
					resolve(false);
				});
			});
		},

		// 处理有效的充电桩信息
		handleValidStation(qrId) {
			const electricityPrice = this.scannedInfo?.price;

			const stationData = {
				qrId,
				name: this.scannedInfo?.pileName,
				type: 'DEFAULT',
				price: electricityPrice,
				timestamp: new Date().toISOString(),
				chargingPile: this.scannedInfo?.chargingPile,
				consumptionElectricityPrices: this.peakValleyData,
				pileNumber: this.scannedInfo?.pileNumber || qrId,
				qrId: this.scannedInfo?.qrId,
				originalData: this.scannedInfo
			};

			const pileNumber = this.scannedInfo?.pileNumber || qrId;

			// 存储充电桩信息到store
			try {
				this.$store.commit('$uStore', {
					name: 'scannedPileInfo',
					value: this.scannedInfo || {
						id: pileNumber,
						qrId,
						name: stationData.name,
						type: stationData.type
					}
				});
				this.$store.commit('$uStore', {
					name: 'pileNumber',
					value: pileNumber
				});
			} catch (error) {
				console.error('存储充电桩信息到store失败:', error);
			}

			// 发送扫码成功事件
			uni.$emit('scanSuccess:charging', stationData);

			// 隐藏加载提示并显示成功消息
			uni.hideLoading();
			uni.showToast({ title: `扫码成功: ${qrId}`, icon: 'none', duration: 1500 });
			console.log('扫码成功appvuestationData:', stationData)
			// 跳转到充电页面
			setTimeout(() => {
				uni.navigateTo({
					url: `/charging/charging-detail?step=2&qrId=${encodeURIComponent(qrId)}`
				});
				// 清除扫码状态
				this.scanQrId = '';
			}, 1500);
		}
	}
}
</script>

<style lang="scss">
/*每个页面公共css */
@import '@/uni_modules/uni-scss/index.scss';
@import "@/uni_modules/uview-ui/index.scss";
/* #ifndef APP-NVUE */
@import '@/static/customicons.css';

// 设置整个项目的背景色
page {
	// background-image: url('static/main_bg_img_750.jpg');
	height: 100%;
	// padding-top: env(safe-area-inset-top);
	// padding-top: var(--status-bar-height);
	// box-sizing: border-box;
}



:not(noe) {
	box-sizing: border-box;
}

//#endif</style>
