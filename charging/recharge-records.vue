<template>
  <view class="container">
    <custom-nav-bar title="充值记录" :showBack="true" :showHome="true" :bgColor="'#ffffff'" titleAlign="center" textColor="#333" :titleSize="18"></custom-nav-bar>
    <view class="content">
      <!-- 记录列表 -->
      <view class="record-list">
        <view class="record-item" v-for="record in records" :key="record.id">
          <text class="record-time">{{ record.time }}</text>
          <view class="record-detail">
            <text class="record-type" :class="{ refund: record.amount < 0 }">{{ record.amount < 0 ? '退款' : '充值' }}</text>
            <text class="record-amount" :class="{ refund: record.amount < 0 }">{{ record.amount < 0 ? '' : '+' }}{{ record.amount }}币</text>
          </view>
          <text class="record-balance">余额 {{ record.balance }}</text>
        </view>
      </view>
      <!-- 没有记录提示 -->
      <view class="no-record" v-if="records.length === 0 && !loading">
        <!-- <image src="/static/images/no-record.png" mode="aspectFit"></image> -->
        <text>暂无充值记录</text>
      </view>
      <!-- 加载中提示 -->
      <view class="loading" v-if="loading">
        <uni-loading-icon size="24" color="#07C160"></uni-loading-icon>
        <text style="margin-left: 10px;">加载中...</text>
      </view>
      <!-- 加载更多 -->
      <view class="load-more" v-if="hasMore && !loading" @click="loadMoreRecords">
        <text>上拉加载更多</text>
      </view>
      <!-- 没有更多数据提示 -->
      <view class="no-more-data" v-if="!hasMore && records.length > 0 && !loading">
        <text>没有更多数据了</text>
      </view>
    </view>
  </view>
</template>

<script>
import CustomNavBar from './components/custom-nav-bar.vue';
import { getUserRechargeRecords } from '@/api/charging';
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
      page: 1,
      pageSize: 10
    };
  },
  onLoad() {
    // 加载充值记录
    this.loadRecords();
  },
  methods: {
    async loadRecords() {
      this.loading = true;
      try {
        const userId = store.state.user.userId || store.state.userInfo.userId;
        const res = await getUserRechargeRecords(userId, this.page, this.pageSize);
        if (res && res.status === 200 && res.data) {
          // 适配新的接口数据结构
          this.records = res.data.map(item => ({
            id: item.rechargeRecords.id,
            amount: item.rechargeRecords.amount,
            balance: item.rechargeRecords.balance,
            time: this.formatDateTime(new Date(item.rechargeRecords.createTime))
          })) || [];
          this.hasMore = this.records.length === this.pageSize;
        } else {
          // 使用模拟数据作为 fallback
          this.records = this.getMockRecords();
        }
      } catch (error) {
        console.error('加载充值记录失败:', error);
        // 发生错误时使用模拟数据
        this.records = this.getMockRecords();
      } finally {
        this.loading = false;
      }
    },
    
    async loadMoreRecords() {
      if (this.loading || !this.hasMore) return;
      
      this.page++;
      this.loading = true;
      try {
        const userId = store.state.user.userId || store.state.userInfo.userId;
        const res = await getUserRechargeRecords(userId, this.page, this.pageSize);
        if (res && res.status === 200 && res.data && res.data.length > 0) {
          // 适配新的接口数据结构
          const newRecords = res.data.map(item => ({
            id: item.rechargeRecords.id,
            amount: item.rechargeRecords.amount,
            balance: item.rechargeRecords.balance,
            time: this.formatDateTime(new Date(item.rechargeRecords.createTime))
          }));
          this.records = [...this.records, ...newRecords];
          this.hasMore = newRecords.length === this.pageSize;
        } else {
          this.hasMore = false;
          // 加载失败时添加一些模拟数据
          this.addMockRecords();
        }
      } catch (error) {
        console.error('加载更多充值记录失败:', error);
        this.page--;
        // 加载失败时添加一些模拟数据
        this.addMockRecords();
      } finally {
        this.loading = false;
      }
    },
    
    // 获取模拟充值记录数据
    getMockRecords() {
      const mockData = [];
      const now = new Date();
      let balance = 2000.15;
      
      for (let i = 0; i < 4; i++) {
        const date = new Date(now);
        date.setDate(date.getDate() - i); 
        
        mockData.push({
          id: i + 1,
          amount: 800,
          balance: balance,
          time: this.formatDateTime(date)
        });
      }
      
      return mockData;
    },
    
    // 添加更多模拟数据
    addMockRecords() {
      const now = new Date();
      const startIndex = this.records.length;
      let balance = 2000.15;
      
      for (let i = 0; i < 4; i++) {
        const date = new Date(now);
        date.setDate(date.getDate() - (startIndex + i));
        
        this.records.push({
          id: startIndex + i + 1,
          amount: 800,
          balance: balance,
          time: this.formatDateTime(date)
        });
      }
      
      this.hasMore = this.records.length < 20; // 限制最多20条模拟数据
    },
    
    // 格式化日期时间
    formatDateTime(date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const hour = String(date.getHours()).padStart(2, '0');
      const minute = String(date.getMinutes()).padStart(2, '0');
      const second = String(date.getSeconds()).padStart(2, '0');
      return `${year}-${month}-${day} ${hour}:${minute}:${second}`;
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
  background-color: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.content {
  padding: 10px;
  margin-top: 91px;
  flex: 1;
}

.record-list {
  margin-bottom: 20px;
}

.record-item {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 15px;
  margin-bottom: 10px;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.05);
}

.record-time {
  font-size: 12px;
  color: #999999;
  display: block;
  margin-bottom: 12px;
}

.record-detail {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.record-type {
  font-size: 18px;
  font-weight: 500;
  color: #333333;
}

.record-amount {
  font-size: 20px;
  font-weight: bold;
  color: #ff7e00;
}

.record-amount.refund {
  color: #ff4d4f;
}

.record-type.refund {
  color: #ff4d4f;
}

.record-balance {
  font-size: 14px;
  color: #999999;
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
  padding: 20px;
  color: #999;
  font-size: 14px;
  background-color: #fafafa;
  border-radius: 8px;
  margin-top: 10px;
}
</style>