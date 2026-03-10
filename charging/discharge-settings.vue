<template>
    <view class="container">
        <custom-nav-bar title="放电设置" :showBack="true" :showHome="false" :bgColor="'#ffffff'" titleAlign="center" textColor="#000"
            :titleSize="18"></custom-nav-bar>

        <view class="main-content">
            <view class="device-info-section">
                <text class="device-name">{{ getDeviceName() }}</text>
                <view class="price-info">
                    <text class="time-info">分时电价 | 当前 {{ priceInfo.timeRange }}</text>
                    <text class="discharge-price">放电电价 ¥{{ priceInfo.currentPrice }}/度</text>
                </view>
            </view>

            <view class="connection-status-section">
                <view class="status-item">
                    <text class="status-label">充电枪状态</text>
                    <text class="status-value" :class="{ connected: connectorStatus === 2 }">{{ getConnectorStatusText() }}</text>
                </view>
                <view class="status-item">
                    <text class="status-label">工作状态</text>
                    <text class="status-value" :class="{ idle: workStatus === 0 }">{{ getWorkStatusText() }}</text>
                </view>
            </view>

            <view class="profit-info-section">
                <view class="profit-header">
                    <text class="profit-label">预计放电收益</text>
                    <text class="profit-value">+{{ estimatedProfit }}币</text>
                </view>
                <view class="profit-details">
                    <view class="profit-item">
                        <view class="profit-icon clock-icon">
                            <uni-icons type="time" size="32" color="#4488fb"></uni-icons>
                        </view>
                        <text class="profit-item-label">预计放电时长</text>
                        <text class="profit-item-value">{{ estimatedDuration }}分钟</text>
                    </view>
                    <view class="profit-item">
                        <view class="profit-icon power-icon">
                            <uni-icons type="lightning" size="32" color="#4488fb"></uni-icons>
                        </view>
                        <text class="profit-item-label">预计放电电量</text>
                        <text class="profit-item-value">{{ estimatedElectricity }}度</text>
                    </view>
                </view>
            </view>

            <view class="settings-section">
                <view class="settings-item">
                    <text class="settings-label">最低保留电量</text>
                    <view class="slider-container">
                        <view class="slider-value">{{ minBattery }}%</view>
                        <slider :value="minBattery" @change="onSliderChange" min="20" max="80" step="5" activeColor="#4488fb" backgroundColor="#e0e0e0" block-size="24"/>
                        <view class="slider-labels">
                            <text>20%</text>
                            <text>80%</text>
                        </view>
                    </view>
                </view>
            </view>

            <view class="start-v2g-section">
                <view class="start-v2g-button" @click="startV2G">
                    <uni-icons type="play" size="24" color="#fff"></uni-icons>
                    <text>启动V2G放电</text>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
import customNavBar from '@/charging/components/custom-nav-bar.vue';
import { getPileInfoByQrId } from '@/api/devices.js';
import { get3003EnergyDataByPileNo } from '@/api/charging.js';

export default {
    components: {
        customNavBar
    },
    data() {
        return {
            minBattery: 30,
            qrId: '',
            connectorStatus: 0,
            workStatus: 0,
            userInfo: {},
            pileInfo: null,
            priceInfo: {
                currentPrice: 0.965,
                timeRange: '9:00-14:00'
            },
            estimatedProfit: 0,
            estimatedDuration: 60,
            estimatedElectricity: 10
        };
    },
    onLoad(options) {
        if (options.qrId) {
            this.qrId = decodeURIComponent(options.qrId);
            this.initPileData();
            this.loadScannedInfo();
        }
    },
    methods: {
        loadScannedInfo() {
            try {
                // 从store获取扫码信息
                if (this.$store && this.$store.state.scannedPileInfo) {
                    this.pileInfo = this.$store.state.scannedPileInfo;
                    this.updatePriceInfo();
                    this.updateEstimatedValues();
                }
            } catch (error) {
                console.error('加载扫码信息失败:', error);
            }
        },
        updatePriceInfo() {
            if (this.pileInfo && this.pileInfo.consumptionElectricityPrices) {
                const now = new Date();
                const currentHour = now.getHours();
                const currentMinute = now.getMinutes();
                const currentTime = currentHour * 60 + currentMinute;
                
                for (const price of this.pileInfo.consumptionElectricityPrices) {
                    if (price.startTime && price.endTime) {
                        const [startHour, startMin] = price.startTime.split(':').map(Number);
                        const [endHour, endMin] = price.endTime.split(':').map(Number);
                        const startTime = startHour * 60 + startMin;
                        const endTime = endHour * 60 + endMin;
                        
                        if (currentTime >= startTime && currentTime < endTime) {
                            const electricityPrice = price.price || 0;
                            const serviceFee = price.serviceFee || 0;
                            this.priceInfo.currentPrice = (electricityPrice + serviceFee).toFixed(2) || 0.965;
                            this.priceInfo.timeRange = `${price.startTime}-${price.endTime}`;
                            break;
                        }
                    }
                }
            }
        },
        calculateEstimatedProfit() {
            // 根据电价计算预计收益
            this.estimatedProfit = (this.priceInfo.currentPrice * this.estimatedElectricity).toFixed(1);
        },
        updateEstimatedValues() {
            // 根据充电桩信息更新预计值
            if (this.pileInfo && this.pileInfo.chargingPile) {
                // 假设充电桩功率为15kW，计算60分钟的放电电量
                const power = 15; // kW
                this.estimatedDuration = 60; // 分钟
                this.estimatedElectricity = (power * this.estimatedDuration / 60).toFixed(1); // 度
                this.calculateEstimatedProfit();
            }
        },
        async initPileData() {
            try {
                const userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo') || {};
                this.userInfo = userInfo;
                
                if (this.qrId) {
                    const pileInfoRes = await getPileInfoByQrId(this.qrId, userInfo.userId);
                    if (pileInfoRes && pileInfoRes.status === 200 && pileInfoRes.data) {
                        const pileNo = pileInfoRes.data.chargingPile?.pileNo || pileInfoRes.data.pileNo || '';
                        if (pileNo) {
                            this.fetchEnergyData(pileNo);
                        }
                    }
                }
            } catch (error) {
                console.error('初始化充电桩数据失败:', error);
            }
        },
        async fetchEnergyData(pileNo) {
            try {
                const res = await get3003EnergyDataByPileNo(pileNo);
                if (res && res.status === 200 && res.data && res.data.length > 0) {
                    const energyData = res.data[0];
                    this.connectorStatus = energyData.connectorStatusGunHeadStatus || 0;
                    this.workStatus = energyData.workingStatus || 0;
                }
            } catch (error) {
                console.error('获取实时数据失败:', error);
            }
        },
        getConnectorStatusText() {
            if (this.connectorStatus === 2) {
                return '已连接';
            }
            return '未连接';
        },
        getWorkStatusText() {
            const statusMap = {
                0: '空闲',
                1: '预约',
                2: '充电',
                3: '等待',
                4: '充电中',
                5: '充满',
                6: '故障',
                7: '离线'
            };
            return statusMap[this.workStatus] || '未知';
        },
        getDeviceName() {
            if (this.pileInfo && this.pileInfo.chargingPile && this.pileInfo.chargingPile.pileNo) {
                return this.pileInfo.chargingPile.pileNo;
            }
            return '15kW直流柔性智能桩';
        },
        onSliderChange(e) {
            this.minBattery = e.detail.value;
        },
        startV2G() {
            if (this.connectorStatus !== 2) {
                uni.showToast({
                    title: '车未连接，请检查充电枪连接',
                    icon: 'none',
                    duration: 2000
                });
                return;
            }

            if (this.workStatus !== 0) {
                uni.showToast({
                    title: '工作状态非空闲，无法启动放电',
                    icon: 'none',
                    duration: 2000
                });
                return;
            }

            uni.showLoading({ title: '启动中...' });

            const payload = {
                "apiSufix": "pileControlv2",
                "idCode": "02 00 02 05 00 08 02 07 02 00 00 00 00 00 00",
                "address": "01",
                "start_v2g": "1",
                "userId": this.userInfo.userId || 1948
            };

            uni.request({
                url: 'https://iems.neiic.com/chargePile/quick/quickControl',
                method: 'POST',
                data: payload,
                success: (res) => {
                    uni.hideLoading();
                    if (res.statusCode === 200) {
                        uni.showToast({
                            title: 'V2G放电已启动',
                            icon: 'success'
                        });
                        setTimeout(() => {
                            uni.navigateTo({
                                url: '/charging/charging-detail?type=discharge'
                            });
                        }, 1000);
                    } else {
                        uni.showToast({
                            title: '启动失败',
                            icon: 'none'
                        });
                    }
                },
                fail: (error) => {
                    uni.hideLoading();
                    console.error('V2G启动失败:', error);
                    uni.showToast({
                        title: '启动失败',
                        icon: 'none'
                    });
                }
            });
        }
    }
};
</script>

<style scoped>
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

.device-info-section {
    background: #f5f9ff;
    border-radius: 12rpx;
    padding: 24rpx;
    margin-bottom: 32rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.connection-status-section {
    background: #fff;
    border-radius: 12rpx;
    padding: 24rpx;
    margin-bottom: 32rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    display: flex;
    justify-content: space-around;
}

.status-item {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.status-label {
    font-size: 24rpx;
    color: #999;
    margin-bottom: 8rpx;
}

.status-value {
    font-size: 28rpx;
    font-weight: 500;
    color: #666;
}

.status-value.connected {
    color: #52c41a;
}

.status-value.idle {
    color: #52c41a;
}

.device-name {
    display: block;
    font-size: 30rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 16rpx;
}

.time-info {
    display: block;
    font-size: 24rpx;
    color: #666;
    margin-bottom: 8rpx;
}

.discharge-price {
    display: block;
    font-size: 28rpx;
    font-weight: 500;
    color: #ff6b00;
}

.profit-info-section {
    background: #fff;
    border-radius: 16rpx;
    padding: 32rpx;
    margin-bottom: 32rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.profit-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24rpx;
}

.profit-label {
    font-size: 28rpx;
    color: #333;
}

.profit-value {
    font-size: 32rpx;
    font-weight: bold;
    color: #4488fb;
}

.profit-details {
    display: flex;
    justify-content: space-between;
    gap: 24rpx;
}

.profit-item {
    flex: 1;
    background: #f5f9ff;
    border-radius: 12rpx;
    padding: 24rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.profit-icon {
    width: 80rpx;
    height: 80rpx;
    border-radius: 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16rpx;
}

.clock-icon {
    background: #e6f0ff;
}

.power-icon {
    background: #e6f0ff;
}

.profit-item-label {
    font-size: 24rpx;
    color: #666;
    margin-bottom: 8rpx;
}

.profit-item-value {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
}

.settings-section {
    background: #fff;
    border-radius: 16rpx;
    padding: 32rpx;
    margin-bottom: 32rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.settings-item {
    padding: 24rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
}

.settings-item:last-child {
    border-bottom: none;
}

.settings-label {
    display: block;
    font-size: 28rpx;
    color: #333;
    margin-bottom: 16rpx;
}

.slider-container {
    margin-top: 16rpx;
}

.slider-value {
    font-size: 28rpx;
    font-weight: 500;
    color: #4488fb;
    margin-bottom: 16rpx;
    text-align: center;
}

.slider-labels {
    display: flex;
    justify-content: space-between;
    margin-top: 12rpx;
}

.slider-labels text {
    font-size: 22rpx;
    color: #999;
}

.start-v2g-section {
    padding: 20rpx;
}

.start-v2g-button {
    background: linear-gradient(135deg, #4488fb, #60a5fa);
    border-radius: 12rpx;
    padding: 32rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 32rpx;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4rpx 16rpx rgba(68, 136, 251, 0.3);
}

.start-v2g-button:hover {
    opacity: 0.9;
    transform: translateY(-2rpx);
}

.start-v2g-button uni-icons {
    margin-right: 16rpx;
}
</style>