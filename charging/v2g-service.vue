<template>
    <view class="container">
        <custom-nav-bar title="V2G服务" :showBack="true" :showHome="true" :bgColor="'#ffffff'" titleAlign="center" textColor="#000"
            :titleSize="18"></custom-nav-bar>

        <view class="main-content">
            <view v-if="v2gEnabled" class="piles-card card-container">
                <view class="stats-header">
                    <text class="stats-title">可放电充电桩</text>
                </view>
                <view class="piles-list">
                    <view v-for="pile in chargingPiles" :key="pile.id" class="charge-card">
                        <view class="card-header">
                            <text class="card-title">{{ pile.name }}</text>
                            <text class="status-tag" :class="{
                                'available': pile.status === '空闲',
                                'occupied': pile.status === '忙碌',
                                'offline': pile.status === '离网',
                                'fault': pile.status === '故障'
                            }">
                                {{ pile.status }}
                            </text>
                        </view>
                        <view class="card-info">
                            <text class="time-info">分时电价 | 当前 9:00-14:00</text>
                        </view>
                        <view class="price-section">
                            <view class="price-left">
                                <text class="price-label">放电电价</text>
                                <text class="price-symbol">¥</text>
                                <text class="price-num">{{ pile.price }}</text>
                                <text class="price-unit">/度</text>
                            </view>
                            <text class="price-detail-link" @click="showPriceDetail">电价详情</text>
                        </view>
                    </view>
                </view>
            </view>

            <view v-if="v2gEnabled" class="service-card card-container">
                <view class="service-item" @click="navigateToRecords">
                    <view class="service-icon">📊</view>
                    <view class="service-info">
                        <text class="service-title">放电记录</text>
                        <text class="service-desc">查看历史放电数据和收益明细</text>
                    </view>
                    <uni-icons type="right" size="16" color="#999"></uni-icons>
                </view>
            </view>

            <view v-if="v2gEnabled&&false" class="stats-card card-container">
                <view class="stats-header">
                    <text class="stats-title">我的收益</text>
                </view>
                <view class="stats-grid">
                    <view class="stats-item">
                        <text class="stats-value">{{ totalIncome }}</text>
                        <text class="stats-label">累计收益（币）</text>
                    </view>
                    <view class="stats-item">
                        <text class="stats-value">{{ dischargeCount }}</text>
                        <text class="stats-label">放电次数</text>
                    </view>
                    <view class="stats-item">
                        <text class="stats-value">{{ totalDischarge }}</text>
                        <text class="stats-label">累计放电（kWh）</text>
                    </view>
                    <view class="stats-item">
                        <text class="stats-value">{{ todayIncome }}</text>
                        <text class="stats-label">今日收益（币）</text>
                    </view>
                </view>
            </view>

            <view v-if="v2gEnabled" class="scan-button-container">
                <view class="start-v2g-button" >
                    <image src="/static/放电.svg" mode="aspectFit" class="discharge-icon" @click="scanDischarge"></image>
                </view>
            </view>

            <view v-if="!v2gEnabled" class="intro-card card-container">
                <view class="intro-header">
                    <image src="/static/logo.png" mode="aspectFit" class="intro-icon"></image>
                    <text class="intro-title">V2G车网互动服务</text>
                </view>
                <text class="intro-desc">通过V2G技术，您的电动车可以在电网高峰时段向电网送电获得收益，低谷时段优惠充电，实现车辆与电网的智能互动。</text>
                <view class="open-service-btn" @click="showApplyPopup = true">
                    <text>立即开通</text>
                </view>
            </view>
        </view>

        <!-- 开通V2G服务弹窗 -->
        <view class="popup-mask" v-if="showApplyPopup" @click.self="showApplyPopup = false">
            <view class="popup-content">
                <text class="popup-title">开通V2G服务</text>
                <text class="popup-desc">开通后您的电动车可以向电网送电获得收益</text>
                
                <view class="agreement-section">
                    <view class="agreement-item" @click="agreeTerms = !agreeTerms">
                        <view class="checkbox" :class="{ checked: agreeTerms }">
                            <uni-icons v-if="agreeTerms" type="checkmarkempty" size="16" color="#fff"></uni-icons>
                        </view>
                        <text class="agreement-text">我已阅读并同意<text class="link" @click.stop="showTerms">《V2G服务协议》</text></text>
                    </view>
                </view>

                <view class="popup-actions">
                    <button class="popup-btn cancel" @click="showApplyPopup = false">取消</button>
                    <button class="popup-btn confirm" :class="{ disabled: !agreeTerms }" @click="applyV2G">确认开通</button>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
import customNavBar from '@/charging/components/custom-nav-bar.vue';
import { getPileInfoByQrId, getAllPileInfo } from '@/api/devices.js';

export default {
    components: {
        customNavBar
    },
    data() {
        return {
            v2gEnabled: true,
            showApplyPopup: false,
            agreeTerms: false,
            totalIncome: '156.80',
            dischargeCount: 12,
            totalDischarge: '45.6',
            todayIncome: '12.50',
            chargingPiles: [],
            // userInfo: {},
            errorType: '',
            scannedInfo: null,
            priceDetails: [] // 存储电价详情
        };
    },
    onLoad() {
        this.loadChargingPiles();
        // this.userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo') || {};
    },
    methods: {
        // 加载可放电充电桩列表
        async loadChargingPiles() {
            uni.showLoading({ title: '加载中...' });
            
            try {
                const res = await getAllPileInfo('', 1);
                uni.hideLoading();
                
                if (res && res.status === 200 && Array.isArray(res.data)) {
                    // 处理API返回的数据
                    this.chargingPiles = res.data.map((item, index) => {
                        // 从item.chargingPile中获取充电桩的基本信息
                        const chargingPile = item.chargingPile || {};
                        // 从item.consumptionElectricityPrices中获取电价信息
                        const consumptionElectricityPrices = item.consumptionElectricityPrices || [];

                        // 存储电价详情（使用第一个充电桩的电价信息）
                        if (index === 0 && consumptionElectricityPrices.length > 0) {
                            this.priceDetails = consumptionElectricityPrices;
                        }

                        // 根据chargingStationStatus设置状态
                        let statusText = '空闲';
                        // 将chargingStationStatus转换为数字类型，默认空闲
                        let chargingStationStatus = parseInt(item.chargingStationStatus, 10);

                        if (chargingStationStatus === 0) {
                            // 离网
                            statusText = '离网';
                        } else if (chargingStationStatus === 2) {
                            // 忙碌（充电中）
                            statusText = '忙碌';
                        } else if (chargingStationStatus === 1) {
                            // 空闲
                            statusText = '空闲';
                        } else if (chargingStationStatus === 3) {
                            // 故障
                            statusText = '故障';
                        } else {
                            // 其他情况
                            statusText = '离网';
                        }

                        // 确保桩编号的唯一性和完整性
                        let pileNo = chargingPile.pileNo || '';
                        // 如果pileNo为空，尝试从其他字段获取
                        if (!pileNo) {
                            pileNo = chargingPile.id || chargingPile.deviceId || chargingPile.pileId || '';
                        }
                        // 格式化桩编号，去除空格并转为大写
                        pileNo = pileNo.trim().toUpperCase();

                        return {
                            id: chargingPile.id || chargingPile.pileId || index.toString(),
                            name: chargingPile.pileName || chargingPile.name || '未知充电桩',
                            location: chargingPile.locationDesc || chargingPile.address || '未知位置',
                            status: statusText,
                            availablePower: chargingPile.ratedPower ? `${chargingPile.ratedPower}kW` : '0kW',
                            distance: `${Math.floor(Math.random() * 500) + 100}m`, // 模拟距离
                            price: this.calculateCurrentPrice(consumptionElectricityPrices), // 使用当前时间的电价（电价+服务费）
                            isOnline: chargingStationStatus !== 0,
                            qrId: item.qrId || '',
                            pileNo: pileNo
                        };
                    });
                } else {
                    this.chargingPiles = [];
                    this.priceDetails = [];
                }
            } catch (error) {
                console.error('获取可放电充电桩列表失败:', error);
                uni.hideLoading();
                uni.showToast({
                    title: '加载失败，请重试',
                    icon: 'none',
                    duration: 2000
                });
                this.chargingPiles = [];
            }
        },
        // 计算当前时间的电价（电价+服务费）
        calculateCurrentPrice(consumptionElectricityPrices) {
            // 调试日志
            console.log('consumptionElectricityPrices:', consumptionElectricityPrices);
            
            if (!Array.isArray(consumptionElectricityPrices) || consumptionElectricityPrices.length === 0) {
                // 如果没有电价数据，使用默认值
                console.log('No price data, using default');
                return '0.96';
            }
            
            const now = new Date();
            const currentHour = now.getHours() + (now.getMinutes() / 60) + (now.getSeconds() / 3600);
            console.log('Current hour:', currentHour);
            
            // 找到当前时间段的电价
            let currentPrice = 0;
            let serviceFee = 0;
            let found = false;
            
            for (const priceItem of consumptionElectricityPrices) {
                console.log('Price item:', priceItem);
                if (priceItem && priceItem.startTime && priceItem.endTime) {
                    // 处理不同格式的时间值，保持原始格式
                    const parseTime = (time) => {
                        if (typeof time === 'number') {
                            // 保持数字类型
                            return time;
                        } else if (typeof time === 'string') {
                            // 处理时分秒格式，如 "10:59:59"
                            if (time.includes(':')) {
                                // 提取小时部分作为数字
                                const hours = parseInt(time.split(':')[0], 10);
                                const minutes = parseInt(time.split(':')[1], 10) || 0;
                                const seconds = parseInt(time.split(':')[2], 10) || 0;
                                // 转换为小时小数
                                return hours + (minutes / 60) + (seconds / 3600);
                            }
                            // 处理纯数字字符串
                            return parseFloat(time) || 0;
                        } else if (time === null || time === undefined) {
                            // 处理空值
                            return 0;
                        }
                        // 其他类型，尝试转换为数字
                        return parseFloat(time) || 0;
                    };
                    
                    const startTime = parseTime(priceItem.startTime);
                    const endTime = parseTime(priceItem.endTime);
                    console.log('Start time:', startTime, 'End time:', endTime);
                    
                    // 处理跨天的情况
                    if (startTime < endTime) {
                        // 同一天内的时间段
                        if (currentHour >= startTime && currentHour < endTime) {
                            currentPrice = parseFloat(priceItem.price) || 0;
                            serviceFee = parseFloat(priceItem.serviceFee) || 0;
                            found = true;
                            console.log('Found price:', currentPrice, 'Service fee:', serviceFee);
                            break;
                        }
                    } else {
                        // 跨天的时间段（例如 22:00 - 06:00）
                        if (currentHour >= startTime || currentHour < endTime) {
                            currentPrice = parseFloat(priceItem.price) || 0;
                            serviceFee = parseFloat(priceItem.serviceFee) || 0;
                            found = true;
                            console.log('Found price (overnight):', currentPrice, 'Service fee:', serviceFee);
                            break;
                        }
                    }
                }
            }
            
            // 如果没有找到当前时间的电价，使用默认值
            if (!found) {
                console.log('No price found for current time, using default');
                return '0.96';
            }
            
            // 计算总价格（电价+服务费）
            const totalPrice = currentPrice + serviceFee;
            console.log('Total price:', totalPrice);
            // 如果计算结果为0，使用默认值
            if (totalPrice === 0) {
                console.log('Total price is 0, using default');
                return '0.96';
            }
            const result = totalPrice.toFixed(2);
            console.log('Returning price:', result);
            return result;
        },
        showTerms() {
            uni.showModal({
                title: 'V2G服务协议',
                content: '1. V2G服务允许车辆向电网送电，具体收益根据电网需求确定。\n\n2. 用户需确保车辆支持双向充放电功能。\n\n3. 放电过程中最低保留电量由用户自行设置。\n\n4. 收益结算以实际放电量为准。',
                showCancel: false,
                confirmText: '我知道了'
            });
        },
        applyV2G() {
            if (!this.agreeTerms) {
                uni.showToast({
                    title: '请先同意服务协议',
                    icon: 'none'
                });
                return;
            }
            uni.showLoading({ title: '开通中...' });
            setTimeout(() => {
                uni.hideLoading();
                this.v2gEnabled = true;
                this.showApplyPopup = false;
                uni.showToast({
                    title: '开通成功',
                    icon: 'success'
                });
            }, 1500);
        },
        navigateToRecords() {
            uni.navigateTo({
                url: '/charging/discharge-records'
            });
        },
        // 扫码放电
        scanDischarge() {
            uni.scanCode({
                success: async (res) => {
                    console.log('扫码结果:', res);
                    // 提取二维码内容
                    const qrId = this.extractqrId(res.result);

                    console.log('提取到的充电桩编号:', qrId);
                    if (qrId) {
                        try {
                            const isValid = await this.verifyQrCodeWithServer(qrId);
                            if (isValid) {
                                this.handleValidDischarge(qrId);
                            } else {
                                uni.showToast({
                                    title: this.getErrorMsg(),
                                    icon: 'none',
                                    duration: 2000
                                });
                            }
                        } catch (error) {
                            console.error('验证错误:', error);
                            uni.showToast({
                                title: '网络错误，请重试',
                                icon: 'none',
                                duration: 2000
                            });
                        }
                    } else {
                        uni.showToast({
                            title: '不是有效的充电桩编号',
                            icon: 'none',
                            duration: 2000
                        });
                    }
                },
                fail: (err) => {
                    console.error('扫码失败:', err);
                    uni.showToast({
                        title: '扫码失败，请重试',
                        icon: 'none',
                        duration: 2000
                    });
                }
            });
        },
        // 验证二维码
        verifyQrCodeWithServer(qrId) {
            return new Promise((resolve) => {
                if (!this.isValidQrId(qrId)) {
                    this.errorType = 'invalid';
                    return resolve(false);
                }

                getPileInfoByQrId(qrId, this.userInfo.userId, 1).then(res => {
                    console.log('查询充电桩信息:', res);
                    // 检查是否返回"充电桩已被占用"的状态
                    if ((res && res.status == 400) || (res.message && res.message.includes('当前桩正在充电'))) {
                        this.errorType = 'occupied';
                        resolve(false);
                        console.log('充电桩已被占用:', this.errorType);
                        return;
                    }
                    // 检查是否返回"当前桩故障"的状态
                    if (res && res.status == 300) {
                        this.errorType = 'fault';
                        resolve(false);
                        console.log('充电桩故障:', this.errorType);
                        return;
                    }
                    // 检查是否返回"不存在当前充电桩"的状态
                    if (res && res.status == 500 && res.msg && res.msg.includes('不存在当前充电桩')) {
                        this.errorType = 'not_found';
                        resolve(false);
                        console.log('充电桩不存在:', this.errorType);
                        return;
                    }
                    // 检查是否返回"不支持放电"或"不能放电"的状态
                    if (res && res.status == 500 && res.msg && (res.msg.includes('不支持放电') || res.msg.includes('不能放电'))) {
                        this.errorType = 'not_support_discharge';
                        resolve(false);
                        console.log('该充电桩不支持放电:', this.errorType);
                        return;
                    }

                    const isValid = res && res.status === 200;

                    if (isValid) {
                        this.scannedInfo = res.data;
                    }

                    resolve(isValid);
                }).catch(error => {
                    console.error('查询充电桩信息失败:', error);
                    this.errorType = 'invalid';
                    resolve(false);
                });
            });
        },
        // 验证二维码格式
        isValidQrId(qrId) {
            return qrId && qrId.trim().length > 0;
        },
        // 获取错误信息
        getErrorMsg() {
            const errorMap = {
                'invalid': '不是有效的充电桩编号',
                'occupied': '充电桩已被占用',
                'fault': '充电桩故障',
                'not_found': '不存在当前充电桩',
                'not_support_discharge': '该充电桩不支持放电'
            };
            return errorMap[this.errorType] || '不是有效的充电桩编号';
        },
        // 处理有效的放电桩
        handleValidDischarge(qrId) {
            console.log('扫码成功，跳转到放电设置页面:', qrId, this.scannedInfo);
            
            // 存储充电桩信息到store
            if (this.$store && typeof this.$store.commit === 'function') {
                try {
                    this.$store.commit('$uStore', {
                        name: 'scannedPileInfo',
                        value: this.scannedInfo
                    });
                } catch (error) {
                    console.error('存储充电桩信息到store失败:', error);
                }
            }

            uni.showToast({
                title: `扫码成功: ${qrId}`,
                icon: 'none',
                duration: 1500
            });
            
            // 跳转到放电设置页面
            uni.navigateTo({
                url: `/charging/discharge-settings?qrId=${qrId}`
            });
        },
        // 提取二维码中的充电桩编号
        extractqrId(result) {
            let qrId = '';
            const textContent = typeof result === 'string' ? result : JSON.stringify(result);

            // 从URL提取
            try {
                if (textContent.includes('http')) {
                    const queryStart = textContent.indexOf('?');
                    let queryString = '';
                    if (queryStart !== -1) {
                        queryString = textContent.substring(queryStart + 1);
                    }

                    // 尝试从查询参数中提取qrId
                    const paramKeys = ['qrId', 'id', 'code', 'pile', 'qrId', 'cpId'];
                    const params = {};
                    if (queryString) {
                        const queryParams = queryString.split('&');
                        for (const param of queryParams) {
                            const [key, value] = param.split('=');
                            if (key && value) {
                                const decodedKey = decodeURIComponent(key);
                                const decodedValue = decodeURIComponent(value);
                                params[decodedKey] = decodedValue;
                            }
                        }
                    }

                    // 查找有效的参数值
                    for (const key of paramKeys) {
                        const paramValue = params[key];
                        if (paramValue && this.isValidqrId(paramValue, true)) {
                            qrId = paramValue;
                            break;
                        }
                    }

                    // 从路径中提取
                    if (!qrId) {
                        let pathname = textContent;
                        if (pathname.includes('//')) {
                            pathname = pathname.split('//')[1];
                            const pathStart = pathname.indexOf('/');
                            if (pathStart !== -1) {
                                pathname = pathname.substring(pathStart);
                            } else {
                                pathname = '';
                            }
                        }

                        const pathParts = pathname.split('/').filter(part => part);
                        const pathCandidate = pathParts.find(part => this.isValidqrId(part, true));
                        if (pathCandidate) {
                            qrId = pathCandidate;
                        }
                    }
                }
            } catch (e) {
                console.log('URL解析失败:', e);
            }

            // 后备方案提取qrId
            if (!qrId && textContent.includes('qrId=')) {
                try {
                    const qrIdMatch = textContent.match(/qrId=([^&?]+)/i);
                    if (qrIdMatch && qrIdMatch[1]) {
                        const qrIdValue = decodeURIComponent(qrIdMatch[1]);
                        if (this.isValidqrId(qrIdValue, true)) {
                            qrId = qrIdValue;
                        }
                    }
                } catch (e) {
                    console.log('后备方案解析失败:', e);
                }
            }

            // 从JSON提取
            if (!qrId) {
                try {
                    let jsonData;
                    if (typeof result === 'object' && result !== null) {
                        jsonData = result;
                    } else {
                        // 只对可能是JSON的字符串进行解析
                        if (textContent && (textContent.startsWith('{') || textContent.startsWith('['))) {
                            jsonData = JSON.parse(textContent);
                        }
                    }
                    if (jsonData) {
                        const jsonKeys = ['id', 'code', 'pileNumber', 'qrId', 'cpId'];
                        for (const key of jsonKeys) {
                            if (jsonData[key] && this.isValidqrId(jsonData[key], true)) {
                                qrId = jsonData[key];
                                break;
                            }
                        }
                    }
                } catch (e) {
                    console.log('JSON解析失败:', e);
                }
            }

            // 纯文本提取
            if (!qrId) {
                const cleaned = textContent.replace(/[^A-Za-z0-9]/g, '');
                if (this.isValidqrId(cleaned, true)) qrId = cleaned;
            }

            return qrId;
        },
        // 验证充电桩编号
        isValidqrId(qrId, loose = false) {
            if (!qrId || typeof qrId !== 'string') return false;

            const trimmedId = qrId.trim();
            if (trimmedId.length < 8) return false;

            return /^[A-Za-z0-9]+$/.test(trimmedId);
        },
        // 显示电价详情
        showPriceDetail() {
            let content = '分时电价详情\n\n';
            
            if (this.priceDetails && this.priceDetails.length > 0) {
                // 使用从API获取的电价数据
                // 按时间段类型分组
                const periodMap = {
                    '峰时': [],
                    '平时': [],
                    '谷时': []
                };
                
                this.priceDetails.forEach((priceItem) => {
                    if (priceItem && priceItem.startTime && priceItem.endTime) {
                        // 处理时间格式
                        const parseTimeForDisplay = (time) => {
                            if (typeof time === 'number') {
                                return Math.floor(time);
                            } else if (typeof time === 'string') {
                                if (time.includes(':')) {
                                    return time.split(':')[0];
                                }
                                return time;
                            }
                            return time;
                        };
                        
                        const startTime = parseTimeForDisplay(priceItem.startTime);
                        const endTime = parseTimeForDisplay(priceItem.endTime);
                        const price = parseFloat(priceItem.price) || 0;
                        const serviceFee = parseFloat(priceItem.serviceFee) || 0;
                        const totalPrice = price + serviceFee;
                        
                        // 确定时间段类型
                        let periodName = '';
                        const startHour = parseInt(startTime, 10) || 0;
                        if ((startHour >= 9 && startHour < 14) || (startHour >= 17 && startHour < 21)) {
                            periodName = '峰时';
                        } else if ((startHour >= 7 && startHour < 9) || (startHour >= 14 && startHour < 17) || (startHour >= 21 && startHour < 23)) {
                            periodName = '平时';
                        } else {
                            periodName = '谷时';
                        }
                        
                        periodMap[periodName].push({
                            timeRange: `${startTime}:00-${endTime}:00`,
                            price: totalPrice
                        });
                    }
                });
                
                // 生成显示内容
                Object.keys(periodMap).forEach((periodName) => {
                    const periods = periodMap[periodName];
                    if (periods.length > 0) {
                        const timeRanges = periods.map(p => p.timeRange).join(', ');
                        const price = periods[0].price; // 假设同一类型的电价相同
                        content += `${periodName}\n`;
                        content += `时间：${timeRanges}\n`;
                        content += `价格：${price.toFixed(2)}元/度\n\n`;
                    }
                });
            } else {
                //  fallback到默认电价
                content = '分时电价详情\n\n' +
                          '峰时\n' +
                          '时间：9:00-14:00, 17:00-21:00\n' +
                          '价格：0.96元/度\n\n' +
                          '平时\n' +
                          '时间：7:00-9:00, 14:00-17:00, 21:00-23:00\n' +
                          '价格：0.75元/度\n\n' +
                          '谷时\n' +
                          '时间：23:00-7:00\n' +
                          '价格：0.45元/度';
            }
            
            uni.showModal({
                title: '电价详情',
                content: content,
                showCancel: false,
                confirmText: '我知道了',
                success: function(res) {
                    if (res.confirm) {
                        console.log('用户点击了确定');
                    }
                }
            });
        },

    }
};
</script>

<style lang="scss" scoped>
.container {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background: linear-gradient(to bottom, #c4deff, #ffffff);
}

.main-content {
    margin-top: 91px;
    padding: 20rpx;
}

.card-container {
    background: #fff;
    border-radius: 16rpx;
    margin-bottom: 24rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    overflow: hidden;
}

/* 设备信息卡片样式 */
.device-info-card {
    padding: 32rpx;
}

.device-info-section {
    background: #f5f9ff;
    border-radius: 12rpx;
    padding: 24rpx;
    margin-bottom: 32rpx;
}

.device-name {
    display: block;
    font-size: 30rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 16rpx;
}

.discharge-price {
    display: block;
    font-size: 28rpx;
    font-weight: 500;
    color: #ff6b00;
}

.start-v2g-section {
    margin-top: 32rpx;
    padding-top: 32rpx;
    border-top: 1rpx solid #f0f0f0;
    text-align: center;
}

// .start-v2g-button {
//     background: linear-gradient(135deg, #4488fb, #60a5fa);
//     border-radius: 12rpx;
//     // padding: 32rpx;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     color: #fff;
//     font-size: 32rpx;
//     font-weight: 500;
//     cursor: pointer;
//     transition: all 0.3s ease;
//     // margin-bottom: 16rpx;
// }

// .start-v2g-button:hover {
//     opacity: 0.9;
//     transform: translateY(-2rpx);
// }

// .start-v2g-button uni-icons {
//     margin-right: 16rpx;
// }

.price-detail-link {
    font-size: 24rpx;
    color: #4488fb;
    text-decoration: underline;
    cursor: pointer;
}

.intro-card {
    padding: 32rpx;
}

.intro-header {
    display: flex;
    align-items: center;
    margin-bottom: 20rpx;
}

.intro-icon {
    width: 60rpx;
    height: 60rpx;
    margin-right: 20rpx;
}

.intro-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
}

.intro-desc {
    display: block;
    font-size: 28rpx;
    color: #666;
    line-height: 1.6;
    margin-bottom: 24rpx;
}

.open-service-btn {
    width: 100%;
    height: 80rpx;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 40rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 32rpx;
    font-weight: 500;
}

.service-card {
    padding: 0 32rpx;
}

.service-item {
    display: flex;
    align-items: center;
    padding: 32rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
}

.service-item:last-child {
    border-bottom: none;
}

.service-icon {
    width: 64rpx;
    height: 64rpx;
    background: #f5f5f5;
    border-radius: 12rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32rpx;
    margin-right: 24rpx;
}

.service-info {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.service-title {
    font-size: 30rpx;
    color: #333;
    font-weight: 500;
    margin-bottom: 8rpx;
}

.service-desc {
    font-size: 24rpx;
    color: #999;
}

.stats-card {
    padding: 32rpx;
}

.stats-header {
    margin-bottom: 24rpx;
}

.stats-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
}

.stats-grid {
    background: linear-gradient(120deg, #4488fb, #60a5fa);
    border-radius: 16rpx;
    padding: 32rpx;
    display: flex;
    flex-wrap: wrap;
}

.stats-item {
    width: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 16rpx 0;
}

.stats-value {
    font-size: 48rpx;
    font-weight: bold;
    color: #fff;
    margin-bottom: 8rpx;
}

.stats-label {
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.8);
}

/* 弹窗样式 */
.popup-mask {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}

.popup-content {
    width: 80%;
    max-width: 600rpx;
    background: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
}

.popup-title {
    display: block;
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
    text-align: center;
    margin-bottom: 16rpx;
}

.popup-desc {
    display: block;
    font-size: 28rpx;
    color: #666;
    text-align: center;
    margin-bottom: 32rpx;
}

.agreement-section {
    margin-bottom: 32rpx;
}

.agreement-item {
    display: flex;
    align-items: center;
}

.checkbox {
    width: 36rpx;
    height: 36rpx;
    border: 2rpx solid #ddd;
    border-radius: 4rpx;
    margin-right: 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;
}

.checkbox.checked {
    background: #4488fb;
    border-color: #4488fb;
}

.agreement-text {
    font-size: 26rpx;
    color: #666;
}

.link {
    color: #4488fb;
}

.popup-actions {
    display: flex;
    gap: 20rpx;
}

.popup-btn {
    flex: 1;
    height: 80rpx;
    border-radius: 40rpx;
    font-size: 30rpx;
    border: none;
}

.popup-btn.cancel {
    background: #f5f5f5;
    color: #666;
}

.popup-btn.confirm {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
}

.popup-btn.confirm.disabled {
    background: #ccc;
    color: #999;
}

/* 充电桩列表样式 */
.piles-card {
    padding: 32rpx;
}

.piles-list {
    margin-top: 24rpx;
}

.pile-item {
    background: #f9f9f9;
    border-radius: 12rpx;
    padding: 24rpx;
    margin-bottom: 20rpx;
    transition: all 0.3s ease;
}

.pile-item:hover {
    background: #f0f5ff;
    transform: translateY(-2rpx);
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.pile-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;
}

.pile-name {
    font-size: 30rpx;
    font-weight: bold;
    color: #333;
}

.pile-status {
    font-size: 24rpx;
    padding: 8rpx 16rpx;
    border-radius: 16rpx;
}

.pile-status.available {
    background: #e6f7ee;
    color: #00b42a;
}

.pile-status.occupied {
    background: #fff1f0;
    color: #ff4d4f;
}

.pile-info {
    margin-bottom: 20rpx;
}

.info-row {
    display: flex;
    margin-bottom: 12rpx;
}

.info-label {
    font-size: 26rpx;
    color: #666;
    width: 120rpx;
}

.info-value {
    font-size: 26rpx;
    color: #333;
    flex: 1;
}

.info-value.price {
    color: #ff6b00;
    font-weight: 500;
}

/* 扫码按钮容器样式 */
.scan-button-container {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    // padding: 20rpx;
    background: #ffffff;
    box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
    z-index: 100;
}

/* 主内容区底部间距，确保不被扫码按钮覆盖 */
.main-content {
    padding-bottom: 160rpx;
}

.scan-button-container .start-v2g-button {
    background: transparent;
    border: none;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 32rpx;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    height: 60px;
    // margin-bottom: 16rpx;
}

// .scan-button-container .start-v2g-button:hover {
//     opacity: 0.9;
//     transform: translateY(-2rpx);
//     box-shadow: 0 6rpx 16rpx rgba(68, 136, 251, 0.4);
// }

.discharge-icon {
    width: 110px;
    height:110px;
}

/* 充电卡片样式 */
.charge-card {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 25rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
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

    .status-tag {
        font-size: 22rpx;
        padding: 4rpx 12rpx;
        border-radius: 12rpx;

        &.available {
            background-color: #e6f7ee;
            color: #00b42a;
        }

        &.occupied {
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
        display: block;
    }
}

.price-section {
    display: flex;
    align-items: baseline;
    justify-content: space-between;

    .price-left {
        display: flex;
        align-items: baseline;
    }

    .price-label {
        font-size: 24rpx;
        color: #666;
        margin-right: 12rpx;
    }

    .price-symbol {
        font-size: 26rpx;
        color: #ff6b00;
        margin-right: 4rpx;
    }

    .price-num {
        font-size: 40rpx;
        font-weight: bold;
        color: #ff6b00;
        margin-right: 4rpx;
    }

    .price-unit {
        font-size: 24rpx;
        color: #999;
    }

    .price-detail-link {
        font-size: 24rpx;
        color: #4488fb;
        text-decoration: underline;
        cursor: pointer;
    }
}
</style>
