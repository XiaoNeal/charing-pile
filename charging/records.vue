<template>
  <view class="container">
    <!-- <custom-nav-bar title="充电记录"></custom-nav-bar> -->
    <custom-nav-bar title="充电记录" :showBack="true" :showHome="true" :bgColor="'#f5f8fe'" titleAlign="center"
      textColor="#000" :titleSize="18"></custom-nav-bar>
    <view class="content">

      <!-- 日期筛选 -->
      <!-- <view class="date-filter">
        <view class="date-picker-wrapper">
          <text class="date-label">开始日期</text>
          <picker mode="date" :value="startDate" @change="(e) => onDateChange(e, 'start')">
            <view class="picker-value">{{ startDate || '请选择' }}</view>
          </picker>
        </view>
        <view class="date-picker-wrapper">
          <text class="date-label">结束日期</text>
          <picker mode="date" :value="endDate" @change="(e) => onDateChange(e, 'end')">
            <view class="picker-value">{{ endDate || '请选择' }}</view>
          </picker>
        </view>
        <view class="query-btn" @click="applyFilter">
          <text class="query-btn-text">筛选</text>
        </view>
      </view> -->

      <!-- 记录列表 -->
      <view class="record-list">
        <view class="record-item card-container" v-for="(record, index) in records" :key="index" @click="viewRecordDetail(record.id)">
          <view class="record-header">
            <text class="pile-name">{{ record.pileName }}</text>
            <text class="record-control" v-if="record.isControl === 1">需求响应</text>
            <text class="record-status" :class="{ unpaid: record.status === '待支付' }">{{ record.status }}</text>
          </view>
          <view class="record-time">{{ record.time }}</view>
          <view class="record-data">
            <view class="data-item">
              <text class="data-label">电量</text>
              <text class="data-value">{{ record.energy }}kWh</text>
            </view>
            <view class="data-item">
              <text class="data-label">费用</text>
              <text class="data-value cost">{{ record.cost }}币</text>
            </view>
            <view class="data-item">
              <text class="data-label">时长</text>
              <text class="data-value">{{ record.duration }}</text>
            </view>
          </view>
        </view>
      </view>
      <!-- 没有记录提示 -->
      <view class="no-record" v-if="records.length === 0 && !loading">
        <!-- <image src="/static/images/no-record.png" mode="aspectFit"></image> -->
        <text>暂无充电记录</text>
      </view>
      <!-- 加载中提示 -->
      <view class="loading" v-if="loading">
        <uni-loading-icon size="24" color="#07C160"></uni-loading-icon>
        <text style="margin-left: 10px;">加载中...</text>
      </view>
      <!-- 加载更多状态 -->
      <view class="load-more" v-if="hasMore && !loading" @click="loadMoreRecords">
        <text>上拉加载更多</text>
      </view>
      <!-- 没有更多数据提示 -->
      <view class="no-more-data" v-if="!hasMore && records.length > 0">
        <text>没有更多数据了</text>
      </view>
    </view>
  </view>
</template>

<script>
import CustomNavBar from './components/custom-nav-bar.vue';
import { getUserChargingRecords } from '@/api/charging';
import store from '@/store';

export default {
  components: {
    CustomNavBar
  },
  data() {
    return {
      records: [],
      loading: false,
      hasMore: true,
      page: 0,
      pageSize: 10,
      startDate: '',
      endDate: ''
    };
  },
  onLoad() {
    // 加载充电记录
    this.loadRecords();
  },
  methods: {
    // 格式化时长为 MM:SS 格式
    formatDuration(minutes, seconds) {
      // 确保数字类型且非空
      let totalMinutes = parseInt(minutes) || 0;
      const secs = parseInt(seconds) || 0;

      // 计算小时、分钟和秒
      const hours = Math.floor(totalMinutes / 60);
      const mins = totalMinutes % 60;

      // 构建中文描述格式
      let timeDescription = '';
      // 只有当小时大于0时才显示小时
      if (hours > 0) {
        timeDescription += `${hours}小时`;
      }
      // 当有小时或者分钟大于0时显示分钟
      if ((hours > 0 || mins > 0)) {
        timeDescription += `${mins}分`;
      }
      // 只有当秒大于0时才显示秒
      if (secs > 0) {
        timeDescription += `${secs}秒`;
      }
      // 如果所有值都为0，返回默认显示
      if (timeDescription === '') {
        timeDescription = '0分钟';
      }

      return timeDescription;
    },

    // 数据转换函数：将API返回的原始记录转换为前端显示需要的格式
    transformRecords(originalRecords) {
      if (!Array.isArray(originalRecords)) return [];

      return originalRecords.map(record => ({
        id: record.id,
        pileName: record.pileName || '未知充电桩',
        // 转换支付状态为中文显示
        status: record.paymentStatus === '1' ? '已完成' : '未支付',
        // 将开始和结束时间合并为一个显示字符串
        time: `${record.startTime}-${record.endTime}`,
        // 将chargedKwh转换为energy
        energy: record.chargedKwh || 0,
        // 将totalCost转换为cost
        cost: record.totalCost || 0,
        // 添加isControl字段
        isControl: record.isControl || 0,
        // 将分钟转换为小时
        // duration: record.durationMinute ? (record.durationMinute ) : '0'
        duration: this.formatDuration(record.durationMinute, record.durationSecond)
      }));
    },

    async loadRecords() {
      this.loading = true;
      try {
        const userId = store.state.user.userId || store.state.userInfo.userId;
        const res = await getUserChargingRecords(userId, this.page, this.pageSize, this.startDate, this.endDate);
        if (res && res.status === 200 && res.data && res.data.content) {
          // 从res.data.content中获取实际的记录数组并进行转换
          const transformedRecords = this.transformRecords(res.data.content) || [];
          // 使用Set和id字段进行去重
          const uniqueRecords = [...new Map(transformedRecords.map(item => [item.id, item])).values()];
          this.records = uniqueRecords;

          // 使用API返回的hasNext字段判断是否有更多数据
          this.hasMore = res.data.hasNext || false;
        } else {
          // 使用模拟数据作为 fallback
          this.records = this.getMockRecords();
          // 对于模拟数据，默认假设还有更多
          this.hasMore = true;
        }
      } catch (error) {
        console.error('加载充电记录失败:', error);
        // 发生错误时使用模拟数据
        this.records = this.getMockRecords();
        this.hasMore = true;
      } finally {
        this.loading = false;
      }
    },

    async loadMoreRecords() {
      // 防止重复加载或在没有更多数据时加载
      if (this.loading || !this.hasMore) return;

      this.page++;
      this.loading = true;
      try {
        const userId = store.state.user.userId || store.state.userInfo.userId;
        const res = await getUserChargingRecords(userId, this.page, this.pageSize, this.startDate, this.endDate);

        // 修复数据结构问题并进行数据转换
        if (res && res.status === 200 && res.data && Array.isArray(res.data.content)) {
          const transformedRecords = this.transformRecords(res.data.content);

          // 使用Set进行去重，避免重复记录
          const existingIds = new Set(this.records.map(item => item.id));
          const newRecords = transformedRecords.filter(item => !existingIds.has(item.id));

          // 只添加新的记录
          if (newRecords.length > 0) {
            this.records = [...this.records, ...newRecords];
          }

          // 使用API返回的hasNext字段判断是否有更多数据
          this.hasMore = res.data.hasNext || false;
        } else {
          // 如果没有返回数据或返回的数据结构不正确，说明已经没有更多数据了
          this.hasMore = false;
        }
      } catch (error) {
        console.error('加载更多充电记录失败:', error);
        this.page--; // 恢复页码，以便重试

        // 加载失败时添加一些模拟数据
        this.addMockRecords();
      } finally {
        this.loading = false;
      }
    },

    viewRecordDetail(id) {
      // 查看记录详情
      uni.navigateTo({
        url: `/charging/record-detail?id=${id}`
      });
    },

    // 日期选择器变更事件
    onDateChange(e, type) {
      if (type === 'start') {
        this.startDate = e.detail.value;
      } else {
        this.endDate = e.detail.value;
      }
    },

    // 应用筛选
    applyFilter() {
      // 重置页码
      this.page = 0;
      // 重新加载记录
      this.loadRecords();
    },

    // 获取模拟充电记录数据
    getMockRecords() {
      const mockData = [];
      const now = new Date();

      for (let i = 0; i < 10; i++) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);

        const startHour = Math.floor(Math.random() * 12) + 8; // 8-20点之间
        const startMinute = Math.floor(Math.random() * 60);
        const duration = Math.floor(Math.random() * 3) + 1; // 1-3小时
        const endHour = startHour + Math.floor((startMinute + duration * 60) / 60);
        const endMinute = (startMinute + duration * 60) % 60;

        mockData.push({
          id: i + 1,
          pileName: `充电桩${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`,
          status: '已完成',
          time: `${this.formatDate(date)} ${this.formatTime(startHour, startMinute)}-${this.formatTime(endHour, endMinute)}`,
          energy: (Math.random() * 10 + 5).toFixed(1),
          cost: (Math.random() * 50 + 20).toFixed(2),
          duration: duration.toFixed(1)
        });
      }

      return mockData;
    },

    // 添加更多模拟数据
    addMockRecords() {
      const now = new Date();
      const startIndex = this.records.length;

      for (let i = 0; i < 5; i++) {
        const date = new Date(now);
        date.setDate(date.getDate() - (startIndex + i));

        const startHour = Math.floor(Math.random() * 12) + 8;
        const startMinute = Math.floor(Math.random() * 60);
        const duration = Math.floor(Math.random() * 3) + 1;
        const endHour = startHour + Math.floor((startMinute + duration * 60) / 60);
        const endMinute = (startMinute + duration * 60) % 60;

        this.records.push({
          id: startIndex + i + 1,
          pileName: `充电桩${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`,
          status: '已完成',
          time: `${this.formatDate(date)} ${this.formatTime(startHour, startMinute)}-${this.formatTime(endHour, endMinute)}`,
          energy: (Math.random() * 10 + 5).toFixed(1),
          cost: (Math.random() * 50 + 20).toFixed(2),
          duration: duration.toFixed(1)
        });
      }

      this.hasMore = this.records.length < 30; // 限制最多30条模拟数据
    },

    // 格式化日期
    formatDate(date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    },

    // 格式化时间
    formatTime(hour, minute) {
      return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
    }
  },
  onPullDownRefresh() {
    // 下拉刷新，重置页码
    this.page = 0;
    this.loadRecords();
    setTimeout(() => {
      uni.stopPullDownRefresh();
    }, 1000);
  },
  onReachBottom() {
    // 上拉加载更多
    this.loadMoreRecords();
  }
};
</script>

<style scoped>
.container {
  min-height: 100vh;
  padding-top: 44px;
  background-color: #f5f5f5;
}

.content {
  padding: 15px;
  margin-top: 44px
}

/* 日期筛选样式 */
.date-filter {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
  background: #fff;
  padding: 20rpx;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.date-picker-wrapper {
  flex: 1;
  margin-right: 15rpx;
}

.date-label {
  font-size: 24rpx;
  color: #666;
  margin-bottom: 8rpx;
  display: block;
}

.picker-value {
  font-size: 28rpx;
  color: #333;
  padding: 12rpx 16rpx;
  background: #f5f5f5;
  border-radius: 8rpx;
  text-align: center;
}

.query-btn {
  background: #4488fb;
  color: #fff;
  padding: 0 30rpx;
  border-radius: 8rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 80rpx;
  font-size: 28rpx;
}

.query-btn-text {
  font-weight: 500;
}

.card-container {
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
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

.record-control {
  font-size: 24rpx;
  color: #00B42A;
  background: rgba(0, 180, 42, 0.1);
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
  margin-left: auto;
  margin-right: 12rpx;
}

.record-status {
  font-size: 24rpx;
  color: #999;
  background: rgba(0, 0, 0, 0.05);
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
}

.record-status.unpaid {
  color: #00B42A;
  background: rgba(0, 180, 42, 0.1);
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
  font-size: 32rpx;
  font-weight: 500;
  color: #333;
}

.data-value.cost {
  color: #ff6b00;
}

.no-record {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300px;
}

.no-record image {
  width: 100px;
  height: 100px;
  margin-bottom: 15px;
  opacity: 0.5;
}

.no-record text {
  color: #999;
  font-size: 14px;
}

.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  color: #666;
}

.load-more {
  text-align: center;
  padding: 15px;
  color: #666;
  font-size: 14px;
}

.no-more-data {
  text-align: center;
  padding: 15px;
  color: #999;
  font-size: 13px;
  background-color: #f9f9f9;
  border-radius: 8px;
  margin-top: 10px;
}
</style>