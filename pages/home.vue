<template>
    <view class="charge-index-page">
        <!-- 自定义导航栏 -->
        <view class="custom-nav-bar" :style="{ 'height': navBarHeight + 'px' }">
            <!-- 状态栏占位 -->
            <view :style="{ 'height': statusBarHeight + 'px' }"></view>
            <view class="nav-content" :style="{ 'height': contentHeight + 'px' }">
                <!-- 左侧按钮区域 -->
                <view class="left-btns">
                    <!-- 返回按钮 -->
                    <!-- <view class="back-btn" @click="navigateBack">
                        <uni-icons type="left" size="20" color="#000"></uni-icons>
                    </view> -->
                    <!-- 首页按钮 -->
                    <!-- <view class="home-btn" @click="goHome">
                        <uni-icons type="home" size="20" color="#000"></uni-icons>
                    </view> -->
                </view>
                <!-- 添加分界线 -->
                <!-- <view class="divider"></view> -->
                <!-- 标题 -->
                <view class="title">
                    <image src="/static/logo.svg" mode="aspectFit" class="logo-icon"></image>
                    {{ navBarTitle }}
                </view>
                <!-- 右侧占位 -->
                <view class="placeholder"></view>
            </view>
        </view>

        <!-- 充电中提示悬浮标签 -->
        <view v-if="showChargingNotice" class="charging-notice" @click="navigateToChargingDetail">
            <view class="notice-content">
                <!-- <image src="/static/充电中.svg" class="notice-icon" mode="aspectFit"></image> -->
                <text class="notice-text">{{ chargingNoticeText }}</text>
                <text class="notice-btn" v-if="chargingNoticeText === '检测到您有进行中的充电订单'">查看详情</text>
            </view>
        </view>

        <!-- 1. 顶部横幅区 -->
        <view class="banner-section">
            <image src="https://iems.neiic.com/wechatImage/images/golden.png" class="banner-image" mode="aspectFit">
            </image>
            <!-- 内侧体验按钮（覆盖在图片文字位置） -->
            <view class="inner-test-btn" @click="showInnerTestPopup = true"></view>
        </view>

        <!-- 2. 充电桩列表区 -->
        <view class="charge-list">
            <!-- 加载动画 -->
            <view v-if="loading" class="loading-container">
                <view class="loading-spinner"></view>
                <text class="loading-text">加载中...</text>
            </view>

            <template v-else>
                <view class="charge-card" v-for="(item, index) in chargeList" :key="index" @click="goToDetail(item)">
                    <view class="card-header">
                        <text class="card-title">{{ item.name }}</text>
                        <text v-if="item.speed" class="speed-tag">快</text>
                        <text class="status-tag" :class="item.status">{{ item.statusText }}</text>
                    </view>
                    <view class="card-info">
                        <text class="time-info">分时电价 | 当前 {{ getCurrentTimeRange(item.consumptionElectricityPrices)
                        }}</text>
                    </view>
                    <view class="price-section">
                        <text class="price-symbol">¥</text>
                        <text class="price-num">{{ item.price }}</text>
                        <text class="price-unit">币/度</text>
                    </view>
                </view>
            </template>
        </view>

        <view class="popup-mask" v-if="showInnerTestPopup">
            <view class="popup-content">
                <text class="popup-title">加入内侧体验</text>
                <text class="popup-desc">感谢您对金橘充电站的关注！长按扫描二维码，加入内侧体验群</text>
                <view class="qrcode-container">
                    <image :src="wechatQrCodeUrl" mode="widthFix" class="qrcode" show-menu-by-longpress="true"></image>
                </view>
                <button class="close-btn" style=" position: relative;margin: unset !important;top: unset;;"
                    @click="showInnerTestPopup = false">关闭</button>
            </view>
        </view>
    </view>
</template>

<script>
// CustomTabBar 已移除，由入口页面统一管理
import { getAllPileInfo } from '@/api/devices';
import { getWechatCustomerServiceQrCode } from '@/api/user.js';

// 页面配置常量
const PAGE_CONFIG = {
    navBarTitle: '直流柔性智能桩',
    navBarBgColor: '#fff',
    navBarTextColor: '#000',
};

export default {
    name: "ChargeIndex",
    components: {
    },

    data() {
        return {
            // 导航栏配置
            ...PAGE_CONFIG,
            // 加载状态
            loading: true,
            // 充电桩列表数据
            chargeList: [
            ],
            // 充电桩状态监听相关
            priceTimer: null,
            // 充电中提示
            showChargingNotice: false,
            chargingNoticeText: '--',
            lastChargingNotificationTime: 0,
            // 导航栏高度相关
            statusBarHeight: 0,
            navBarHeight: 0,
            contentHeight: 44,
            // 内侧体验弹窗
            showInnerTestPopup: false,
            // 微信客服二维码URL
            wechatQrCodeUrl: ''
        };
    },
    // 页面首次加载时获取数据
    onLoad() {
        // 添加应用显示事件监听
        this.addAppShowListener();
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

        // this.loadChargeList();
        // console.log(111111111111111111111111)
        // 从API获取充电桩列表数据
        this.loadChargeList();

        // 添加应用显示事件监听
        this.addAppShowListener();
        // 加载充电数据
        this.loadChargingData();

        // 初始化定时器，每分钟检查一次时间变化
        this.initPriceTimer();

        // 获取微信客服二维码
        this.getWechatCustomerServiceQrCode();
        // 监听充电桩状态通知事件
        uni.$off('onlineNotification');
        uni.$on('onlineNotification', (data) => {
            this.handleChargingStatusNotification(data);
        });

        // 监听充电状态通知事件
        uni.$off('chargingStatusNotification');
        uni.$on('chargingStatusNotification', (data) => {
            // 当用户有充电中的订单时，显示充电通知
            if (data.isCharging == 1 && data.userId && data.userId == this.userInfo?.userId) {
                // 检查是否在短时间内已经显示过提示，避免重复提示
                const now = Date.now();
                const lastNotificationTime = this.lastChargingNotificationTime || 0;
                const notificationInterval = 5000; // 5秒内不重复显示

                if (now - lastNotificationTime > notificationInterval) {
                    // 记录本次提示时间
                    this.lastChargingNotificationTime = now;
                    this.chargingNoticeText = '检测到您有进行中的充电订单';
                    this.showChargingNotice = true;
                }
            }
            // 当用户充电已停止时，先显示"订单已结束"，然后延迟消失
            else if (data.isCharging == 0 && data.userId && data.userId == this.userInfo?.userId) {
                this.chargingNoticeText = '订单已结束';
                this.showChargingNotice = true;
                // 延迟2秒后隐藏通知
                setTimeout(() => {
                    this.showChargingNotice = false;
                }, 2000);
            }
        });


    },
    // 在onShow钩子函数中调用loadChargeList方法
    onShow() {
        console.log("home On show-----")
        // 从API获取充电桩列表数据
        this.loadChargeList();
    },

    // 页面卸载时清除定时器和事件监听器
    onUnload() {
        if (this.priceTimer) {
            clearInterval(this.priceTimer);
        }

        console.log('页面卸载时清除定时器和事件监听器');
        // 移除充电桩状态通知事件监听器
        uni.$off('onlineNotification');


    },

    // 添加loadChargeList方法
    methods: {
        async loadChargeList() {
            // 先尝试从缓存加载数据
            try {
                const cachedData = uni.getStorageSync('chargeListCache');
                if (cachedData && cachedData.length > 0) {
                    this.chargeList = cachedData;
                    this.loading = false; // 立即显示缓存数据
                }
            } catch (error) {
                console.error('读取缓存失败:', error);
            }

            // 然后从接口加载最新数据
            try {
                const result = await getAllPileInfo();
                if (result && result.status === 200 && Array.isArray(result.data)) {
                    // 处理result.data是数组的情况
                    // 遍历数组中的每个元素，每个元素都包含chargingPile、qrId、consumptionElectricityPrices
                    const newChargeList = result.data.map(item => {
                        // 从item.chargingPile中获取充电桩的基本信息
                        const chargingPile = item.chargingPile || {};
                        // 从item.consumptionElectricityPrices中获取电价信息
                        const consumptionElectricityPrices = item.consumptionElectricityPrices || [];

                        // 根据chargingStationStatus设置状态（默认使用API返回的status）
                        let status = 'idle';
                        let statusText = '闲置';
                        // 将chargingStationStatus转换为数字类型，默认空闲
                        let chargingStationStatus = parseInt(item.chargingStationStatus, 10);


                        // console.log(chargingStationStatus,chargingPile,"chargingStationStatus")
                        if (chargingStationStatus === 0) {
                            // 离网
                            status = 'offline';
                            statusText = '离网';
                        } else if (chargingStationStatus === 2) {
                            // 忙碌（充电中）
                            status = 'busy';
                            statusText = '忙碌';
                        } else if (chargingStationStatus === 1) {
                            // 空闲
                            status = 'online';
                            statusText = '空闲';
                        } else if (chargingStationStatus === 3) {
                            // 故障
                            status = 'fault';
                            statusText = '故障';
                        } else {
                            // 其他情况
                            status = 'offline';
                            statusText = '离网';
                        }


                        console.log(chargingStationStatus, chargingPile, "status,statusText")

                        // 确保桩编号的唯一性和完整性
                        let pileNo = chargingPile.pileNo || '';
                        // 如果pileNo为空，尝试从其他字段获取
                        if (!pileNo) {
                            pileNo = chargingPile.id || chargingPile.deviceId || chargingPile.pileId || '';
                            if (pileNo) {
                                console.warn(`充电桩 ${chargingPile.pileName || '未知'} 的pileNo为空，使用${pileNo}作为桩编号`);
                            } else {
                                console.error(`充电桩 ${chargingPile.pileName || '未知'} 缺少唯一标识`);
                            }
                        }
                        // 格式化桩编号，去除空格并转为大写
                        pileNo = pileNo.trim().toUpperCase();

                        return {
                            id: chargingPile.id || chargingPile.pileId || '',
                            name: chargingPile.pileName || chargingPile.name || '未知充电桩',
                            qrId: item.qrId || '', // 赋值qrId
                            deviceId: chargingPile.deviceId || '', // 赋值deviceId
                            address: chargingPile.address || '', // 赋值address
                            barCode: chargingPile.barCode || '', // 赋值barCode
                            typeCode: chargingPile.typeCode || '', // 赋值typeCode
                            pileNo: pileNo, // 赋值格式化后的桩编号
                            speed: chargingPile.ratedPower >= 60, // 根据额定功率判断是否为快充
                            status: status, // 更新为基于chargingStationStatus的状态
                            statusText: statusText, // 更新为基于chargingStationStatus的状态文本
                            chargingStationStatus: chargingStationStatus, // 保存原始状态码
                            statusDate: chargingPile.statusDate || new Date().toISOString().slice(0, 19).replace('T', ' '), // 状态更新时间
                            price: this.calculateCurrentPrice(consumptionElectricityPrices), // 使用当前时间的电价（电价+服务费）
                            consumptionElectricityPrices: consumptionElectricityPrices // 赋值完整的电价信息
                        };
                    });

                    // 更新数据并缓存
                    this.chargeList = newChargeList;
                    try {
                        uni.setStorageSync('chargeListCache', newChargeList);
                    } catch (error) {
                        console.error('缓存数据失败:', error);
                    }

                    // console.log(this.chargeList);
                } else {
                    // 没有充电桩数据，显示空数组
                    this.chargeList = [];
                }
            } catch (error) {
                console.error('获取充电桩列表出错:', error);
                // API调用出错，保持缓存数据（如果有）
            } finally {
                this.loading = false;
            }
        },

        // 添加应用显示事件监听
        addAppShowListener() {
            // 保存监听函数引用，以便在onUnload中移除
            this.appShowHandler = async () => {
                console.log('应用显示home事件触发，检查充电站状态');
                this.loadChargeList();
            };

            // 注册应用显示事件
            uni.onAppShow(this.appShowHandler);
        },

        // 计算当前时间的电价
        calculateCurrentPrice(prices) {
            if (!prices || prices.length === 0) {
                return 1.00; // 默认价格
            }

            // 获取当前时间
            const now = new Date();
            const currentHour = now.getHours();
            const currentMinute = now.getMinutes();
            const currentTimeInMinutes = currentHour * 60 + currentMinute;

            // 查找当前时间对应的电价
            for (const price of prices) {
                // 解析开始时间和结束时间
                const [startHour, startMinute] = price.startTime.split(':').map(Number);
                const [endHour, endMinute] = price.endTime.split(':').map(Number);

                const startTimeInMinutes = startHour * 60 + startMinute;
                const endTimeInMinutes = endHour * 60 + endMinute;

                // 检查当前时间是否在该时间段内
                if (currentTimeInMinutes >= startTimeInMinutes && currentTimeInMinutes <= endTimeInMinutes) {
                    // 计算价格并四舍五入到两位小数
                    return parseFloat((price.price + (price.serviceFee || 0)).toFixed(2));
                }
            }

            // 如果没有找到匹配的时间段，使用第一个价格
            return parseFloat((prices[0].price + (prices[0].serviceFee || 0)).toFixed(2));
        },

        // 初始化定时器，每分钟检查一次时间变化
        initPriceTimer() {
            // 每分钟检查一次时间变化
            this.priceTimer = setInterval(() => {
                this.updatePricesByTime();
            }, 60000); // 60000毫秒 = 1分钟
        },

        // 根据当前时间更新所有充电桩的电价
        updatePricesByTime() {
            if (this.chargeList.length === 0) return;

            // 更新每个充电桩的电价
            this.chargeList = this.chargeList.map(pile => {
                return {
                    ...pile,
                    price: this.calculateCurrentPrice(pile.consumptionElectricityPrices) // 更新当前时间的电价
                };
            });

            // console.log('电价已更新：', this.chargeList);
        },

        // 获取当前时间所处的电价时段
        getCurrentTimeRange(prices) {
            if (!prices || prices.length === 0) {
                return '全天'; // 默认返回全天
            }

            // 获取当前时间
            const now = new Date();
            const currentHour = now.getHours();
            const currentMinute = now.getMinutes();
            const currentTimeInMinutes = currentHour * 60 + currentMinute;

            // 查找当前时间对应的电价时段
            for (const price of prices) {
                // 解析开始时间和结束时间
                const [startHour, startMinute] = price.startTime.split(':').map(Number);
                const [endHour, endMinute] = price.endTime.split(':').map(Number);

                const startTimeInMinutes = startHour * 60 + startMinute;
                const endTimeInMinutes = endHour * 60 + endMinute;

                // 检查当前时间是否在该时间段内
                if (currentTimeInMinutes >= startTimeInMinutes && currentTimeInMinutes <= endTimeInMinutes) {
                    // 返回格式化的时间区间
                    return `${startHour}:${startMinute.toString().padStart(2, '0')}-${endHour}:${endMinute.toString().padStart(2, '0')}`;
                }
            }

            // 如果没有找到匹配的时间段，返回第一个时间段
            const firstPrice = prices[0];
            const [startHour, startMinute] = firstPrice.startTime.split(':').map(Number);
            const [endHour, endMinute] = firstPrice.endTime.split(':').map(Number);
            return `${startHour}:${startMinute.toString().padStart(2, '0')}-${endHour}:${endMinute.toString().padStart(2, '0')}`;
        },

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

        // 跳转到充电桩详情页面
        async goToDetail(item) {
            // 跳转到详情页面，并传递必要的参数
            // 将consumptionElectricityPrices转换为JSON字符串传递
            const consumptionElectricityPrices = encodeURIComponent(JSON.stringify(item.consumptionElectricityPrices || []));

            let isAdmin = false;
            try {
                // 获取用户信息
                const userInfo = this.$store.state.userInfo;
                const userId = userInfo?.userId || userInfo?.id || '811'; // 默认使用811

                // 调用接口获取用户详细信息
                const userDetail = await this.loadPileInfoByUserId(userId);

                // 根据roleId判断用户角色：1是超管，2是管理员，3是普通用户
                const roleId = userDetail?.roleId || 3;
                isAdmin = roleId === 1 || roleId === 2;
            } catch (error) {
                console.error('获取用户角色信息失败，默认使用普通用户权限:', error);
                isAdmin = false;
            }
            // 根据用户角色决定跳转的页面
            const url = isAdmin ?
                `/charging/detail?id=${item.id}&name=${encodeURIComponent(item.name)}&qrId=${item.qrId}&deviceId=${item.deviceId}&address=${item.address}&barCode=${item.barCode}&typeCode=${item.typeCode}&pileNo=${item.pileNo}&speed=${item.speed}&status=${item.status}&statusText=${encodeURIComponent(item.statusText)}&chargingStationStatus=${item.chargingStationStatus}&consumptionElectricityPrices=${consumptionElectricityPrices}` :
                `/charging/detail-user?id=${item.id}&name=${encodeURIComponent(item.name)}&qrId=${item.qrId}&deviceId=${item.deviceId}&address=${item.address}&barCode=${item.barCode}&typeCode=${item.typeCode}&pileNo=${item.pileNo}&speed=${item.speed}&status=${item.status}&statusText=${encodeURIComponent(item.statusText)}&chargingStationStatus=${item.chargingStationStatus}&consumptionElectricityPrices=${consumptionElectricityPrices}`;

            uni.navigateTo({
                url: url
            });
        },

        // 处理充电桩状态通知
        handleChargingStatusNotification(data) {
            // 验证数据完整性
            if (!data || !('chargingStationStatus' in data)) {
                console.error('充电桩状态通知数据不完整:', data);
                return;
            }

            // 格式化桩编号，确保匹配的一致性
            let notificationPileNo = (data.pileNo || '').trim().toUpperCase();

            if (!notificationPileNo) {
                console.error('充电桩状态通知缺少桩编号:', data);
                return;
            }

            // 查找对应的充电桩
            const pileIndex = this.chargeList.findIndex(item => {
                // 确保item.pileNo存在且格式一致
                return item.pileNo && item.pileNo.trim().toUpperCase() === notificationPileNo;
            });

            // 仅在开发环境输出日志
            // if (process.env.NODE_ENV === 'development') {
            //     console.log('pileIndex:', pileIndex, notificationPileNo);
            // }

            if (pileIndex !== -1) {
                // 更新充电桩状态
                const pile = this.chargeList[pileIndex];

                // 确保状态类型一致，都转为数字类型进行比较
                const oldStatus = parseInt(pile.chargingStationStatus, 10);
                const newStatus = parseInt(data.chargingStationStatus, 10);

                // 获取新状态的信息
                const newStatusInfo = this.getStatusInfo(newStatus);

                // 检查是否需要更新
                const statusChanged = oldStatus !== newStatus ||
                    pile.status !== newStatusInfo.status ||
                    pile.statusText !== newStatusInfo.statusText;

                if (statusChanged) {


                    // 更新充电桩信息
                    this.$set(this.chargeList, pileIndex, {
                        ...pile,
                        chargingStationStatus: newStatus, // 存储为数字类型
                        statusDate: data.date || new Date().toISOString().slice(0, 19).replace('T', ' '),
                        // 根据新状态更新status和statusText
                        ...newStatusInfo
                    });
                } else {
                    // 状态相同，只更新时间
                    this.$set(this.chargeList[pileIndex], 'statusDate', data.date || new Date().toISOString().slice(0, 19).replace('T', ' '));
                }
            } else {
                console.warn(`未找到桩编号为 ${notificationPileNo} 的充电桩，可能是新增的充电桩`);
                // 可以考虑在这里添加自动添加新充电桩的逻辑
            }
        },

        // 根据chargingStationStatus获取状态信息
        getStatusInfo(chargingStationStatus) {
            // 确保chargingStationStatus是数字类型
            const status = parseInt(chargingStationStatus, 10);
            if (status === 0) {
                // 离网
                return { status: 'offline', statusText: '离网' };
            } else if (status === 2 || status === 4) {
                // 忙碌（充电中）
                return { status: 'busy', statusText: '忙碌' };
            } else if (status === 1) {
                // 空闲
                return { status: 'online', statusText: '空闲' };
            } else if (status === 3) {
                // 故障
                return { status: 'fault', statusText: '故障' };
            } else {
                // 其他情况
                return { status: 'offline', statusText: '离网' };
            }
        },

        // 加载充电数据
        loadChargingData() {
            // 导入必要的API
            import('@/api/devices.js').then(({ getNowChargingRecordByUserId }) => {
                // 获取用户信息
                const userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo') || {};
                const userId = userInfo.userId || userInfo.id || '';

                if (userId) {
                    // 调用接口获取充电数据
                    getNowChargingRecordByUserId(userId).then(chargeRes => {

                        console.log('开始加载充电数据', chargeRes);
                        // 获取当前充电记录
                        // const chargeRes = await getNowChargingRecordByUserId(this.userInfo.userId);


                        if (chargeRes && chargeRes.status === 200 && chargeRes.data && chargeRes.data.chargingRecord) {
                            console.log('获取充电记录成功:---------', chargeRes.data, chargeRes.data.chargingRecord && chargeRes.data.chargingRecord.endTime === '');

                            if (chargeRes.data.chargingRecord && chargeRes.data.chargingRecord.endTime === '') {
                                this.showChargingNotice = true;
                                this.chargingNoticeText = '检测到您有进行中的充电订单';
                                if (chargeRes.data.chargingRecord.startTime && !this.startChargingTime) {
                                    // const startTime = new Date(chargeRes.data.chargingRecord.startTime).getTime();
                                    // this.startChargingTime = startTime;
                                    // this.chargingData.duration = this.calculateChargingDuration();
                                }
                            }
                        }
                    }).catch(error => {
                        console.error('获取充电数据失败:', error);
                    });
                }
            }).catch(error => {
                console.error('导入API失败:', error);
            });
        },

        // 跳转到充电详情页面
        async navigateToChargingDetail() {
            try {
                // 导入API函数
                const { getNowChargingRecordByUserId } = await import('@/api/devices.js');

                // 获取用户信息
                const userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo');
                if (!userInfo || !userInfo.userId) {
                    uni.showToast({
                        title: '请先登录',
                        icon: 'none'
                    });
                    return;
                }

                // 获取充电记录
                const chargeRes = await getNowChargingRecordByUserId(userInfo.userId);

                if (chargeRes && chargeRes.status === 200 && chargeRes.data && chargeRes.data.chargingRecord && chargeRes.data.chargingRecord.endTime === '') {
                    // 有正在进行的充电订单，跳转到充电详情页面
                    uni.navigateTo({
                        url: '/charging/charging-detail?step=2'
                    });
                    // 跳转后隐藏悬浮标签
                    this.showChargingNotice = false;
                } else {
                    // 没有正在进行的充电订单，提示订单已结束
                    uni.showToast({
                        title: '订单已结束',
                        icon: 'none'
                    });
                    // 隐藏悬浮标签
                    this.showChargingNotice = false;
                }
            } catch (error) {
                console.error('获取充电记录失败:', error);
                // 出错时提示订单已结束
                uni.showToast({
                    title: '订单已结束',
                    icon: 'none'
                });
                // 隐藏悬浮标签
                this.showChargingNotice = false;
            }
        },

        // 直接返回首页
        goHome() {
            uni.redirectTo({
                url: '/pages/index/index'
            });
        },

        // 获取微信客服二维码
        getWechatCustomerServiceQrCode() {
            try {
                // 从Vuex状态或本地存储获取用户信息
                const userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo') || {};
                const userId = userInfo.userId || userInfo.id || '';

                // 如果没有用户ID，使用默认值811
                const finalUserId = userId || '811';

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
            } catch (error) {
                console.error('获取微信客服二维码过程中发生错误:', error);
                // 发生错误时使用默认二维码URL
                this.wechatQrCodeUrl = `/handleWechatImageFile?userId=811`;
            }
        }
    }
};
</script>

<style lang="scss" scoped>
// 页面全局样式
.charge-index-page {
    width: 100%;
    min-height: 100vh;
    background: linear-gradient(to bottom, #c4deff, #ffffff);
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
}

// 自定义导航栏样式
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
    color: #000;
    font-size: 18px;
    font-weight: bold;
}

.logo-icon {
    width: 28px;
    height: 28px;
    margin-right: 8px;
    vertical-align: middle;
}

/* 分界线样式 */
.divider {
    width: 1px;
    background-color: rgba(0, 0, 0, 0.1);
    height: 20px;
}

// 顶部横幅区
.banner-section {
    width: 100%;
    // background-color: #e6f7ff;
    padding: 0;
    box-sizing: border-box;
    position: relative;
    overflow: hidden;
    margin-top: 64px;
    /* 导航栏高度（44px） + 状态栏高度（20px），与动态计算保持一致 */
}

.banner-image {
    width: 100%;
    height: 200px;
    display: block;
}

/* 内侧体验按钮（覆盖在图片文字位置） */
.inner-test-btn {
    position: absolute;
    bottom: 7%;
    right: 6%;
    width: 26%;
    height: 20%;
    background: transparent;
    z-index: 10;
    cursor: pointer;
}

// 充电桩列表样式
.charge-list {
    padding: 20rpx;

    .charge-card {
        background-color: #fff;
        border-radius: 16rpx;
        padding: 25rpx;
        margin-bottom: 20rpx;
        box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    }
}

.loading-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 100rpx 0;
}

.loading-spinner {
    width: 60rpx;
    height: 60rpx;
    border: 4rpx solid #e0e0e0;
    border-top-color: #4488fb;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}

.loading-text {
    margin-top: 20rpx;
    font-size: 28rpx;
    color: #999;
}

.card-header {
    display: flex;
    align-items: center;
    margin-bottom: 15rpx;

    .card-title {
        flex: 1;
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
    }

    .speed-tag {
        background-color: #ff4d4f;
        color: #fff;
        font-size: 22rpx;
        padding: 4rpx 12rpx;
        border-radius: 12rpx;
        margin-right: 10rpx;
    }

    .status-tag {
        font-size: 22rpx;
        padding: 4rpx 12rpx;
        border-radius: 12rpx;

        &.idle {
            background-color: #f0f0f0;
            color: #666;
        }

        &.busy {
            background-color: #fff2e8;
            color: #ff7d00;
        }

        &.online {
            background-color: #e6f7ff;
            color: #1890ff;
        }

        &.offline {
            background-color: #f5f5f5;
            color: #999;
        }

        &.fault {
            background-color: #fff1f0;
            color: #ff4d4f;
        }
    }
}

.card-info {
    margin-bottom: 15rpx;

    .time-info {
        font-size: 24rpx;
        color: #999;
    }
}

.price-section {
    display: flex;
    align-items: baseline;

    .price-symbol {
        font-size: 26rpx;
        color: #ff4d4f;
        margin-right: 4rpx;
    }

    .price-num {
        font-size: 40rpx;
        font-weight: bold;
        color: #ff4d4f;
        margin-right: 4rpx;
    }

    .price-unit {
        font-size: 24rpx;
        color: #999;
    }
}

/* 充电中提示悬浮标签样式 - 参考打车应用订单通知 */
.charging-notice {
    position: fixed;
    top: 100px;
    left: 50%;
    transform: translateX(-50%);
    width: 90%;
    max-width: 600rpx;
    background: #ffffff;
    border-radius: 24rpx;
    padding: 16rpx 24rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.15);
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: slideDown 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    border: 1rpx solid #f0f0f0;
}

.notice-content {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16rpx;
    width: 100%;
    max-width: 750rpx;
}

.notice-icon {
    width: 36rpx;
    height: 36rpx;
    flex-shrink: 0;
}

.notice-text {
    font-size: 28rpx;
    color: #333333;
    font-weight: 500;
    flex: 1;
    line-height: 1.3;
    text-align: center;
}

.notice-btn {
    font-size: 26rpx;
    color: #4488FB;
    font-weight: 600;
    border: 2rpx solid #4488FB;
    border-radius: 16rpx;
    padding: 6rpx 18rpx;
    margin-left: 12rpx;
    flex-shrink: 0;
    transition: all 0.2s ease;
}

.charging-notice:active .notice-btn {
    transform: scale(0.96);
    background-color: rgba(68, 136, 251, 0.1);
}

@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateX(-50%) translateY(-50%);
    }

    80% {
        transform: translateX(-50%) translateY(8rpx);
    }

    100% {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
    }
}

/* 弹窗样式 */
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
    background-color: #fff;
    border-radius: 12px;
    padding: 20px;
    width: 80%;
    max-width: 400px;
    text-align: center;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.popup-title {
    font-size: 18px;
    font-weight: bold;
    color: #333;
    margin-bottom: 12px;
    display: block;
}

.popup-desc {
    font-size: 14px;
    color: #666;
    margin-bottom: 20px;
    line-height: 1.4;
}

.qrcode-container {
    margin-bottom: 20px;
}

.qrcode {
    width: 180px;
    height: 180px;
    object-fit: contain;
}

.close-btn {
    width: 100%;
    height: 40px;
    background-color: #007aff;
    color: #fff;
    border-radius: 20px;
    font-size: 16px;
    border: none;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.2s;
}

.close-btn:hover {
    background-color: #0066cc;
}

.close-btn:active {
    background-color: #0052a3;
}

/* 内侧体验按钮样式 */
// .inner-test-btn {
//     position: absolute;
//     top: 25px;
//     right: 25px;
//     width: 80px;
//     height: 30px;
//     background-color: transparent;
//     cursor: pointer;
//     z-index: 10;
// }</style>