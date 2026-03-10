import RealTimeWebSokcetProtocolHandler from '@/service/socket/realtime-websocket-protocolhandler';
import store from '@/store';

import io from '@hyoga/uni-socket.io';
var socket = undefined;
var chargePileSocket = undefined;
var deviceLists = [];

export class RealtimeDataProviderService {
	// upgradeProgramResponseFrame: EventEmitter<any>;
	deviceList = [];
	 // 使用Map存储设备键值对，避免重复
	barCode = new Set()
	realTimeWebSocketProtocolHandler = new RealTimeWebSokcetProtocolHandler()

	/**
	 * 检查是否应该建立充电桩控制WebSocket连接（只有在充电时才建立）
	 * @param {boolean} isCharging - 是否正在充电
	 */
	checkAndCreateSocketConnection(isCharging) {

		this.createSocket2();
		this.createScoket()

		// return;
		// if (isCharging) {
		// 	this.createSocket2();
		// } else {
		// 	// 不在充电状态时，如果已建立连接则关闭
		// 	if (chargePileSocket) {
		// 		try {
		// 			uni.closeSocket({ socketTask: chargePileSocket });
		// 			chargePileSocket = undefined;
		// 			console.log('充电桩控制WebSocket已关闭（不在充电状态）');
		// 		} catch (error) {
		// 			console.error('关闭WebSocket连接失败:', error);
		// 		}
		// 	}
		// }
	}

	constructor() {
		console.log("RealtimeDataProviderService constructor");
		this.createSocket2()
		this.createScoket()
		// 不再在构造函数中直接调用createSocket2()，改为按需调用
		this.maxReconnectAttempts = 5; // 最大重连尝试次数
		this.reconnectInterval = 3000; // 重连间隔3秒
		this.currentReconnectAttempt = 0; // 当前重连尝试次数
	}

	// 充电桩控制WebSocket重连方法
	reconnectChargePileSocket() {
		// 检查是否达到最大重连尝试次数
		if (this.currentReconnectAttempt >= this.maxReconnectAttempts) {
			console.log(`充电桩控制WebSocket重连失败，已达到最大尝试次数(${this.maxReconnectAttempts})`);
			this.currentReconnectAttempt = 0;
			return;
		}

		// 递增重连尝试次数
		this.currentReconnectAttempt++;
		console.log(`尝试重新连接充电桩控制WebSocket，第${this.currentReconnectAttempt}次`);

		// 延迟重连
		setTimeout(() => {
			// 重新创建连接
			this.createSocket2();
		}, this.reconnectInterval);
	}


	createScoket(currentTemplate = 0, _urlPrefix = "") {
		let urlPrefix = ""
		if (currentTemplate == 3) {
			urlPrefix = _urlPrefix
		}
		if (socket) return
		socket = io.connect('wss://iems.neiic.com', {
			secure: true,
			query: 'areaInfoId=' + 1,
			transports: ['websocket'],
			// path: '/socket.io',
			//  path: '/hangzhou/socket.io',
			path: `${urlPrefix}/socket.io`, //'/luoyang/socket.io',
			reconnectionAttempts: 20,
			reconnectionDelay: 10000,
			reconnectionDelayMax: 30000
		});
		this.getConnectedSocket()

	}


	createSocket2() {
		// 检查是否已存在充电桩控制Socket连接
		if (chargePileSocket) return;

		// 连接充电桩控制WebSocket
		// 使用uni-app的WebSocket API连接充电桩控制WebSocket
		chargePileSocket = uni.connectSocket({
			url: 'wss://iems.neiic.com/chargePile/wsControl',
			complete: (res) => { console.log('充电桩控制WebSocket连接请求已发送', res); }
		});

		// console.log(chargePileSocket, "充电桩控制WebSocket");

		// 监听连接成功事件
		// 使用chargePileSocket监听打开事件
		chargePileSocket.onOpen(() => {
			console.log('充电桩控制WebSocket已连接');
		});

		// 监听连接错误事件
		chargePileSocket.onError((error) => {
			console.error('充电桩控制WebSocket连接错误:', JSON.stringify(error));
			console.warn('WebSocket连接失败可能原因:');
			console.warn('1. 域名未配置到小程序服务器域名白名单中');
			console.warn('2. 服务器WebSocket服务未启动或路径错误');
			console.warn('3. 网络连接问题或防火墙限制');
			console.warn('4. 证书问题(如果使用wss)');
			chargePileSocket = undefined;
		});

		// 监听断开连接事件
		chargePileSocket.onClose(() => {
			console.log('充电桩控制WebSocket断开连接');
			// Reset socket reference when disconnected
			chargePileSocket = undefined;
			// 触发重连
			this.reconnectChargePileSocket();

		});

		// 监听消息事件
		chargePileSocket.onMessage((res) => {
			// console.log('原始响应数据:', res);
			const dataStr = res.data || '';
			let result = null;

			try {
				// console.log('原始字符串:', dataStr);
				let validJsonStr = dataStr
					// 第一步：先把所有单引号换成双引号（彻底解决单引号问题）
					.replace(/'/g, '"')
					// 第二步：给所有属性名加双引号（如userId → "userId"）
					.replace(/([{,]\s*)(\w+)(\s*:)/g, '$1"$2"$3')
					// 第三步：给非数字、非布尔值、非null且没有引号包围的属性值加双引号
					.replace(/:\s*([\w\-_\.]+)(?=\s*[,}])/g, ': "$1"');

				// console.log('修复后字符串:', validJsonStr);
				// 解析成功后添加用户ID匹配逻辑
				result = JSON.parse(validJsonStr);
				// console.log('解析成功:', result);
				// 获取当前用户ID
				const currentUserId = store.state.userInfo?.userId;
				// console.log('当前用户ID:', currentUserId, '解析出的userId:', result.userId);

				// 首先处理isCharging相关的逻辑，不限制用户ID匹配
				if (result.isCharging !== undefined) {
					// console.log('收到充电状态通知:', result);
					// 通过uni-app的全局事件系统发送充电状态事件
					uni.$emit('chargingStatusNotification', result);
				}


				if (result.chargingStationStatus !== undefined) {
					// console.log('收到充电桩状态通知:', result);
					// 通过uni-app的全局事件系统发送充电桩状态事件
					uni.$emit('onlineNotification', result);
				}

				// 增加对recharge字段的处理
				if (result.recharge !== undefined && result.userId !== undefined) {
					// 检查是否是当前用户
					if (String(result.userId) === String(currentUserId)) {
						// 更新用户余额信息
						console.log('收到当前用户充值通知:', result);
						if (store.state.userInfo) {
							// 更新store中的用户信息
							const updatedUser = {
								...store.state.userInfo,
								balance: parseFloat(result.balance || 0)
							};
							store.commit('updateUserInfo', updatedUser);
							// 同时更新本地存储
							uni.setStorageSync('userInfo', updatedUser);
							console.log('用户余额已更新:', updatedUser.balance);
						}
					}
					// 通过uni-app的全局事件系统发送充值金额事件
					uni.$emit('rechargeNotification', result);
				}





				// 然后处理需求响应弹窗逻辑，仍然需要用户ID匹配
				if (result.isControl !== undefined && result.userId !== undefined && String(result.userId) === String(currentUserId)) {
					// console.log('用户ID匹配，触发需求响应弹窗');
					uni.$emit('showDemandResponsePopup', result);
				}

			} catch (error) {
				console.error('解析失败:', error);
				result = {};
			}
		});
	}

	// IEMS_0106V2State_
	// IEMS_1702State_

	initDeviceList(deviceList) {
		this.deviceList = [];
		// 清空store中的设备状态
		store.commit('CLEAR_DEVICE_STATE');
		// this.barCode = new Set()
		for (let i = 0; deviceList && i < deviceList.length; i++) {
			let barCode = deviceList[i].barCode || deviceList[i].barcode
			let address = deviceList[i].address
			let deviceType = deviceList[i].typeCode

			// 使用barCode、address和deviceType组合作为唯一键
			let deviceKey = `${barCode}_${address}_${deviceType}`
			console.log(deviceKey, 'deviceKey')

			// 从store中获取deviceMap
			const currentDeviceMap = store.state.deviceMap;
			// 检查设备是否已存在
			if (!currentDeviceMap.has(deviceKey)) {
				let device = {
					deviceId: deviceList[i].deviceId,
					name: deviceList[i].name != '' ? deviceList[i].name : '未命名',
					address: address,
					barCode: barCode,
					deviceType: deviceType,
					// parentId:deviceList[i].parentId,
				}
				// 记录当前deviceList的长度
				let beforeLength = this.deviceList.length;
				
				// 调用initDevice，它会将模型添加到deviceList
				this.realTimeWebSocketProtocolHandler.initDevice(device, barCode, this.deviceList);
				
				// 获取initDevice添加的模型对象
				let addedModel = this.deviceList[beforeLength];
				
				// 存储到store的deviceMap中
				store.commit('ADD_DEVICE_TO_MAP', { key: deviceKey, device: addedModel });
				// 存储到store的barCodes中
				store.commit('ADD_BAR_CODE', barCode);
				console.log(addedModel, 'addedModel')
			}
		}
		// 从store中获取barCodes
		const storeBarCodes = store.state.barCodes;
		storeBarCodes.forEach((value) => {
			this.bindDevicesRealtimeData(value)
		}) 

		console.log('初始化设备列表:', this.deviceList, store.state.deviceMap)
		// 将this.deviceList值赋值给deviceLists
		// deviceLists = this.deviceList;
	}




	// }

	unregister() {
		this.barCode.forEach((value, key) => {
			socket.emit('unregister', value);
		})
	}
	getDeviceList(barCode, address, deviceType) {
		// 如果提供了查询参数，返回匹配的设备
		if (barCode && address && deviceType) {
			// 生成查询键
			let deviceKey = `${barCode}_${address}_${deviceType}`;
			// 从store中获取deviceMap
			const deviceMap = store.state.deviceMap;
			// 从deviceMap中获取对应设备
			return deviceMap.get(deviceKey);
		}

		console.log('没有参数，返回完整的设备列表', this.deviceList)
		// 如果没有参数，返回完整的设备列表
		return this.deviceList;
	}

	deregisterDevice(barCode) {
		if (!socket) return
		socket.emit('unregister', barCode);
	}

	bindDevicesRealtimeData(barCode) {
		if (!socket) this.createScoket(uni.getStorageSync('currentTemplate'), uni.getStorageSync('urlPrefix'))
		// let barCode = "A7 00 00 00 00 00 00 00 00 00 00 00 00 00 00"
		socket.emit('register', barCode);
		// socket.emit('register', gateway.code);
		socket.on("IEMS_" + barCode, (jsonData) => {
			try {
				if (typeof jsonData == 'string') {
					let index = jsonData.lastIndexOf("}"); /**socket上报的数据末尾多了一个空格，去掉后才能解析 */
					if (index >= 0) {
						jsonData = jsonData.substring(0, index + 1);
					}
					if (jsonData.includes('\"dataType\"' + ':' + '\"1\"') || jsonData.includes('gateway'))
						return
					jsonData = JSON.parse(jsonData);
					// let key = barCode + jsonData.deviceType+jsonData.address+jsonData
					this.realTimeWebSocketProtocolHandler.parseJsonData(jsonData, barCode, this.deviceList);
				}

			} catch (error) {
				// delay(10000);
			}
		});
	}

	//     initDeviceList() {
	//         let jsonData = {
	//             deviceType: '1804_V2',
	//             address: '04'
	//         }
	//         this.realTimeWebSocketProtocolHandler.parseJsonData(jsonData, "2D 00 00 00 00 00 00 00 00 00 00 00 00 00 00");
	//     }

	getConnectedSocket() {
		// 保存this引用，确保事件监听器中的this指向正确
		const self = this;

		// console.log("socket", socket)
		if (!socket) this.createScoket(uni.getStorageSync('currentTemplate'), uni.getStorageSync('urlPrefix'))
		socket.on('connect', () => {
			console.log("socket已连接上");
			// this.initDeviceList(deviceLists)
			// 重新注册设备
			// self.initDeviceList();
		});

		socket.on("connect_error", (error) => {
			console.error('socket连接错误:', error);
		});

		socket.on("disconnect", (reason) => {
			console.log('socket已断开连接:', reason);
		});

		socket.on('connect_timeout', (timeout) => {
			console.error('socket连接超时:', timeout);
		});

		socket.on('error', (error) => {
			console.error('socket错误:', error);
		});

		socket.on('reconnect', (attemptNumber) => {
			// 从store中获取barCodes
			const storeBarCodes = store.state.barCodes;
			console.log('socket重新连接成功，尝试次数:', attemptNumber, storeBarCodes);
			// this.initDeviceList(deviceLists)
			// 重新注册设备
			if (storeBarCodes && storeBarCodes.size > 0) {
				console.log('重新注册设备:', storeBarCodes);
				storeBarCodes.forEach((value) => {
					if (socket) {
						socket.emit('register', value);
					}
				});
			}
		});

		socket.on('reconnect_attempt', (attemptNumber) => {
			console.log('socket尝试重新连接，尝试次数:', attemptNumber);
		});

		socket.on('reconnect_error', (error) => {
			console.error('socket重新连接错误:', error);
		});

		socket.on('reconnect_failed', () => {
			console.error('socket重新连接失败');
		});

		socket.on('ping', () => {
			// console.log('socket ping');
		});

		socket.on('pong', (latency) => {
			// console.log('socket pong, 延迟:', latency);
		});

		socket.on('IEMS', (jsonData) => {
			// console.log('收到通用消息:', jsonData);
			let result = null;

			try {
				if (typeof jsonData == 'string') {
					let index = jsonData.lastIndexOf("}"); /**socket上报的数据末尾多了一个空格，去掉后才能解析 */
					if (index >= 0) {
						jsonData = jsonData.substring(0, index + 1);
					}
					if (jsonData.includes('\"dataType\"' + ':' + '\"1\"') || jsonData.includes('gateway'))
						return
					jsonData = JSON.parse(jsonData);
				}

				// 检查是否返回"充电桩已被占用"的状态
				if ((jsonData && jsonData.status == 400) || (jsonData.message && jsonData.message.includes('当前桩正在充电'))) {
					console.log('充电桩已被占用:', jsonData);
					// 通过uni-app的全局事件系统发送充电桩已被占用事件
					uni.$emit('occupiedNotification', jsonData);
				}

				if (jsonData.chargingStationStatus !== undefined) {
					// console.log('收到充电桩状态通知:', jsonData);
					// 通过uni-app的全局事件系统发送充电桩状态事件
					uni.$emit('onlineNotification', jsonData);
				}

				// 处理isCharging字段
				if (jsonData.isCharging !== undefined) {
					// console.log('收到充电状态通知:', jsonData);
					// 通过uni-app的全局事件系统发送充电状态事件
					uni.$emit('chargingStatusNotification', jsonData);

					// 处理余额更新（如果包含余额信息）
					const currentUserId = store.state.userInfo?.userId;
					if (jsonData.balance !== undefined && currentUserId) {
						console.log('收到余额更新通知:', jsonData);
						if (store.state.userInfo) {
							// 更新store中的用户信息
							const updatedUser = {
								...store.state.userInfo,
								balance: parseFloat(jsonData.balance || 0)
							};
							store.commit('updateUserInfo', updatedUser);
							// 同时更新本地存储
							uni.setStorageSync('userInfo', updatedUser);
							console.log('用户余额已更新:', updatedUser.balance);
						}
					}
				}

				// 处理充电桩状态通知
				if (jsonData.status === 'error' && jsonData.msg === 'no login') {
					// console.log('用户未登录:', jsonData);
					// 通过uni-app的全局事件系统发送未登录事件
					uni.$emit('loginNotification', jsonData);
				}

				// 处理需求响应弹窗
				if (jsonData.isControl !== undefined) {
					// console.log('收到需求响应通知:', jsonData);
					// 通过uni-app的全局事件系统发送需求响应事件
					uni.$emit('showDemandResponsePopup', jsonData);
				}

			} catch (error) {
				// delay(10000);
			}
		});

		socket.on('IEMS_OnLine', (jsonData) => {
			console.log('收到设备上线通知:', jsonData);
			// 通过uni-app的全局事件系统发送设备上线事件
			uni.$emit('deviceOnlineNotification', jsonData);
		});
	}

}

// 创建并导出单例实例
const realtimeDataProvider = new RealtimeDataProviderService();
export default realtimeDataProvider;
