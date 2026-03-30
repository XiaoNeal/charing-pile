<template>
  <view class="container">
    <!-- 导航栏 -->
    <custom-nav-bar title="运维管理" :showBack="true" :showHome="false" bgColor="#fff" textColor="#333"
      :titleSize="18"></custom-nav-bar>

    <view class="content">
      <!-- 用户管理 -->
      <view class="user-management">
        <view class="section-header">
          <text class="section-title">用户管理</text>
          <button class="add-user-btn" @click="showAddUserPopup = true">添加用户</button>
        </view>

        <!-- 搜索框 -->
        <view class="search-section">
          <uni-easyinput type="text" v-model="searchKeyword" placeholder="搜索用户手机号" @input="searchUsersDebounce" />
        </view>

        <!-- 用户列表 -->
        <view class="user-list">
          <view class="list-header">
            <text class="header-text">用户名</text>
            <text class="header-text">余额</text>
            <text class="header-text">操作</text>
          </view>
          <view class="list-content">
            <view class="user-item" v-for="user in filteredUsers" :key="user.userId">
              <text class="user-phone">{{ user.wxName }}</text>
              <text class="user-balance">¥{{ user.balance.toFixed(2) }}</text>
              <view class="action-buttons">
                <button class="recharge-btn" @click="showRechargePopup(user)">充值</button>
                <button class="refund-btn" @click="showRefundPopup(user)">退款</button>
              </view>
            </view>
            <view v-if="filteredUsers.length === 0" class="empty-list">
              <text>暂无用户数据</text>
            </view>
          </view>
          
          <!-- 分页组件 -->
          <view class="pagination" v-if="totalItems > 0">
            <view class="pagination-info">
              <text>共 {{ totalItems }} 条</text>
              <text>{{ currentPage }} / {{ totalPages }} 页</text>
            </view>
            <view class="pagination-controls">
              <button class="page-btn prev-btn" @click="prevPage" :disabled="currentPage === 1">上一页</button>
              <button class="page-btn next-btn" @click="nextPage" :disabled="currentPage === totalPages">下一页</button>
            </view>
          </view>
        </view>
      </view>

      <!-- 添加用户弹窗 -->
      <view class="popup-mask" v-if="showAddUserPopup" @click="closeAddPopup">
        <view class="popup-content" @click.stop>
          <view class="popup-header">
            <text class="popup-title">添加用户</text>
            <uni-icons type="close" size="24" color="#999" @click="closeAddPopup"></uni-icons>
          </view>

          <view class="form-section">
            <view class="form-item">
              <text class="form-label">手机号 <span class="required">*</span></text>
              <uni-easyinput type="number" v-model="newUser.mobile_phone" placeholder="请输入11位手机号" maxlength="11" />
            </view>
            <view class="form-item">
              <text class="form-label">姓名 <span class="required">*</span></text>
              <uni-easyinput type="text" v-model="newUser.name" placeholder="请输入用户姓名" />
            </view>
            <view class="form-item">
              <text class="form-label">初始余额 <span class="required">*</span></text>
              <uni-easyinput type="digit" v-model="newUser.initialBalance" placeholder="请输入初始余额"
                @input="handleAmountInput('initial')" @blur="formatNumber('initial')" />
            </view>
          </view>

          <view class="popup-footer">
            <button class="cancel-btn" @click="closeAddPopup">取消</button>
            <button class="confirm-btn" @click="addUser"
              :disabled="!newUser.mobile_phone || !newUser.name">确认添加</button>
          </view>
        </view>
      </view>

      <!-- 充值弹窗 -->
      <view class="popup-mask" v-if="showRecharge" @click="closeRechargePopup">
        <view class="popup-content" @click.stop>
          <view class="popup-header">
            <text class="popup-title">充值</text>
            <uni-icons type="close" size="24" color="#999" @click="closeRechargePopup"></uni-icons>
          </view>

          <view class="form-section">
            <text class="form-label">用户：{{ selectedUser.wxName || selectedUser.mobile_phone }}</text>
            <text class="form-label">手机号：{{ selectedUser.mobile_phone }}</text>
            <text class="form-label">当前余额：¥{{ selectedUser.balance.toFixed(2) }}</text>
            <view class="form-item">
              <text class="form-label">充值金额 <span class="required">*</span></text>
              <uni-easyinput type="digit" v-model="rechargeAmount" placeholder="请输入充值金额"
                @input="handleAmountInput('recharge')" @blur="formatNumber('recharge')" />
            </view>
            <view class="form-item">
              <text class="form-label">充值备注</text>
              <uni-easyinput type="text" v-model="rechargeRemark" placeholder="请输入充值备注" />
            </view>
          </view>

          <view class="popup-footer">
            <button class="cancel-btn" @click="closeRechargePopup">取消</button>
            <button class="confirm-btn" @click="recharge" :disabled="rechargeAmount <= 0">确认充值</button>
          </view>
        </view>
      </view>

      <!-- 退款弹窗 -->
      <view class="popup-mask" v-if="showRefund" @click="closeRefundPopup">
        <view class="popup-content" @click.stop>
          <view class="popup-header">
            <text class="popup-title">退款</text>
            <uni-icons type="close" size="24" color="#999" @click="closeRefundPopup"></uni-icons>
          </view>

          <view class="form-section">
            <text class="form-label">用户：{{ selectedUser.mobile_phone }}</text>
            <text class="form-label">当前余额：¥{{ selectedUser.balance.toFixed(2) }}</text>
            <view class="form-item">
              <text class="form-label">退款金额 <span class="required">*</span></text>
              <uni-easyinput type="digit" v-model="refundAmount" placeholder="请输入退款金额"
                @input="handleAmountInput('refund')" @blur="formatNumber('refund')" />
            </view>
            <view class="form-item">
              <text class="form-label">退款备注</text>
              <uni-easyinput type="text" v-model="refundRemark" placeholder="请输入退款备注" />
            </view>
          </view>

          <view class="popup-footer">
            <button class="cancel-btn" @click="closeRefundPopup">取消</button>
            <button class="confirm-btn" @click="refund"
              :disabled="refundAmount <= 0 || refundAmount > selectedUser.balance">确认退款</button>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import CustomNavBar from './components/custom-nav-bar.vue';
import { getAllPileUserInfo, customerInsert, addUserBalance } from '@/api/user';

// 手机号合法性正则
const phoneReg = /^1[3-9]\d{9}$/;
// 防抖函数封装
function debounce(fn, delay = 500) {
  let timer = null;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, arguments), delay);
  };
}

export default {
  components: {
    CustomNavBar
  },
  data() {
    return {
      // 用户管理数据
      users: [],
      allFilteredUsers: [], // 所有符合搜索条件的用户
      filteredUsers: [], // 当前页显示的用户
      searchKeyword: '',
      // 分页相关属性
      currentPage: 1,
      pageSize: 10,
      totalPages: 1,
      totalItems: 0,

      // 添加用户数据
      showAddUserPopup: false,
      newUser: {
        mobile_phone: '',
        name: '',
        initialBalance: 0
      },

      // 充值数据
      showRecharge: false,
      selectedUser: {},
      rechargeAmount: 0,
      rechargeRemark: '',

      // 退款数据
      showRefund: false,
      refundAmount: 0,
      refundRemark: ''
    };
  },
  onLoad() {
    this.loadUsers();
    // 绑定防抖搜索方法
    this.searchUsersDebounce = debounce(this.searchUsers);
  },
  methods: {
    // 加载用户列表
    loadUsers() {
      uni.showLoading({ title: '加载中...' });
      getAllPileUserInfo(387).then(res => {
        if (res && res.status === 200 && res.data) {
          // 将接口返回的数据转换为组件需要的格式
          this.users = res.data.map(user => ({
            userId: user.id,
            mobile_phone: user.phone,
            balance: parseFloat(user.balance),
            name: user.name,
            wxName: user.wxName || ''
          }));
          
          // 初始化分页数据
          this.allFilteredUsers = JSON.parse(JSON.stringify(this.users));
        } else {
          uni.showToast({ title: '获取用户列表失败', icon: 'none' });
          this.users = [];
          this.allFilteredUsers = [];
        }
        this.calculateTotalPages();
        this.currentPage = 1;
        this.paginateUsers();
      }).catch(err => {
        console.error('获取用户列表失败:', err);
        uni.showToast({ title: '网络请求失败', icon: 'none' });
        this.users = [];
        this.allFilteredUsers = [];
      }).finally(() => {
        uni.hideLoading();
      });
    },

    // 搜索用户 - 优化版：过滤空格+匹配用户名
    searchUsers() {
      const keyword = this.searchKeyword.replace(/\s+/g, ''); // 过滤所有空格
      if (!keyword) {
        this.allFilteredUsers = JSON.parse(JSON.stringify(this.users));
      } else {
        this.allFilteredUsers = this.users.filter(user =>
          user.wxName && user.wxName.includes(keyword)
        );
      }
      // 重新计算总页数并重置到第一页
      this.calculateTotalPages();
      this.currentPage = 1;
      this.paginateUsers();
    },
    
    // 计算总页数
    calculateTotalPages() {
      this.totalItems = this.allFilteredUsers.length;
      this.totalPages = Math.ceil(this.totalItems / this.pageSize);
      if (this.totalPages < 1) {
        this.totalPages = 1;
      }
    },
    
    // 分页处理用户数据
    paginateUsers() {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.filteredUsers = this.allFilteredUsers.slice(startIndex, endIndex);
    },
    
    // 页码变更处理
    onPageChange(page) {
      if (page < 1 || page > this.totalPages) {
        return;
      }
      this.currentPage = page;
      this.paginateUsers();
    },
    
    // 上一页
    prevPage() {
      if (this.currentPage > 1) {
        this.onPageChange(this.currentPage - 1);
      }
    },
    
    // 下一页
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.onPageChange(this.currentPage + 1);
      }
    },

    // 显示充值弹窗
    showRechargePopup(user) {
      this.selectedUser = JSON.parse(JSON.stringify(user)); // 深拷贝防止污染原数据
      this.rechargeAmount = 0;
      this.rechargeRemark = '';
      this.showRecharge = true;
    },

    // 显示退款弹窗
    showRefundPopup(user) {
      this.selectedUser = JSON.parse(JSON.stringify(user)); // 深拷贝防止污染原数据
      this.refundAmount = 0;
      this.refundRemark = '';
      this.showRefund = true;
    },

    // 处理金额输入，防止前导零但允许小数输入
    handleAmountInput(type) {
      if (type === 'recharge' && this.rechargeAmount === '0' && !this.rechargeAmount.includes('.')) {
        this.rechargeAmount = '';
      } else if (type === 'initial' && this.newUser.initialBalance === '0' && !this.newUser.initialBalance.includes('.')) {
        this.newUser.initialBalance = '';
      } else if (type === 'refund' && this.refundAmount === '0' && !this.refundAmount.includes('.')) {
        this.refundAmount = '';
      }
    },

    // 金额格式化：强制保留2位小数、禁止负数、禁止0值、去除前导零
    formatNumber(type) {
      let val = 0;
      if (type === 'initial') val = this.newUser.initialBalance;
      if (type === 'recharge') val = this.rechargeAmount;
      if (type === 'refund') val = this.refundAmount;
      
      // 处理非数字/负数/0，去除前导零
      val = String(val).replace(/^0+(?=\d|\.)/, ''); // 去除前导零，包括"00.5"这样的情况
      val = Number(val) > 0 ? Number(val).toFixed(2) : 0;
      
      if (type === 'initial') this.newUser.initialBalance = val;
      if (type === 'recharge') this.rechargeAmount = val;
      if (type === 'refund') this.refundAmount = val;
    },

    // 关闭添加弹窗并重置
    closeAddPopup() {
      this.showAddUserPopup = false;
      this.newUser = { mobile_phone: '', name: '', initialBalance: 0 };
    },
    // 关闭充值弹窗并重置
    closeRechargePopup() {
      this.showRecharge = false;
      this.selectedUser = {};
      this.rechargeAmount = 0;
      this.rechargeRemark = '';
    },
    // 关闭退款弹窗并重置
    closeRefundPopup() {
      this.showRefund = false;
      this.selectedUser = {};
      this.refundAmount = 0;
      this.refundRemark = '';
    },

    // 添加用户 - 完善校验+二次确认+loading
    addUser() {
      const { mobile_phone, name, initialBalance } = this.newUser;
      // 手机号格式校验
      if (!phoneReg.test(mobile_phone)) {
        uni.showToast({ title: '请输入合法的11位手机号', icon: 'none' });
        return;
      }
      // 手机号唯一性校验
      const isExist = this.users.some(u => u.mobile_phone === mobile_phone);
      if (isExist) {
        uni.showToast({ title: '该手机号已存在，请勿重复添加', icon: 'none' });
        return;
      }
      // 二次确认
      uni.showModal({
        title: '温馨提示',
        content: '确认添加该用户吗？',
        success: async (res) => {
          if (res.confirm) {
            uni.showLoading({ title: '添加中...' });
            try {
              // 调用添加用户接口
              const response = await customerInsert({
                tels: [mobile_phone], // 当前仅支持单条添加，所以数组中只有一个手机号
                areaInfoId: 387,
                areaLevelId: 883
              });
              
              // 检查接口返回状态
              if (response && response.status === 200) {
                // 添加成功，重新加载用户列表
                await this.loadUsers();
                this.closeAddPopup();
                uni.showToast({ title: '添加用户成功', icon: 'success' });
              } else {
                // 接口返回错误
                uni.showToast({ title: '添加用户失败: ' + (response.msg || '未知错误'), icon: 'none' });
              }
            } catch (error) {
              // 网络错误或其他异常
              console.error('添加用户失败:', error);
              uni.showToast({ title: '网络请求失败', icon: 'none' });
            } finally {
              uni.hideLoading();
            }
          }
        }
      })
    },

    // 充值 - 完善校验+二次确认+loading
    async recharge() {
      const amount = parseFloat(this.rechargeAmount);
      if (amount <= 0) {
        uni.showToast({ title: '充值金额必须大于0', icon: 'none' });
        return;
      }
      uni.showModal({
        title: '充值确认',
        content: `确认给【${this.selectedUser.mobile_phone}】充值¥${amount.toFixed(2)}吗？`,
        success: async (res) => {
          if (res.confirm) {
            uni.showLoading({ title: '充值中...' });
            try {
              // 调用充值接口
              const response = await addUserBalance(
                this.selectedUser.userId,
                amount,
                this.rechargeRemark
              );
              
              // 检查接口返回状态
              if (response && response.status === 200) {
                // 充值成功，重新加载用户列表
                await this.loadUsers();
                this.closeRechargePopup();
                uni.showToast({ title: '充值成功', icon: 'success' });
              } else {
                // 接口返回错误
                uni.showToast({ title: '充值失败: ' + (response.msg || '未知错误'), icon: 'none' });
              }
            } catch (error) {
              // 网络错误或其他异常
              console.error('充值失败:', error);
              uni.showToast({ title: '网络请求失败', icon: 'none' });
            } finally {
              uni.hideLoading();
            }
          }
        }
      })
    },

    // 退款 - 完善校验+二次确认+loading
    async refund() {
      const amount = parseFloat(this.refundAmount);
      if (amount <= 0) {
        uni.showToast({ title: '退款金额必须大于0', icon: 'none' });
        return;
      }
      if (amount > this.selectedUser.balance) {
        uni.showToast({ title: '退款金额不能大于用户余额', icon: 'none' });
        return;
      }
      uni.showModal({
        title: '退款确认',
        content: `确认给【${this.selectedUser.mobile_phone}】退款¥${amount.toFixed(2)}吗？`,
        success: async (res) => {
          if (res.confirm) {
            uni.showLoading({ title: '退款中...' });
            try {
              // 使用充值接口实现退款，金额传递负数
              const response = await addUserBalance(
                this.selectedUser.userId,
                -amount, // 传递负数金额实现退款
                this.refundRemark
              );
              
              // 检查接口返回状态
              if (response && response.status === 200) {
                // 退款成功，重新加载用户列表
                await this.loadUsers();
                this.closeRefundPopup();
                uni.showToast({ title: '退款成功', icon: 'success' });
              } else {
                // 接口返回错误
                uni.showToast({ title: '退款失败: ' + (response.msg || '未知错误'), icon: 'none' });
              }
            } catch (error) {
              // 网络错误或其他异常
              console.error('退款失败:', error);
              uni.showToast({ title: '网络请求失败', icon: 'none' });
            } finally {
              uni.hideLoading();
            }
          }
        }
      })
    }
  }
};
</script>

<style scoped>
.container {
  width: 100%;
  height: 100vh;
  background: #f5f5f5;
  box-sizing: border-box;
  overflow: hidden;
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
}

.content {
  padding: 20rpx;
  margin-top: 90px;
  height: calc(100% - 90px);
  overflow-y: auto;
  box-sizing: border-box;
}

/* 用户管理 */
.user-management {
  background: #fff;
  border-radius: 20rpx;
  padding: 20rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
  padding-bottom: 10rpx;
  border-bottom: 1px solid #e4e7ed;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.add-user-btn {
  background-color: #4488FB;
  color: white;
  font-size: 28rpx;
  padding: 8rpx 16rpx;
  border-radius: 8rpx;
  line-height: 1;
  border: none;
}

/* 搜索框 */
.search-section {
  margin-bottom: 20rpx;
}

.search-section :deep(.uni-easyinput__input) {
  border-radius: 8rpx;
  font-size: 28rpx;
}

/* 用户列表 */
.user-list {
  background: #fff;
  border-radius: 20rpx;
  overflow: hidden;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 20rpx;
  background-color: #f7f7f7;
  font-size: 28rpx;
  font-weight: bold;
  color: #666;
}

.header-text {
  flex: 1;
  text-align: center;
}

.header-text:nth-child(1) {
  text-align: left;
}

.header-text:nth-child(3) {
  text-align: right;
}

.list-content {
  padding: 0 20rpx;
  min-height: 100rpx;
}

.user-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25rpx 0;
  border-bottom: 1px solid #e4e7ed;
}

.user-item:last-child {
  border-bottom: none;
}

.user-phone {
  flex: 1;
  font-size: 28rpx;
  color: #333;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-balance {
  flex: 1;
  font-size: 28rpx;
  font-weight: bold;
  color: #4488FB;
  text-align: center;
}

.action-buttons {
  flex: 1;
  display: flex;
  justify-content: flex-end;
  gap: 10rpx;
}

.recharge-btn {
  background-color: #4CAF50;
  color: white;
  font-size: 28rpx;
  padding: 10rpx 20rpx;
  border-radius: 8rpx;
  line-height: 1;
  border: none;
}

.refund-btn {
  background-color: #FF6B6B;
  color: white;
  font-size: 28rpx;
  padding: 10rpx 20rpx;
  border-radius: 8rpx;
  line-height: 1;
  border: none;
}

.empty-list {
  padding: 40rpx 0;
  text-align: center;
  font-size: 28rpx;
  color: #999;
}

/* 分页组件样式 */
.pagination {
  padding: 20rpx 30rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #e4e7ed;
  background-color: #fafafa;
}

.pagination-info {
  display: flex;
  gap: 20rpx;
  font-size: 28rpx;
  color: #606266;
}

.pagination-controls {
  display: flex;
  gap: 16rpx;
}

.page-btn {
  padding: 0 32rpx;
  height: 72rpx;
  font-size: 28rpx;
  line-height: 72rpx;
  border-radius: 12rpx;
  background-color: #fff;
  border: 1px solid #dcdfe6;
  color: #606266;
}

.page-btn[disabled] {
  background-color: #f5f7fa;
  color: #c0c4cc;
  border-color: #ebeef5;
}

.page-btn.prev-btn {
}

.page-btn.next-btn {
}

.page-btn:not([disabled]):active {
  background-color: #ecf5ff;
  border-color: #d9ecff;
  color: #409eff;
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
  z-index: 999;
}

.popup-content {
  background: #fff;
  border-radius: 24rpx;
  width: 90%;
  max-width: 520rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.15);
  overflow: hidden;
}

.popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 28rpx 32rpx;
  border-bottom: 1px solid #e4e7ed;
  background-color: #fafafa;
}

.popup-title {
  font-size: 34rpx;
  font-weight: bold;
  color: #333;
}

.popup-header uni-icons {
  color: #999;
}

.form-section {
  padding: 32rpx;
}

.form-item {
  margin-bottom: 32rpx;
}

.form-item:last-child {
  margin-bottom: 0;
}

.form-label {
  display: block;
  font-size: 28rpx;
  color: #333;
  margin-bottom: 16rpx;
  font-weight: 500;
}

.required {
  color: #FF6B6B;
  margin-left: 4rpx;
}

.form-section .uni-easyinput__input {
  border-radius: 12rpx;
  font-size: 28rpx;
  border: 1px solid #e4e7ed;
  padding: 18rpx 20rpx;
}

.form-section .uni-easyinput__input:focus {
  border-color: #4488FB;
}

.popup-footer {
  display: flex;
  justify-content: flex-end;
  gap: 16rpx;
  padding: 24rpx 32rpx;
  border-top: 1px solid #e4e7ed;
  background-color: #fafafa;
}

.cancel-btn {
  background-color: #f5f5f5;
  color: #666;
  font-size: 28rpx;
  padding: 14rpx 32rpx;
  border-radius: 12rpx;
  line-height: 1;
  border: none;
  font-weight: 500;
}

.confirm-btn {
  background-color: #4488FB;
  color: white;
  font-size: 28rpx;
  padding: 14rpx 32rpx;
  border-radius: 12rpx;
  line-height: 1;
  border: none;
  font-weight: 500;
}

button[disabled].confirm-btn {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>