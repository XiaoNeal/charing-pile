<template>
    <view class="notifications-container">
        <!-- 导航栏 -->
        <custom-nav-bar title="系统通知" :showBack="true" :showHome="false" :bgColor="'unset'" titleAlign="center"
            textColor="#333" :titleSize="18"></custom-nav-bar>

        <!-- 通知列表 -->
        <view class="notification-list">
            <!-- 加载状态 -->
            <view v-if="loading" class="loading-state">
                <text>加载中...</text>
            </view>
            
            <!-- 错误状态 -->
            <view v-else-if="error" class="error-state">
                <text>{{ error }}</text>
                <button size="mini" @click="fetchUserControlSuggestions">重试</button>
            </view>
            
            <!-- 空状态 -->
            <view v-else-if="notifications.length === 0" class="empty-state">
                <text>暂无通知</text>
            </view>
            
            <!-- 通知列表 -->
            <view v-else v-for="(notification, index) in notifications" :key="index" :data-key="notification.id" class="notification-item"
                :class="{ 'read': notification.isRead }" @click="markAsRead(index)">
                <!-- 日期时间行 -->
                <view class="notification-date-time">
                    <text class="notification-date">{{ formatDate(notification.time) }}</text>
                    <text class="notification-time">{{ formatTimeOnly(notification.time) }}</text>
                </view>

                <!-- 标题和状态行 -->
                <view class="notification-main">
                    <text class="notification-title" style="font-size: 16px; font-weight: bold; font-family: '黑体', sans-serif;">{{ notification.title }}</text>
                    <view class="notification-status">
                        <text :style="{
                            color: notification.status === 'pending' ? '#FF0000' : 
                                   notification.status === 'accepted' ? '#00B42A' : 
                                   notification.status === 'rejected' ? '#999999' : '#000000'
                        }">
                            {{ notification.status === 'pending' ? '未处理' :
                               notification.status === 'accepted' ? '已接受' :
                                   notification.status === 'rejected' ? '已拒绝' : '' }}
                        </text>
                        <uni-icons v-if="notification.status === 'pending'" class="notification-arrow" type="arrowright"
                            size="20" color="#999" @click.stop="showDemandResponsePopup(notification)"></uni-icons>
                    </view>
                </view>
                <view v-if="!notification.isRead" class="unread-dot"></view>
            </view>

            <!-- 空状态 -->
            <view v-if="notifications.length === 0" class="empty-state">
                <uni-icons type="notice" size="60" color="#999999"></uni-icons>
                <text class="empty-text">暂无通知</text>
            </view>
        </view>

        <!-- 需求响应弹窗 -->
        <view v-if="isDemandResponseVisible" class="custom-popup-mask">
            <!-- 自定义弹窗内容 -->
            <view class="demand-response-container" @click.stop>
                <!-- 标题区域 -->
                <view class="demand-response-header">
                    <text class="demand-response-title">参与需求响应邀请</text>
                    <text class="demand-response-subtitle">节能减排 · 共创绿色未来</text>
                    <!-- 关闭按钮 -->
                    <view class="close-btn" @click="handleClose">×</view>
                </view>

                <!-- 时间信息 -->
                <text class="popup-time">{{ currentNotification ? formatDate(currentNotification.time) + ' ' +
                    formatTimeOnly(currentNotification.time) : '' }}</text>

                <!-- 内容区域 -->
                <view class="demand-response-content">
                    <text class="demand-response-text">
                        因近期电力供应紧张，现诚挚邀请您参与电力需求响应。感谢您主动践行社会责任、为国家能源平衡助力，您的积极参与将帮助电网错峰减负、保障关键领域用电稳定，这份担当与支持，终将汇聚成保障能源安全的强大力量，我们也将以实际福利回馈您的付出！</text>
                </view>

                <!-- 滑块和刻度容器 -->
                <view class="slider-container">
                    <!-- 标准slider组件 -->
                    <slider min="0" max="100" step="1" :value="demandResponseLevel" 
                            @change="onSliderChange" 
                            activeColor="#007AFF" 
                            backgroundColor="#E0E0E0" 
                            block-size="24"
                            show-value="true"/>
                    
                    <!-- 显示当前百分比值 -->
                    <text class="slider-value" style="text-align: center; width: 100%; display: block;">响应柔度值：{{ demandResponseLevel }}%{{ demandResponseLevel === 0 ? '（拒绝响应）' : demandResponseLevel === 100 ? '（完全响应）' : '' }}</text>
                </view>

                <!-- 确认按钮 -->
                <view class="confirm-btn" @click="handleConfirmResponse">确认</view>

                <!-- 复选框 -->
                <!-- <view class="demand-response-checkbox">
                    <view class="checkbox-container" @click="toggleRemember">
                        <view class="checkbox-box" :class="{ 'checked': rememberChoice }">
                            <text v-if="rememberChoice" class="checkbox-icon">✓</text>
                        </view>
                    </view>
                    <text class="checkbox-label" @click="toggleRemember">记住我的选择，30天内不再提示</text>
                </view> -->
            </view>
        </view>
    </view>
</template>

<script>
import customNavBar from '@/charging/components/custom-nav-bar.vue';
import { getUserControlSuggestionsByUserId, updateIsReadByUserControlSuggestionId } from '@/api/devices';

export default {
    components: {
        customNavBar
    },
    data() {

        return {
            isDemandResponseVisible: false,
            currentNotification: null,
            loading: false,
            error: null,
            notifications: [],
            demandResponseLevel: 0, // 默认响应柔度值为0% 
        };
    },
    methods: {
        // navigateBack() {
        //     uni.navigateBack();
        // },

        markAsRead(index) {
            if (!this.notifications[index].isRead) {
                this.notifications[index].isRead = true;
                // 这里可以调用API更新服务器上的通知状态
                this.updateNotificationStatus(this.notifications[index].id, true);
                
            }
        },

        // 转换日期字符串为iOS兼容格式
        getIOSCompatibleDate(timeStr) {
            if (typeof timeStr !== 'string') return new Date();

            // 将 "yyyy-MM-dd HH:mm:ss" 格式转换为 "yyyy/MM/dd HH:mm:ss" 格式
            // iOS 支持的格式: "yyyy/MM/dd"、"yyyy/MM/dd HH:mm:ss"、"yyyy-MM-dd"、"yyyy-MM-ddTHH:mm:ss"、"yyyy-MM-ddTHH:mm:ss+HH:mm"
            if (timeStr.includes('-') && timeStr.includes(' ')) {
                timeStr = timeStr.replace(/-(\d{1,2})-(\d{1,2}) /, '/$1/$2 ');
            }

            return new Date(timeStr);
        },

        formatDate(timeStr) {
            // 格式化日期
            const date = this.getIOSCompatibleDate(timeStr);
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`;
        },

        formatTimeOnly(timeStr) {
            // 格式化时间
            const date = this.getIOSCompatibleDate(timeStr);
            const hours = String(date.getHours()).padStart(2, '0');
            const minutes = String(date.getMinutes()).padStart(2, '0');
            const seconds = String(date.getSeconds()).padStart(2, '0');
            return `${hours}:${minutes}:${seconds}`;
        },

        formatTime(timeStr) {
            // 格式化时间显示（这个方法可能不再使用，但保留以防止其他地方调用）
            const date = this.getIOSCompatibleDate(timeStr);
            const now = new Date();
            const diff = now - date;

            // 计算时间差（天、小时、分钟）
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor(diff / (1000 * 60));

            if (days > 0) {
                return `${days}天前`;
            } else if (hours > 0) {
                return `${hours}小时前`;
            } else if (minutes > 0) {
                return `${minutes}分钟前`;
            } else {
                return '刚刚';
            }
        },

        async updateNotificationStatus(id, isRead) {
            try {
                // 调用后端API更新通知已读状态
                const response = await updateIsReadByUserControlSuggestionId(id, isRead ? 1 : 0);
                // 触发事件通知 my.vue 页面更新未读通知数量
                uni.$emit('notificationRead');
                console.log(`更新通知ID: ${id} 状态为: ${isRead ? '已读' : '未读'}`, response);
            } catch (error) {
                console.error('更新通知状态失败:', error);
                // 失败时可以选择回滚UI状态，或者保持UI状态并提示用户
            }
        },
        // 实际项目中应该调用后端API


        loadNotifications() {
            // 模拟加载通知数据
            // 实际项目中应该调用后端API获取数据
        },
        
        // 获取用户控制建议列表
        async fetchUserControlSuggestions() {
            this.loading = true;
            this.error = null;
            try {
                // 从userInfo中获取用户ID
                const userId = this.userInfo.userId || '';
                const response = await getUserControlSuggestionsByUserId(userId);
                
                // 处理接口返回的数据，确保标题为需求响应，并转换isAgree参数为状态
                const rawData = response.data || [];
                this.notifications = rawData.map(item => {
                    // 根据isAgree参数设置状态
                    let status = 'pending'; // 默认未处理
                    if (item.isAgree === -1) {
                        status = 'rejected';
                    } else if (item.isAgree === 1) {
                        status = 'accepted';
                    } else if (item.isAgree === 0 || item.isAgree === 2) {
                        status = 'pending';
                    }
                    
                    return {
                        ...item,
                        title: '需求响应', // 确保标题为需求响应
                        status: status,
                        isRead: item.isRead || false,
                        time: item.createTime || new Date().toLocaleString('zh-CN')
                    };
                });
                console.log('获取到用户控制建议:', this.notifications);
            } catch (err) {
                console.error('获取用户控制建议失败:', err);
                this.error = '获取通知失败，请重试';
                // 出错时显示默认通知数据作为后备
                this.notifications = [
                
                ];
            } finally {
                this.loading = false;
            }
        },

        showDemandResponsePopup(notification) {
            this.currentNotification = notification;
            // 设置默认响应柔度值
            this.demandResponseLevel = 0;
            
            this.isDemandResponseVisible = true;
            console.log('显示需求响应弹窗', notification);
        },
        
        // 滑块值变化处理方法
        onSliderChange(event) {
            // 获取滑块值并转换为数字
            let value = Number(event.detail.value);
            // 确保值在0-100范围内且为整数
            this.demandResponseLevel = Math.max(0, Math.min(100, Math.round(value)));
        },
        
        // 处理确认响应
        handleConfirmResponse() {
            if (this.currentNotification) {
                // 根据响应柔度值设置状态
                let isAgree = 1; // 默认接受
                if (this.demandResponseLevel === 0) {
                    isAgree = -1; // 拒绝响应
                }
                
                // 设置通知状态
                this.currentNotification.status = isAgree === 1 ? 'accepted' : 'rejected';
                
                // 记录日志
                console.log(`确认需求响应，柔度值: ${this.demandResponseLevel}%`, this.currentNotification);
                
                // 准备接口参数
                const params = {
                    isAgree: isAgree,
                    userControlSuggestionId: this.currentNotification.id || 1, // 使用通知ID，默认1
                    flexibilityRatio: this.demandResponseLevel / 100 // 响应程度参数，将百分比转换为0-1范围
                };
                
                const logPrefix = isAgree === 1 ? '同意' : '拒绝';
                console.log(`调用${logPrefix}接口参数:`, params);
                
                // 导入并使用api/devices.js中的agreeChargingPileControl函数
                import('@/api/devices').then(({ agreeChargingPileControl }) => {
                    agreeChargingPileControl(params).then(res => {
                        console.log(`${logPrefix}接口调用成功:`, res);
                        
                        // 根据不同操作类型显示相应提示
                        // 根据status字段判断是否成功
                        if (res.status === 200) {
                            if (isAgree === 1) {
                                uni.showToast({
                                    title: '已成功参与需求响应',
                                    icon: 'success',
                                    duration: 2000
                                });
                            }
                        } else if (res.status === 500 && res.msg === '不存在当前调控请求') {
                            // 特殊情况：不存在当前调控请求
                            console.log(`${logPrefix}不存在当前调控请求`);
                            if (isAgree === 1) {
                                uni.showToast({
                                    title: '该调控请求已不存在',
                                    icon: 'none',
                                    duration: 2000
                                });
                            }
                        } else {
                            // 其他失败情况
                            console.log(`${logPrefix}处理失败，状态码: ${res.status}, 消息: ${res.msg}`);
                            if (isAgree === 1) {
                                uni.showToast({
                                    title: '处理失败，请稍后重试',
                                    icon: 'none',
                                    duration: 2000
                                });
                            }
                        }
                    }).catch(error => {
                        console.error(`${logPrefix}接口调用失败:`, error);
                        
                        // 根据不同操作类型显示相应失败提示
                        if (isAgree === 1) {
                            uni.showToast({
                                title: '参与失败，请稍后重试',
                                icon: 'none',
                                duration: 2000
                            });
                        }
                    });
                });
                
                // 关闭弹窗
                this.isDemandResponseVisible = false;
                

            }
        },
        
        // 处理弹窗关闭
        handlePopupClose() {
            // 调用接口，isAgree=2表示"暂不处理"
            this.handleDemandResponseChoice(2);
        },

        // 处理需求响应选择
        handleDemandResponseChoice(isAgree, level = 0) {
            if (this.currentNotification) {
                // 设置通知状态
                this.currentNotification.status = isAgree === 1 ? 'accepted' : 'rejected';

                // 关闭弹窗
                this.isDemandResponseVisible = false;

                // 记录日志
                const action = isAgree === 1 ? '接受' : '拒绝';
                console.log(`${action}需求响应`, this.currentNotification);

                // 准备接口参数
                const params = {
                    isAgree: isAgree,
                    userControlSuggestionId: this.currentNotification.id || 1, // 使用通知ID，默认1
                    flexibilityRatio: level / 100 // 响应程度参数，将百分比转换为0-1范围
                };
                
                const logPrefix = action;
                console.log(`调用${logPrefix}接口参数:`, params);
                
                // 导入并使用api/devices.js中的agreeChargingPileControl函数
                import('@/api/devices').then(({ agreeChargingPileControl }) => {
                    agreeChargingPileControl(params).then(res => {
                        console.log(`${logPrefix}接口调用成功:`, res);
                        
                        // 根据不同操作类型显示相应提示
                        // 根据status字段判断是否成功
                        if (res.status === 200) {
                            if (isAgree === 1) {
                                uni.showToast({
                                    title: '已成功参与需求响应',
                                    icon: 'success',
                                    duration: 2000
                                });
                            }
                        } else if (res.status === 500 && res.msg === '不存在当前调控请求') {
                            // 特殊情况：不存在当前调控请求
                            console.log(`${logPrefix}不存在当前调控请求`);
                            if (isAgree === 1) {
                                uni.showToast({
                                    title: '该调控请求已不存在',
                                    icon: 'none',
                                    duration: 2000
                                });
                            }
                        } else {
                            // 其他失败情况
                            console.log(`${logPrefix}处理失败，状态码: ${res.status}, 消息: ${res.msg}`);
                            if (isAgree === 1) {
                                uni.showToast({
                                    title: '处理失败，请稍后重试',
                                    icon: 'none',
                                    duration: 2000
                                });
                            }
                        }
                    }).catch(error => {
                        console.error(`${logPrefix}接口调用失败:`, error);
                        
                        // 根据不同操作类型显示相应失败提示
                        if (isAgree === 1) {
                            uni.showToast({
                                title: '参与失败，请稍后重试',
                                icon: 'none',
                                duration: 2000
                            });
                        }
                    });
                });

                // 如果用户选择记住选择，可以添加相应的存储逻辑
                if (this.rememberChoice) {
                    // 存储到本地存储
                    uni.setStorageSync('demand_response_remember', isAgree === 1 ? 'accept' : 'refuse');
                }
            }
        },

        // 保留原方法以保持兼容性
        handleAccept() {
            this.handleDemandResponseChoice(1);
        },

        handleRefuse() {
            this.handleDemandResponseChoice(-1);
        },

        // 关闭弹窗方法
        handleClose() {
            this.isDemandResponseVisible = false;
            console.log('关闭需求响应弹窗');
        },
        toggleRemember() {
            this.rememberChoice = !this.rememberChoice;
        }
    },
    onLoad(options) {
        console.log('通知页面加载', options);
        // 页面加载时获取数据
        this.fetchUserControlSuggestions();
      },
      
      onShow() {
        // 页面显示时重新获取数据，确保数据最新
        this.fetchUserControlSuggestions();
      }
};
</script>

<style scoped>
.notifications-container {
    height: 100vh;
    background-color: #f5f5f5;
    display: flex;
    flex-direction: column;
}

.notification-list {
    padding: 10px;
    flex: 1;
    margin-top: 91px;
}

.notification-item {
    background-color: #fff;
    border-radius: 8px;
    padding: 15px;
    margin-bottom: 10px;
    position: relative;
    transition: background-color 0.3s;
}

.notification-item:active {
    background-color: #f0f0f0;
}

/* .notification-item.read {
    opacity: 0.7;
} */

.notification-date-time {
    font-size: 14px;
    color: #999;
    margin-bottom: 8px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.notification-date {
    /* 日期样式 */
}

.notification-time {
    /* 时间样式 */
    text-align: right;
}

.notification-main {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
}

.notification-title {
    font-size: 18px;
    font-weight: 500;
    color: #333;
}

.notification-status {
    display: flex;
    align-items: center;
    gap: 5px;
}

.notification-status .status-pending {
    color: #ff4d4f;
}

.notification-status .status-accepted {
    color: #52c41a;
}

.notification-status .status-rejected {
    color: #999999;
}

.notification-arrow {
    font-size: 14px;
    color: #999;
    cursor: pointer;
}

.unread-dot {
    position: absolute;
    top: 15px;
    right: 15px;
    width: 8px;
    height: 8px;
    background-color: #ff4d4f;
    border-radius: 50%;
}

.empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px 0;
}

.empty-icon {
    width: 100px;
    height: 100px;
    margin-bottom: 20px;
}

.empty-text {
    font-size: 14px;
    color: #999;
}

.custom-popup-mask {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

.demand-response-container {
    width: 88%;
    max-width: 400px;
    padding: 0;
    border-radius: 10px;
    background: linear-gradient(to bottom, #c4deff, #ffffff);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
    overflow: hidden;
    position: relative;
    z-index: 10000;
    animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
    from {
        transform: translateY(30px);
        opacity: 0;
    }

    to {
        transform: translateY(0);
        opacity: 1;
    }
}

.demand-response-header {
    text-align: center;
    padding-top: 20px;
    padding-bottom: 16px;
    position: relative;
    padding-right: 40px;
}

.close-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    font-size: 24px;
    color: #999;
    cursor: pointer;
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background-color: #f5f5f5;
}

.close-btn:active {
    background-color: #e0e0e0;
}

.demand-response-title {
    font-size: 20px;
    font-weight: 600;
    color: #4488fb;
    margin-bottom: 6px;
    display: block;
}

.demand-response-subtitle {
    font-size: 13px;
    color: #606266;
    display: block;
}

.popup-time {
    font-size: 12px;
    color: #999;
    margin-bottom: 16px;
    display: block;
    text-align: center;
}

.demand-response-content {
    padding: 20px 24px 20px;
}

.demand-response-text {
    font-size: 15px;
    color: #000000;
    line-height: 1.8;
    text-align: center;
}

.demand-response-actions {
    display: flex;
    gap: 12px;
    padding: 0 24px 20px;
}

.demand-btn {
    flex: 1;
    height: 46px;
    line-height: 46px;
    font-size: 16px;
    border-radius: 10px;
    padding: 0;
    border: none;
    transition: all 0.3s ease;
    text-align: center;
}

.demand-btn.accept {
    background: linear-gradient(to left, rgba(196, 222, 255, 0.996), rgb(68, 136, 251));
    color: #ffffff;
    font-weight: 500;
}

.demand-btn.accept:active {
    transform: scale(0.98);
    background: linear-gradient(135deg, #0c7ad9, #085db2);
}

.demand-btn.refuse {
    background-color: #f5f7fa;
    color: #4488fb;
    border: 1px solid #4488fb;
}

.demand-btn.refuse:active {
    transform: scale(0.98);
    background-color: #e6e8eb;
}

.demand-response-checkbox {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 24px 24px;
}

.checkbox-container {
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.checkbox-box {
    width: 20px;
    height: 20px;
    border: 2px solid #dcdfe6;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #ffffff;
    transition: all 0.3s ease;
}

.checkbox-box.checked {
    background-color: #1989fa;
    border-color: #1989fa;
}

.checkbox-icon {
    color: #ffffff;
    font-size: 14px;
    font-weight: bold;
}

.checkbox-label {
    color: #909399;
    margin-left: 6px;
    font-size: 12px;
}
</style>