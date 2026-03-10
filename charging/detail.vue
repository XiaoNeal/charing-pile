<template>
    <view class="detail-container">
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

        <!-- 场站图片 -->
        <view class="station-images">
            <image class="main-image"
                :src="stationImages[0] || 'https://iems.neiic.com/wechatImage/images/splash_animation.gif'"
                mode="aspectFill"></image>
            <view class="image-thumbs" v-if="stationImages.length > 1">
                <image class="thumb" v-for="(img, index) in stationImages" :key="index" :src="img" mode="aspectFill">
                </image>
            </view>
        </view>

        <!-- 充电桩基本信息 -->
        <view class="station-info">
            <view class="info-header">
                <text class="station-name">{{ pileInfo.name }}</text>
                <view class="tags" v-if="stationTags.length > 0">
                    <text class="tag" v-for="(tag, index) in stationTags" :key="index"
                        :class="['tag', getTagClass(tag)]">{{ tag }}</text>
                </view>
            </view>
            <view class="status-info">
                <text class="status-tag" :class="pileInfo.status">{{ pileInfo.statusText }}</text>
                <text class="status-separator" v-if="pileInfo.statusText && currentTimeRange">|</text>
                <text class="time" v-if="currentTimeRange">{{ currentTimeRange }}</text>
            </view>
            <view class="address-info">
                <view class="address-content">
                    <text class="address-label">地址：</text>
                    <text class="address">{{ locationType }}</text>
                </view>
            </view>
        </view>

        <!-- 站点特色 -->
        <view class="features">
            <view class="feature-item" v-for="(feature, index) in stationFeatures" :key="index">
                <text class="feature-icon">{{ feature.icon }}</text>
                <text class="feature-text">{{ feature.text }}</text>
            </view>
        </view>

        <!-- 充电实时数据 -->
        <view class="charging-data">
            <text class="section-title">充电实时数据</text>
            <view class="data-row">
                <view class="data-item">
                    <text class="data-value">{{ realTimeData.totalElectricity }} kWh</text>
                    <text class="data-label">充电度数</text>
                </view>
                <view class="data-item">
                    <text class="data-value">{{ realTimeData.soc }} %</text>
                    <text class="data-label">SOC</text>
                </view>
                <view class="data-item">
                    <text class="data-value">{{ getGunStatusText(realTimeData.gunStatus) }}</text>
                    <text class="data-label">枪头状态</text>
                </view>
            </view>
            <view class="data-row">
                <view class="data-item">
                    <text class="data-value">{{ realTimeData.voltage }} V</text>
                    <text class="data-label">电压</text>
                </view>
                <view class="data-item">
                    <text class="data-value">{{ realTimeData.current }} A</text>
                    <text class="data-label">电流</text>
                </view>
                <view class="data-item">
                    <text class="data-value">{{ realTimeData.power }} kW</text>
                    <text class="data-label">功率</text>
                </view>
            </view>
            <view class="data-row">
                <view class="data-item">
                    <text class="data-value">{{ realTimeData.workStatus }}</text>
                    <text class="data-label">工作状态</text>
                </view>
                <view class="data-item">
                    <text class="data-value">{{ realTimeData.currentTime }}</text>
                    <text class="data-label">当前时间</text>
                </view>
            </view>
        </view>

        <!-- 充电费信息 -->
        <view class="price-info">
            <view class="price-header">
                <text class="price-title">充电费</text>
                <text class="time-info">分时电价 | 当前 {{ currentTimeRange }}</text>
                <text class="price-hint" @click="showPriceDescription">价格说明 ›</text>
            </view>

            <!-- 价格表格 -->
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

        <!-- ✅ 功率曲线核心区域【使用 qiun-data-charts 组件】 -->
        <view class="power-curve">
            <text class="section-title">充电功率曲线</text>
            <view class="chart-box">
                <qiun-data-charts ref="powerChart" canvasId="powerChart" type="line" canvas-id="powerChart"
                    :opts="chartOptions" :canvas2d="canvas2d" :chartData="chartData" :width="chartWidth"
                    :height="chartHeight" backgroundColor="#FFFFFF" :color="['#4488FB']"
                    :padding="[15, 15, 50, 35]"></qiun-data-charts>
            </view>
        </view>

        <!-- 充电记录 -->
        <view class="charging-records">
            <text class="section-title">充电记录</text>
            <view class="date-filter">
                <view class="date-picker-wrapper">
                    <text class="date-label">选择日期</text>
                    <picker mode="date" :value="selectedDate" @change="onDateChange">
                        <view class="picker-value">{{ selectedDate || '请选择日期' }}</view>
                    </picker>
                </view>
                <view class="query-btn" @click="queryChargingRecords">
                    <text class="query-btn-text">查询</text>
                </view>
            </view>
            <view class="records-list">
                <view v-if="!chargingRecords.length" class="no-records">
                    <text class="no-records-icon">📊</text>
                    <text class="no-records-text">暂无充电记录</text>
                    <text class="no-records-hint">开始您的第一次充电体验吧</text>
                </view>
                <view v-else class="record-item" v-for="(item, idx) in chargingRecords" :key="idx">
                    <view class="record-header">
                        <view class="record-header-left">
                            <text class="record-time">{{ item.time }}</text>
                            <text class="record-user" v-if="item.user">用户：{{ item.user }}</text>
                        </view>
                        <text class="record-status"
                            :class="{ 'completed': item.status === '已完成', 'charging': item.status === '充电中', 'failed': item.status === '失败' }">{{
                                item.status }}</text>
                    </view>
                    <view class="record-info">
                        <view class="info-item">
                            <text class="info-label">电量</text>
                            <text class="info-value">{{ item.power }}kWh</text>
                        </view>
                        <view class="info-item">
                            <text class="info-label">时长</text>
                            <text class="info-value">{{ item.duration }}</text>
                        </view>
                        <view class="info-item">
                            <text class="info-label">费用</text>
                            <text class="info-value cost">{{ item.cost }}币</text>
                        </view>
                    </view>
                </view>
            </view>
        </view>

        <!-- 底部操作栏 -->
        <view class="bottom-bar">
            <view class="price-section">
                <text class="price-symbol">¥</text>
                <text class="price-num">{{ (pileInfo.price || 0).toFixed(2) }}</text>
                <text class="price-unit">币/度</text>
            </view>
            <view v-if="pileInfo.chargingStationStatus === 2" class="action-button stop-button" @click="stopCharge">
                <text class="button-text">结束充电</text>
            </view>
            <view v-else class="action-button" @click="scanToCharge" :class="{ 'disabled': pileInfo.chargingStationStatus !== 1 }">
                <text class="button-text">扫码充电</text>
            </view>
        </view>
    </view>
</template>

<script>
import { getEnergyPowerByPileNoAndTime, quickControl } from '@/api/devices';
import { getChargingRecordByPileNo, get3003EnergyDataByPileNo } from '@/api/charging';
import { RealtimeDataProviderService } from '@/service/socket/realtime-data-provider.js';

export default {
    components: {},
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
            canvas2d: this.$Config.ISCANVAS2D,
            // 导航栏配置
            navBarTitle: '充电桩详情',
            // 导航栏高度相关
            statusBarHeight: 0,
            navBarHeight: 0,
            contentHeight: 44,
            // 页面加载状态
            loading: false,

            pileInfo: {
                id: '', name: '', qrId: '', deviceId: '', address: '', pileNo: '',
                barCode: '', typeCode: '',
                speed: true, status: 'idle', statusText: '闲置', price: 1.00,
                chargingStationStatus: 1, // 1: 在线, 0: 离线, 2: 忙碌
                consumptionElectricityPrices: [
                ]
            },

            // 图片信息
            stationImages: ['https://iems.neiic.com/wechatImage/images/splash_animation.gif'],
            locationType: '广东省珠海市香洲区金鸡路西路789号格力电器九期旁光伏未来屋',
            // 标签信息
            stationTags: ['快充', '电池防护'],

            // 特色功能
            stationFeatures: [
                { icon: '🚗', text: '直流柔性智能桩' },
                { icon: '⚡', text: '更快·更稳·更安全' }
            ],

            // 电价信息
            electricityPrices: [],

            // 用户交互
            isStarred: false,

            currentTimeRange: '全天',
            realTimeData: { power: '--', voltage: '--', current: '--', totalElectricity: '--', soc: '--', gunStatus: '--', workStatus: '--', currentTime: '--' },
            currentTime: '',
            chargingRecords: [

            ],
            selectedDate: (() => {
                const today = new Date();
                const year = today.getFullYear();
                const month = String(today.getMonth() + 1).padStart(2, '0');
                const day = String(today.getDate()).padStart(2, '0');
                return `${year}-${month}-${day}`;
            })(),
            realTimeService: new RealtimeDataProviderService(),
            deviceLists: [],
            workStatus: 0,
            isCharging: true,
            // userInfo: {},

            // ✅ 功率曲线数据 (适配 qiun-data-charts)
            chartWidth: uni.getSystemInfoSync().windowWidth - 40,
            chartHeight: 300, // 增加图表高度，适应更多数据点
            // 图表数据，qiun-data-charts 需要的格式
            chartData: {
                categories: [], // 时间轴
                series: [ // 数据系列
                    {
                        name: '功率',
                        data: [] // 功率数据
                    }
                ]
            },
            // 限制最大数据点数量，适应24小时数据
            maxPoint: 300,

            // 图表配置选项
            chartOptions: {
                dataLabel: false,
                padding: [15, 20, 0, 15],
                dataPointShape: false,
                enableScroll: false,
                legend: {},
                xAxis: {
                    labelCount: 2, // 增加标签数量，适应24小时范围
                    disableGrid: true,
                    fontSize: 9, // 减小字体大小，避免标签重叠

                },
                yAxis: {
                    gridType: "dash",
                    dashLength: 2,
                    showTitle: true,
                    data: [{
                        position: "left",
                        title: "单位:kW"
                    }],
                },
                extra: {
                    line: {
                        type: "curve",
                        width: 2,
                        activeType: "hollow",
                        linearType: "custom"
                    }
                }
            }
        }
    },
    watch: {
        deviceLists: {

            handler(newVal) {
                // console.log(newVal, "newValnewValnewValnewValnewValnewValnewVal")
                if (!newVal || !newVal.length) {
                    console.log('deviceLists为空或不存在，状态设置为离网');
                    this.pileInfo.chargingStationStatus = 0;
                    this.pileInfo.status = 'offline';
                    this.pileInfo.statusText = '离网';
                    return;
                }
                
                if (!newVal[0] || !newVal[0].energyData) {
                    this.pileInfo.chargingStationStatus = 0;
                    this.pileInfo.status = 'offline';
                    this.pileInfo.statusText = '离网';
                    return;
                }
                const energy = newVal[0].energyData;
                if (energy) {
                    this.realTimeData = {
                        power: energy.dcPower,
                        voltage: energy.dcVoltage,
                        current: energy.dcCurrent,
                        totalElectricity: energy.dcChargeAmount,
                        // 添加SOC和枪头状态字段
                        soc: energy.batteryLevel,
                        // soc: energy.batteryLevel || '--',
                        gunStatus: energy.connectorStatus,
                        workStatus: energy.workStatus,
                        currentTime: energy.currentTime
                    };
                }
                
                // 检查energy是否存在
                if (!energy) {
                    // console.log('energy对象不存在，状态设置为离网');
                    this.pileInfo.chargingStationStatus = 0;
                    this.pileInfo.status = 'offline';
                    this.pileInfo.statusText = '离网';
                    return;
                }

                // 检查currentTime与当前时间的间隔
                if (energy.currentTime) {
                    const currentTime = new Date();
                    let deviceTime;
                    
                    // 尝试多种时间格式解析
                    try {
                        let timeString = energy.currentTime;
                        // console.log('原始时间字符串:', timeString);
                        
                        // 处理iOS兼容性：将 "yyyy-MM-dd HH:mm:ss" 格式转换为 "yyyy/MM/dd HH:mm:ss" 格式
                        if (timeString.includes('-') && timeString.includes(' ')) {
                            // 先将 "yyyy-MM-dd HH:mm:ss" 转换为 "yyyy/MM/dd HH:mm:ss"
                            timeString = timeString.replace(/-/g, '/');
                            // console.log('转换为iOS兼容格式:', timeString);
                        }
                        
                        // 尝试解析转换后的时间字符串
                        deviceTime = new Date(timeString);
                        
                        // 如果解析失败，尝试其他格式
                        if (isNaN(deviceTime.getTime())) {
                            // 尝试ISO格式
                            if (energy.currentTime.includes('T')) {
                                deviceTime = new Date(energy.currentTime);
                            } else {
                                // 尝试手动解析
                                const parts = energy.currentTime.split(/[- :]/);
                                if (parts.length >= 6) {
                                    const year = parseInt(parts[0]);
                                    const month = parseInt(parts[1]) - 1;
                                    const day = parseInt(parts[2]);
                                    const hour = parseInt(parts[3]);
                                    const minute = parseInt(parts[4]);
                                    const second = parseInt(parts[5]);
                                    deviceTime = new Date(year, month, day, hour, minute, second);
                                }
                            }
                        }
                    } catch (e) {
                        console.log('时间解析异常:', e);
                        // 时间解析异常，视为离网
                        this.pileInfo.chargingStationStatus = 0;
                        this.pileInfo.status = 'offline';
                        this.pileInfo.statusText = '离网';
                        return;
                    }
                    
                    
                    // 验证日期是否有效
                    if (isNaN(deviceTime.getTime())) {
                        // 日期无效，视为离网
                        this.pileInfo.chargingStationStatus = 0;
                        this.pileInfo.status = 'offline';
                        this.pileInfo.statusText = '离网';
                        return;
                    }
                    
                    const timeDiff = Math.abs(currentTime - deviceTime);
                    const minutesDiff = timeDiff / (1000 * 60);
                    // console.log('时间差(分钟):', minutesDiff);
                    
                    // 如果时间间隔超过5分钟，视为离网
                    if (minutesDiff > 2) {
                        // console.log('时间差超过5分钟，状态设置为离网');
                        this.pileInfo.chargingStationStatus = 0;
                        this.pileInfo.status = 'offline';
                        this.pileInfo.statusText = '离网';
                        return;
                    }
                } else {
                    // 没有currentTime，视为离网
                    // console.log('没有currentTime，状态设置为离网');
                    this.pileInfo.chargingStationStatus = 0;
                    this.pileInfo.status = 'offline';
                    this.pileInfo.statusText = '离网';
                    return;
                }
                
                if (energy.workStatus !== undefined && energy.workStatus !== '--' && energy.workStatus !== null && energy.workStatus !== '') {
                    this.workStatus = parseInt(energy.workStatus, 10);
                } else {
                    // console.log('workStatus无效，状态设置为离网');
                    this.pileInfo.chargingStationStatus = 0;
                    this.pileInfo.status = 'offline';
                    this.pileInfo.statusText = '离网';
                    return;
                }
                
                // 检查转换是否成功
                if (isNaN(this.workStatus)) {
                    // console.log('workStatus转换失败，状态设置为离网');
                    this.pileInfo.chargingStationStatus = 0;
                    this.pileInfo.status = 'offline';
                    this.pileInfo.statusText = '离网';
                    return;
                }

                // 更新充电桩状态
                if (this.workStatus == 6 || this.workStatus == 8) {
                    // workStatus为6或8时，显示为故障
                    // console.log('workStatus为6或8，状态设置为故障');
                    this.pileInfo.chargingStationStatus = 3;
                    this.pileInfo.status = 'fault';
                    this.pileInfo.statusText = '故障';
                } else if ((this.workStatus >= 1 && this.workStatus <= 5) || this.workStatus == 7) {
                    // workStatus为1、2、3、4、5、7时，状态为忙碌
                    // console.log('workStatus为1-5或7，状态设置为忙碌');
                    this.pileInfo.chargingStationStatus = 2;
                    this.pileInfo.status = 'busy';
                    this.pileInfo.statusText = '忙碌';
                } else if (this.workStatus == 0) {
                    // workStatus为0时，状态为空闲
                    // console.log('workStatus为0，状态设置为空闲');
                    this.pileInfo.chargingStationStatus = 1;
                    this.pileInfo.status = 'online';
                    this.pileInfo.statusText = '空闲';
                } else {
                    // 其他workStatus值，状态设置为离网
                    // console.log('workStatus为未知值，状态设置为离网');
                    this.pileInfo.chargingStationStatus = 0;
                    this.pileInfo.status = 'offline';
                    this.pileInfo.statusText = '离网';
                }
            },
            deep: true, immediate: true
        }
    },
    onLoad(options) {
        // 初始化用户信息
        // this.userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo') || {};

        // 解析consumptionElectricityPrices参数
        if (options.consumptionElectricityPrices) {
            try {
                options.consumptionElectricityPrices = JSON.parse(decodeURIComponent(options.consumptionElectricityPrices));
            } catch (e) {
                console.error('解析电价数据失败:', e);
                options.consumptionElectricityPrices = [];
            }
        }

        this.pileInfo = { ...this.pileInfo, ...options };
        this.pileInfo.name = decodeURIComponent(this.pileInfo.name) || '未知充电桩';

        // 根据speed参数更新stationTags
        const speed = options.speed === 'true';
        if (speed) {
            // 确保stationTags中包含'快充'标签
            if (!this.stationTags.includes('快充')) {
                this.stationTags.push('快充');
            }
        } else {
            // 如果不是快充，移除'快充'标签
            this.stationTags = this.stationTags.filter(tag => tag !== '快充');
        }

        // 根据chargingStationStatus更新status和statusText
        if (this.pileInfo.chargingStationStatus !== undefined) {
            const statusInfo = this.getStatusInfo(this.pileInfo.chargingStationStatus);
            this.pileInfo.status = statusInfo.status;
            this.pileInfo.statusText = statusInfo.statusText;
        }

        this.getCurrentTimeRange();
        this.parseElectricityPrices();
        // this.realTimeService.createSocket();

        // 仅当有充电桩信息时，才传入设备ID初始化Socket
        const deviceConfig = this.pileInfo.qrId
            ? [{
                id: this.pileInfo.qrId,
                name: this.pileInfo.name,
                deviceId: this.pileInfo.deviceId,
                address: this.pileInfo.address,
                barCode: this.pileInfo.barCode || this.pileInfo.pileNo || '',
                typeCode: this.pileInfo.typeCode || ''
            }]
            : [];

        this.realTimeService.initDeviceList(deviceConfig);
        // 使用参数获取指定设备
        const deviceToAdd = deviceConfig[0];
        if (deviceToAdd) {
            const initializedDevice = this.realTimeService.getDeviceList(
                deviceToAdd.barCode,
                deviceToAdd.address,
                deviceToAdd.typeCode
            );
            this.deviceLists = initializedDevice ? [initializedDevice] : [];
        } else {
            this.deviceLists = [];
        }

        // }, 5000);
        this.loadHistoryCurve();
        this.loadChargingRecords();
        const pileNo = this.pileInfo.pileNo || this.pileInfo.barCode || '';
        if (pileNo) {
            this.fetch3003EnergyData(pileNo);
        }
    },
    mounted() {
    },
    onUnload() {
        clearInterval(this.timer);
        // 注销设备，与 charging-detail.vue 保持一致
        if (this.deviceLists && this.deviceLists.length > 0 && this.deviceLists[0].barCode) {
            const barCode = this.deviceLists[0].barCode;
            // 调用 RealtimeDataProviderService 中的 deregisterDevice 方法
            this.realTimeService.deregisterDevice(barCode);
            console.log('注销设备:', barCode);
        }
    },
    onBackPress() {
        // 注销设备，与 charging-detail.vue 保持一致
        if (this.deviceLists && this.deviceLists.length > 0 && this.deviceLists[0].barCode) {
            const barCode = this.deviceLists[0].barCode;
            // 调用 RealtimeDataProviderService 中的 deregisterDevice 方法
            this.realTimeService.deregisterDevice(barCode);
            console.log('注销设备:', barCode);
        }
        // 继续执行默认的返回操作
        return false;
    },
    methods: {
        async fetch3003EnergyData(pileNo) {
            try {
                const res = await get3003EnergyDataByPileNo(pileNo);
                if (res && res.status === 200 && res.data && res.data.length > 0) {
                    const energyData = res.data[0];
                    console.log('获取3003数据成功:', energyData);
                    
                    const createTime = new Date(energyData.createTime).getTime();
                    const now = Date.now();
                    const timeDiff = (now - createTime) / 1000;
                    if (timeDiff > 60) {
                        console.log('3003数据已过期，不更新:', timeDiff, '秒');
                        // return;
                    }
                    
                    this.connectorStatus = energyData.connectorStatusGunHeadStatus;
                    this.workStatus = energyData.workingStatus;
                    if (this.pileInfo) {
                        this.pileInfo.connectorStatus = energyData.connectorStatusGunHeadStatus;
                        this.pileInfo.workStatus = energyData.workingStatus;
                    }
                    
                    const barCode = this.pileInfo.barCode || this.pileInfo.pileNo || '';
                    const address = this.pileInfo.address;
                    const typeCode = this.pileInfo.typeCode || '';
                    const deviceKey = `${barCode}_${address}_${typeCode}`;
                    const device = this.$store.state.deviceMap.get(deviceKey);
                    if (device && device.energyData) {
                        let remainingTime = '--';
                        if (energyData.chargingRemainingTime !== undefined && energyData.chargingRemainingTime !== '--') {
                            const seconds = parseInt(energyData.chargingRemainingTime);
                            if (!isNaN(seconds)) {
                                const hours = Math.floor(seconds / 3600);
                                const minutes = Math.floor((seconds % 3600) / 60);
                                const secs = seconds % 60;
                                remainingTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
                            }
                        }
                        device.energyData.currentTime = energyData.createTime;
                        device.energyData.dcVoltage = energyData.dcVoltage;
                        device.energyData.dcCurrent = energyData.dcCurrent;
                        device.energyData.dcPower = energyData.dcPower !== undefined && !isNaN(energyData.dcPower) ? (parseFloat(energyData.dcPower) / 1000).toFixed(2) : '--';
                        device.energyData.dcChargeAmount = energyData.dcChargingAmount;
                        device.energyData.batteryLevel = energyData.batteryEnergy;
                        device.energyData.remainingChargeTime = remainingTime;
                        device.energyData.remainingDuration = remainingTime;
                        device.energyData.connectorStatus = energyData.connectorStatusGunHeadStatus;
                        device.energyData.workStatus = energyData.workingStatus;
                    }
                    
                    this.updatePileStatusByWorkStatus(this.workStatus);
                }
            } catch (error) {
                console.error('获取3003数据异常:', error);
            }
        },

        updatePileStatusByWorkStatus(workStatus) {
            if (workStatus === undefined || workStatus === null || workStatus === '--') {
                this.pileInfo.chargingStationStatus = 0;
                this.pileInfo.status = 'offline';
                this.pileInfo.statusText = '离网';
                return;
            }
            if (workStatus == 6 || workStatus == 8) {
                this.pileInfo.chargingStationStatus = 3;
                this.pileInfo.status = 'fault';
                this.pileInfo.statusText = '故障';
            } else if ((workStatus >= 1 && workStatus <= 5) || workStatus == 7) {
                this.pileInfo.chargingStationStatus = 2;
                this.pileInfo.status = 'busy';
                this.pileInfo.statusText = '忙碌';
            } else {
                this.pileInfo.chargingStationStatus = 1;
                this.pileInfo.status = 'online';
                this.pileInfo.statusText = '空闲';
            }
        },

        // 返回上一页
        navigateBack() {
            uni.navigateBack();
        },

        // 获取当前电价时段
        getCurrentTimeRange() {
            const now = new Date();
            const nowMin = now.getHours() * 60 + now.getMinutes();
            let currentPrice = 1.00;
            let found = false;

            // 查找当前时间对应的电价时段
            for (const item of this.pileInfo.consumptionElectricityPrices) {
                const [sH, sM] = item.startTime.split(':').map(Number);
                const [eH, eM] = item.endTime.split(':').map(Number);
                const s = sH * 60 + sM;
                const e = eH * 60 + eM;

                if (nowMin >= s && nowMin <= e) {
                    this.currentTimeRange = `${sH}:${sM.toString().padStart(2, 0)}-${eH}:${eM.toString().padStart(2, 0)}`;
                    // 计算当前价格并四舍五入到两位小数
                    currentPrice = parseFloat((item.price + (item.serviceFee || 0)).toFixed(2));
                    found = true;
                    break;
                }
            }

            // 如果没有找到匹配的时间段，使用第一个时间段
            if (!found && this.pileInfo.consumptionElectricityPrices.length > 0) {
                const firstItem = this.pileInfo.consumptionElectricityPrices[0];
                const [sH, sM] = firstItem.startTime.split(':').map(Number);
                const [eH, eM] = firstItem.endTime.split(':').map(Number);
                this.currentTimeRange = `${sH}:${sM.toString().padStart(2, 0)}-${eH}:${eM.toString().padStart(2, 0)}`;
                currentPrice = parseFloat((firstItem.price + (firstItem.serviceFee || 0)).toFixed(2));
            }

            // 更新当前电价
            this.pileInfo.price = currentPrice;
        },

        // ✅ 获取充电记录
        async loadChargingRecords(date = '') {
            try {
                const queryDate = date ? new Date(date) : new Date();
                const startDate = new Date(queryDate.getFullYear(), queryDate.getMonth(), queryDate.getDate(), 0, 0, 0, 0);
                const endDate = new Date(queryDate.getFullYear(), queryDate.getMonth(), queryDate.getDate(), 23, 59, 59, 999);

                const formatDate = (date) => {
                    const year = date.getFullYear();
                    const month = String(date.getMonth() + 1).padStart(2, '0');
                    const day = String(date.getDate()).padStart(2, '0');
                    return `${year}-${month}-${day}`;
                };

                const res = await getChargingRecordByPileNo(
                    this.pileInfo.pileNo || 'GCCPA00002',
                    formatDate(startDate),
                    formatDate(endDate)
                );

                console.log('充电记录API返回:', res);

                if (res && (res.status === 200 || res.code === 200) && res.data) {
                    this.chargingRecords = res.data.map(record => {
                        const startDateStr = record.startTime ? record.startTime.split(' ')[0] : '';
                        const startTimeStr = record.startTime ? record.startTime.split(' ')[1] : '';
                        const endTimeStr = record.endTime ? record.endTime.split(' ')[1] : '';
                        const timeStr = startDateStr && startTimeStr
                            ? `${startDateStr} ${startTimeStr}${endTimeStr ? '-' + endTimeStr : ''}`
                            : '';

                        let durationStr = '0分钟';
                        if (record.durationMinute > 0 || record.durationSecond > 0) {
                            if (record.durationMinute < 60) {
                                durationStr = `${record.durationMinute}分钟${record.durationSecond > 0 ? record.durationSecond + '秒' : ''}`;
                            } else {
                                const hours = Math.floor(record.durationMinute / 60);
                                const minutes = record.durationMinute % 60;
                                durationStr = `${hours}小时${minutes > 0 ? minutes + '分钟' : ''}`;
                            }
                        }

                        return {
                            time: timeStr || record.startTime || '',
                            status: record.endTime ? '已完成' : '充电中',
                            power: record.chargedKwh || 0,
                            duration: durationStr,
                            cost: (record.totalCost || 0).toFixed(2),
                            user: record.wxName || record.userName || '未知用户'
                        };
                    });
                }
            } catch (err) {
                console.error('获取充电记录失败:', err);
            }
        },
        onDateChange(e) {
            this.selectedDate = e.detail.value;
        },
        async queryChargingRecords() {
            if (!this.selectedDate) {
                uni.showToast({
                    title: '请选择日期',
                    icon: 'none'
                });
                return;
            }
            await this.loadChargingRecords(this.selectedDate);
        },
        // ✅ 获取状态信息
        getStatusInfo(chargingStationStatus) {
            // 确保chargingStationStatus是数字类型
            const status = parseInt(chargingStationStatus, 10);
            if (status === 0) {
                // 离线
                return { status: 'offline', statusText: '离网' };
            } else if (status === 2) {
                // 忙碌（充电中）
                return { status: 'busy', statusText: '忙碌' };
            } else if (status === 1) {
                // 在线
                return { status: 'online', statusText: '空闲' };
            } else if (status === 3) {
                // 故障
                return { status: 'fault', statusText: '故障' };
            } else {
                // 其他情况
                return { status: 'offline', statusText: '离网' };
            }
        },
        getGunStatusText(gunStatus) {
            const status = parseInt(gunStatus, 10);
            if (isNaN(status)) {
                return '--';
            }
            switch (status) {
                case 0:
                    return '按下插枪按钮';
                case 1:
                    return '未插入';
                case 2:
                    return '已插入';
                case 3:
                    return '错误状态';
                case 4:
                    return '需重新插枪';
                default:
                    return '--';
            }
        },
        // ✅ 加载历史功率曲线数据
        async loadHistoryCurve() {
            try {
                // 处理北京时间时区问题
                const now = new Date();

                // 设置开始时间为当天的0点0分0秒（北京时间）
                const startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);

                // 格式化日期为北京时间的YYYY-MM-DD HH:mm:ss格式
                const formatDate = (date) => {
                    const year = date.getFullYear();
                    const month = String(date.getMonth() + 1).padStart(2, '0');
                    const day = String(date.getDate()).padStart(2, '0');
                    const hours = String(date.getHours()).padStart(2, '0');
                    const minutes = String(date.getMinutes()).padStart(2, '0');
                    const seconds = String(date.getSeconds()).padStart(2, '0');
                    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
                };

                // 使用北京时间格式化字符串
                const res = await getEnergyPowerByPileNoAndTime({
                    pileNo: this.pileInfo.pileNo || 'GCCPA00002',
                    startDate: formatDate(startDate),
                    endDate: formatDate(now)
                });
                // 使用北京时间格式记录日志
                // console.log('原始数据:', res, res.data, formatDate(startDate), formatDate(now));
                if (res && (res.status === 200 || res.code === 200) && res.data.length) {
                    const categories = [];
                    const data = [];



                    res.data.forEach(item => {
                        if (item.frameDatetime && item.dcPower !== undefined && item.dcPower !== null && item.dcPower !== '--') {
                            // 截取时间部分并只保留时分（假设API返回的格式为"YYYY-MM-DD HH:mm:ss"）
                            const timeWithSeconds = item.frameDatetime.split(' ')[1];
                            // 只保留时和分，去掉秒
                            const time = timeWithSeconds.substring(0, 5);

                            const powerValue = parseFloat(item.dcPower);
                            // console.log('原始功率值:', item.dcPower, '转换后:', powerValue);
                            // 确保是有效的数字（包括0值）
                            if (!isNaN(powerValue)) {
                                categories.push(time);
                                data.push(powerValue / 1000);
                            } else {
                                console.warn('无效的功率值:', item.dcPower);
                            }
                        }
                    });

                    // 更新图表数据
                    this.chartData = {
                        categories: categories,
                        series: [
                            {
                                name: '功率',
                                data: data
                            }
                        ]
                    };
                    console.log(this.chartData)
                }
            } catch (err) { console.error('加载历史曲线失败：', err); }
        },

        // 解析电价数据
        parseElectricityPrices() {
            // 清空现有数据
            this.electricityPrices = [];

            if (!this.pileInfo.consumptionElectricityPrices || this.pileInfo.consumptionElectricityPrices.length === 0) {
                this.setDefaultPrices();
                return;
            }

            try {
                // 手动构建electricityPrices数组，确保每个时段都被正确添加
                for (let i = 0; i < this.pileInfo.consumptionElectricityPrices.length; i++) {
                    const price = this.pileInfo.consumptionElectricityPrices[i];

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

        // 设置默认电价
        setDefaultPrices() {
            this.electricityPrices = [
                {
                    timeRange: '00:00-24:00',
                    price: '1.33'
                }
            ];
        },

        // 扫码充电
        scanToCharge() {
            if (this.pileInfo.status === 'offline') {
                uni.showToast({
                    title: '该充电桩暂不可用',
                    icon: 'none',
                    duration: 1500
                });
                return;
            }

            // 跳转到扫码充电页面
            uni.navigateTo({
                url: `/pages/scan?id=${this.pileInfo.id}&name=${encodeURIComponent(this.pileInfo.name)}&qrId=${this.pileInfo.qrId}&deviceId=${this.pileInfo.deviceId}`
            });
        },

        // 停止充电
        stopCharge() {
            uni.showModal({
                title: '确认停止',
                content: '确定要停止充电吗？',
                success: (res) => {
                    if (res.confirm) {
                        this.executeStopCharge();
                    }
                }
            });
        },

        // 执行停止充电指令
        executeStopCharge() {
            uni.showLoading({
                title: '正在停止...',
                mask: true
            });

            const pileInfo = this.pileInfo;
            quickControl(pileInfo.barCode, pileInfo.address, 0, 1, this.userInfo?.userId).then(res => {
                uni.hideLoading();
                if (res && res.status === 200) {
                    uni.showToast({
                        title: '已发送停止指令',
                        icon: 'success'
                    });
                } else {
                    uni.showToast({
                        title: '指令下发失败',
                        icon: 'none'
                    });
                }
            }).catch(error => {
                uni.hideLoading();
                console.error('停止充电指令下发失败:', error);
                uni.showToast({
                    title: '指令下发失败',
                    icon: 'none'
                });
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
        }

    }
};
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
.detail-container {
    width: 100%;
    min-height: 100vh;
    background: #f5f5f5;
    padding-top: 64px;
    /* 导航栏高度（44px） + 状态栏高度（20px），与动态计算保持一致 */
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

/* 充电费信息 */
.price-info {
    padding: 30rpx;
    background-color: #ffffff;
    margin-top: 20rpx;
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

/* 价格表格 */
.price-table {
    width: 100%;
    border: 1rpx solid #e0e0e0;
    border-radius: 8rpx;
    margin-top: 20rpx;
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

.stop-button {
    background-color: #ff6b6b;
}

.stop-button:active {
    background-color: #ff5252;
}

.action-button.disabled:hover {
    background-color: #cccccc;
}

.button-text {
    font-size: 32rpx;
    font-weight: 600;
    color: #ffffff;
}

/* 充电实时数据 */
.charging-data {
    background: #fff;
    border-radius: 20rpx;
    padding: 20rpx;
    margin-top: 20rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
}

.section-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
    display: block;
}

.data-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20rpx;
}

.data-item {
    flex: 1;
    text-align: center;
    padding: 20rpx;
    background: #f5f5f5;
    border-radius: 10rpx;
    margin: 0 10rpx;
}

.data-label {
    font-size: 24rpx;
    color: #666;
    margin-top: 8rpx;
    display: block;
}

.data-value {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
}

/* 功率曲线 */
.power-curve {
    background: #fff;
    border-radius: 20rpx;
    padding: 20rpx;
    margin-top: 20rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
}

.chart-box {
    width: 100%;
}

.power-chart {
    width: 100%;
    height: 220px;
    background: #ffffff;
}

/* 充电记录 */
.charging-records {
    background: #fff;
    border-radius: 20rpx;
    padding: 20rpx;
    margin-top: 20rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
}

.date-filter {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20rpx;
    margin-bottom: 20rpx;
    background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
    border-radius: 12rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.date-picker-wrapper {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 15rpx;
}

.date-label {
    font-size: 26rpx;
    color: #666;
    font-weight: 500;
    white-space: nowrap;
}

.picker-value {
    flex: 1;
    font-size: 28rpx;
    color: #333;
    padding: 12rpx 20rpx;
    background: #fff;
    border: 1px solid #e0e0e0;
    border-radius: 8rpx;
    text-align: center;
    box-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.02);
    transition: all 0.3s ease;
}

.picker-value:active {
    background: #f8f8f8;
    border-color: #667eea;
}

.query-btn {
    padding: 12rpx 40rpx;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 8rpx;
    margin-left: 20rpx;
    box-shadow: 0 4rpx 12rpx rgba(102, 126, 234, 0.3);
    transition: all 0.3s ease;
}

.query-btn:active {
    transform: scale(0.95);
    box-shadow: 0 2rpx 8rpx rgba(102, 126, 234, 0.2);
}

.query-btn-text {
    font-size: 28rpx;
    color: #fff;
    font-weight: 500;
}

.no-records {
    text-align: center;
    padding: 60rpx 0;
    color: #999;
}

.no-records-icon {
    font-size: 60rpx;
    display: block;
    margin-bottom: 20rpx;
}

.no-records-text {
    font-size: 28rpx;
    margin-bottom: 10rpx;
    display: block;
}

.no-records-hint {
    font-size: 24rpx;
    color: #ccc;
    display: block;
}

.record-item {
    padding: 20rpx;
    margin-bottom: 15rpx;
    background: #f9f9f9;
    border-radius: 15rpx;
    box-shadow: 0 1rpx 4rpx rgba(0, 0, 0, 0.05);
}

.record-item:last-child {
    margin-bottom: 0;
}

.record-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 15rpx;
}

.record-header-left {
    flex: 1;
}

.record-time {
    font-size: 28rpx;
    font-weight: 500;
    color: #333;
    display: block;
    margin-bottom: 5rpx;
}

.record-user {
    font-size: 22rpx;
    color: #999;
    display: block;
}

.record-status {
    font-size: 22rpx;
    padding: 4rpx 12rpx;
    border-radius: 12rpx;
    font-weight: 500;
}

.record-status.completed {
    color: #07c160;
    background: #f0f9eb;
}

.record-status.charging {
    color: #1989fa;
    background: #ecf5ff;
}

.record-status.failed {
    color: #ee0a24;
    background: #fef0f0;
}

.record-info {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    background: #fff;
    padding: 15rpx;
    border-radius: 10rpx;
}

.info-item {
    flex: 1;
    min-width: 30%;
    text-align: center;
    padding: 10rpx 0;
}

.info-label {
    font-size: 20rpx;
    color: #999;
    display: block;
    margin-bottom: 5rpx;
}

.info-value {
    font-size: 24rpx;
    font-weight: 500;
    color: #333;
    display: block;
}

.info-value.cost {
    color: #ff6b6b;
    font-weight: 600;
}
</style>