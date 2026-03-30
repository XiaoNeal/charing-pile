<template>
    <view class="container">
        <custom-nav-bar title="放电记录" :showBack="true" :showHome="true" :bgColor="'#f5f8fe'" titleAlign="center"
            textColor="#000" :titleSize="18"></custom-nav-bar>
        <view class="content">
            <view class="summary-card card-container">
                <view class="summary-item">
                    <text class="summary-value">{{ totalIncome }}</text>
                    <text class="summary-label">累计收益（币）</text>
                </view>
                <view class="summary-item">
                    <text class="summary-value">{{ totalDischarge }}</text>
                    <text class="summary-label">累计放电（kWh）</text>
                </view>
                <view class="summary-item">
                    <text class="summary-value">{{ dischargeCount }}</text>
                    <text class="summary-label">放电次数</text>
                </view>
            </view>

            <view class="record-list">
                <view class="record-item card-container" v-for="(record, index) in records" :key="index">
                    <view class="record-header">
                        <text class="pile-name">{{ record.pileName }}</text>
                        <text class="record-status" :class="record.status === '已完成' ? 'status-completed' : 'status-in-progress'">{{ record.status }}</text>
                    </view>
                    <view class="record-time">{{ record.time }}</view>
                    <view class="record-data">
                        <view class="data-item">
                            <text class="data-label">放电量</text>
                            <text class="data-value">{{ record.discharge }}kWh</text>
                        </view>
                        <view class="data-item">
                            <text class="data-label">收益</text>
                            <text class="data-value income">{{ record.income }}币</text>
                        </view>
                        <view class="data-item">
                            <text class="data-label">时长</text>
                            <text class="data-value">{{ record.duration }}</text>
                        </view>
                    </view>
                </view>
            </view>

            <view class="no-record" v-if="records.length === 0 && !loading">
                <text>暂无放电记录</text>
            </view>

            <view class="loading" v-if="loading">
                <text>加载中...</text>
            </view>

            <view class="no-more-data" v-if="!hasMore && records.length > 0">
                <text>没有更多数据了</text>
            </view>
        </view>
    </view>
</template>

<script>
import customNavBar from '@/charging/components/custom-nav-bar.vue';
import request from '@/utils/request';

export default {
    components: {
        customNavBar
    },
    data() {
        return {
            records: [],
            loading: false,
            hasMore: false,
            totalIncome: '0.00',
            totalDischarge: '0.0',
            dischargeCount: 0,
            pageNum: 0,
            pageSize: 10,
        };
    },
    onLoad() {
       
        this.loadDischargeRecords();
    },
    onReachBottom() {
        this.loadMoreRecords();
    },
    methods: {
        // 加载放电记录
        async loadDischargeRecords() {
            if (!this.userInfo?.userId) {
                console.error('未获取到用户ID');
                this.loading = false;
                return;
            }

            this.loading = true;
            
            try {
                const userId = this.userInfo.userId;
                
                const res = await request.get(`/chargePile/piles/GetChargingRecordByUserId?userId=${userId}&pageNum=${this.pageNum}&pageSize=${this.pageSize}&orderType=1`);
                
                if (res && res.status === 200 && res.data && Array.isArray(res.data.content)) {
                    const newRecords = res.data.content.map(record => {
                        const formatDateString = (dateStr) => {
                            if (!dateStr) return null;
                            return dateStr.replace(/-/g, '/');
                        };
                        
                        const startTime = new Date(formatDateString(record.startTime));
                        const endTime = record.endTime ? new Date(formatDateString(record.endTime)) : new Date();
                        const durationMs = endTime - startTime;
                        const hours = Math.floor(durationMs / (1000 * 60 * 60));
                        const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
                        const seconds = Math.floor((durationMs % (1000 * 60)) / 1000);
                        let durationStr = '';
                        if (hours > 0) {
                            durationStr += `${hours}小时`;
                        }
                        if (minutes > 0 || hours > 0) {
                            durationStr += `${minutes}分`;
                        }
                        if (seconds > 0) {
                            durationStr += `${seconds}秒`;
                        }
                        
                        const formatTime = (dateStr) => {
                            if (!dateStr) return '--:--';
                            const date = new Date(formatDateString(dateStr));
                            const month = String(date.getMonth() + 1).padStart(2, '0');
                            const day = String(date.getDate()).padStart(2, '0');
                            const hours = String(date.getHours()).padStart(2, '0');
                            const minutes = String(date.getMinutes()).padStart(2, '0');
                            return `${month}-${day} ${hours}:${minutes}`;
                        };
                        
                        const timeRange = `${formatTime(record.startTime)}-${formatTime(record.endTime)}`;
                        
                        return {
                            pileName: record.pileNo || '未知充电桩',
                            status: record.endTime ? '已完成' : '进行中',
                            time: timeRange,
                            discharge: parseFloat(record.actualElectricity) || 0,
                            income: (parseFloat(record.actualMoney) || 0).toFixed(2),
                            duration: durationStr || '0秒'
                        };
                    });
                    
                    if (this.pageNum === 0) {
                        this.records = newRecords;
                    } else {
                        this.records = [...this.records, ...newRecords];
                    }
                    
                    this.hasMore = newRecords.length === this.pageSize;
                    this.calculateSummary();
                } else {
                    if (this.pageNum === 0) {
                        this.records = [];
                    }
                    this.hasMore = false;
                }
            } catch (error) {
                console.error('获取放电记录失败:', error);
                if (this.pageNum === 0) {
                    this.records = [];
                }
                this.hasMore = false;
            } finally {
                this.loading = false;
            }
        },
        // 计算统计数据
        calculateSummary() {
            let totalIncome = 0;
            let totalDischarge = 0;
            const dischargeCount = this.records.length;
            
            this.records.forEach(record => {
                totalIncome += parseFloat(record.income) || 0;
                totalDischarge += parseFloat(record.discharge) || 0;
            });
            
            this.totalIncome = totalIncome.toFixed(2);
            this.totalDischarge = totalDischarge.toFixed(1);
            this.dischargeCount = dischargeCount;
        },
        // 加载更多记录
        loadMoreRecords() {
            if (this.loading || !this.hasMore) {
                return;
            }
            this.pageNum++;
            this.loadDischargeRecords();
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

.content {
    margin-top: 91px;
    padding: 20rpx;
}

.card-container {
    background: #fff;
    border-radius: 16rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.summary-card {
    display: flex;
    justify-content: space-around;
    padding: 32rpx;
    margin-bottom: 24rpx;
}

.summary-item {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.summary-value {
    font-size: 40rpx;
    font-weight: bold;
    color: #4488fb;
    margin-bottom: 8rpx;
}

.summary-label {
    font-size: 24rpx;
    color: #999;
}

.record-list {
    margin-bottom: 24rpx;
}

.record-item {
    padding: 32rpx;
    margin-bottom: 20rpx;
}

.record-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12rpx;
}

.pile-name {
    font-size: 32rpx;
    font-weight: 500;
    color: #333;
}

.record-status {
    font-size: 24rpx;
    color: #00B42A;
    background: rgba(0, 180, 42, 0.1);
    padding: 4rpx 12rpx;
    border-radius: 8rpx;
}

.status-completed {
    color: #00B42A;
    background: rgba(0, 180, 42, 0.1);
}

.status-in-progress {
    color: #FFA500;
    background: rgba(255, 165, 0, 0.1);
}

.record-time {
    font-size: 24rpx;
    color: #999;
    margin-bottom: 20rpx;
}

.record-data {
    display: flex;
    justify-content: space-between;
    border-top: 1rpx solid #f0f0f0;
    padding-top: 20rpx;
}

.data-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;
}

.data-label {
    font-size: 24rpx;
    color: #999;
    margin-bottom: 8rpx;
}

.data-value {
    font-size: 28rpx;
    color: #333;
    font-weight: 500;
}

.data-value.income {
    color: #00B42A;
}

.no-record {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 100rpx 0;
    color: #999;
    font-size: 28rpx;
}

.loading {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 40rpx;
    color: #999;
    font-size: 28rpx;
}

.no-more-data {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 40rpx;
    color: #ccc;
    font-size: 24rpx;
}
</style>
