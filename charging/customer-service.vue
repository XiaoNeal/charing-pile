<template>
    <view class="wechat-kf-container">
        <!-- 自定义导航栏 -->
        <custom-nav-bar title="智能客服" :showBack="true" :showHome="true" :bgColor="'#f5f8fe'" titleAlign="center"
            textColor="#000" :titleSize="18"
            :rightBtns="chatHistory.length > 0 ? [{ type: 'trash', size: 24, color: '#666' }] : []"
            @rightBtnClick="handleRightBtnClick"
            style="position: fixed; top: 0; left: 0; right: 0; z-index: 100;"></custom-nav-bar>

        <!-- 对话滚动区域（优化滚动体验） -->
        <scroll-view class="chat-scroll" scroll-y :style="[{ 'paddingBottom': (inputAreaHeight + 50) + 'px' }]"
            @scroll="handleScroll" :scroll-top="scrollTop" scroll-with-animation>
            <view class="chat-content">
                <!-- 消息列表（按时间分组） -->
                <view class="msg-group" v-for="(group, groupIdx) in formattedChatHistory" :key="groupIdx">
                    <!-- 时间分隔线（优化样式） -->
                    <view class="time-split">
                        <view class="time-line"></view>
                        <view class="time-text">{{ group.time }}</view>
                        <view class="time-line"></view>
                    </view>

                    <!-- 单条消息 -->
                    <view v-for="(msg, msgIdx) in group.messages" :key="msg.id" :class="[
                        'msg-item',
                        msg.type === 'user' ? 'msg-user' : 'msg-kf'
                    ]">
                        <!-- 客服消息（优化视觉层次） -->
                        <view v-if="msg.type === 'kf'" class="kf-msg-wrap">
                            <!-- 消息标签（优化配色和圆角） -->
                            <view class="kf-tag" v-if="msg.tag">{{ msg.tag }}</view>
                            <view class="kf-msg-content">
                                <image class="kf-avatar" src="/static/logo_n.png" mode="widthFix"></image>
                                <view class="kf-bubble">
                                    <view class="kf-text" v-html="formatMsgContent(msg.content)"></view>

                                    <!-- 推荐问题（优化交互） -->
                                    <view class="suggested-questions"
                                        v-if="msg.suggestedQuestions && msg.suggestedQuestions.length">
                                        <view class="suggested-title">您可能还想问：</view>
                                        <view class="suggested-list">
                                            <view class="suggested-item" v-for="(q, qIdx) in msg.suggestedQuestions"
                                                :key="qIdx" @click="sendQuickMsg(q)" hover-class="suggested-item-hover">
                                                {{ q }}
                                            </view>
                                        </view>
                                    </view>
                                </view>
                            </view>
                        </view>

                        <!-- 用户消息（优化气泡样式） -->
                        <view v-if="msg.type === 'user'" class="user-msg-wrap">
                            <view class="user-msg-content">
                                <view class="user-bubble">
                                    <view class="user-text">{{ msg.content }}</view>
                                    <image v-if="msg.imageUrl" class="user-image" :src="msg.imageUrl" mode="widthFix"
                                        @click="previewImage(msg.imageUrl)"></image>
                                </view>
                                <image class="user-avatar" :src="userInfo.avatar || '/static/logo.png'"
                                    mode="aspectFill"></image>
                            </view>
                        </view>
                    </view>
                </view>
            </view>
        </scroll-view>

        <!-- 底部快捷按钮栏（优化样式） -->
        <view class="quick-btn-bar" v-if="chatHistory.length > 0 || isSending">
            <scroll-view scroll-x class="quick-btn-scroll" show-scrollbar="false" scroll-with-animation>
                <view class="quick-btn-item" v-for="(btn, idx) in quickBtns" :key="idx" @click="sendQuickMsg(btn)"
                    hover-class="quick-btn-hover">
                    {{ btn }}
                </view>
            </scroll-view>
        </view>

        <!-- 底部输入区域（优化交互） -->
        <view class="input-area" ref="inputArea">
            <view class="input-wrap">
                <!-- 加号按钮（优化交互） -->
                <!-- <view class="input-plus" @click="showPlusMenu" hover-class="input-btn-hover">
                    <uni-icons type="plus" size="28" color="#666"></uni-icons>
                </view> -->
                <!-- 输入框（优化样式） -->
                <textarea class="input-text" v-model="inputValue" placeholder="请输入您要咨询的内容" @input="adjustInputHeight"
                    @focus="onInputFocus" @blur="onInputBlur" maxlength="200"
                    :style="[{ 'height': inputHeight + 'px' }]" placeholder-class="input-placeholder"
                    auto-height></textarea>
                <!-- 发送按钮（优化样式和交互） -->
                <button class="input-send" @click="sendMsg" :disabled="!inputValue.trim() || isSending || !sessionId"
                    hover-class="input-send-hover">
                    <text v-if="isSending" class="send-loading">
                        <text class="loading-dot"></text>
                        <text class="loading-dot"></text>
                        <text class="loading-dot"></text>
                    </text>
                    <text v-else>发送</text>
                </button>
            </view>
        </view>
    </view>
</template>

<script>
import { debounce } from '@/utils/common';
import { getChatbotWelcome, askChatbot } from '@/api/charging';
import { uploadImage } from '@/api/user';
import { getNowChargingRecordByUserId, getFirstChargingRecordByUserId } from '@/api/devices';
import customNavBar from '@/charging/components/custom-nav-bar.vue';
import { mapState } from 'vuex';

// 默认用户ID（实际项目从登录态获取）
const DEFAULT_USER_ID = '1';

export default {
    components: {
        customNavBar
    },
    data() {
        return {
            // 接口相关
            sessionId: '', // 从欢迎接口获取
            apiError: false,
            apiErrorMsg: '',
            isInitializing: false, // 防止重复初始化

            // 聊天数据
            chatHistory: [], // 原始消息列表
            formattedChatHistory: [], // 按时间分组后的消息
            inputValue: '',
            isSending: false,

            // 布局相关
            inputHeight: 36, // 输入框默认高度（rpx）
            inputAreaHeight: 0, // 输入区域总高度
            showBackTop: false,
            scrollTop: 0, // 滚动位置
            scrollTopTimestamp: 0, // 用于确保每次滚动都触发

            // 快捷按钮
            quickBtns: [
                '充电枪拔不出来', '充电速度慢', '无法启动充电',
                '计费异常', '停车费减免规则', '充电异常订单申诉',
                '小程序扫不了码', '如何预约充电'
            ]
        };
    },
    onLoad() {
        // 初始化：获取输入区域高度+加载历史记录+调用欢迎接口
        this.calcInputAreaHeight = debounce(this.calcInputAreaHeight, 100);
        this.calcInputAreaHeight();
        this.loadChatHistory(); // 加载历史对话记录
        this.initChatSession(); // 初始化对话会话
    },
    onShow() {
        this.calcInputAreaHeight();
        // 会话过期重新初始化
        if (!this.sessionId && !this.apiError) {
            this.initChatSession();
        }
    },
    watch: {
        // 监听聊天记录变化，自动按时间分组并保存到本地
        chatHistory(newVal) {
            this.formatChatByTime(newVal);
            this.saveChatHistory(newVal); // 保存聊天记录到本地
            // 滚动到底部
            this.scrollToBottom();
        }
    },
    // 生命周期钩子：组件挂载后执行
    mounted() {
        console.log('组件挂载，userInfo:', this.userInfo);
        // 初始化会话
        this.initChatSession();
    },
    computed: {
        ...mapState(['userInfo'])
    },
    methods: {
        /**
         * 加载本地存储的聊天历史记录
         */
        loadChatHistory() {
            try {
                const savedHistory = uni.getStorageSync('customerServiceChatHistory');
                if (savedHistory && savedHistory.length > 0) {
                    this.chatHistory = savedHistory;
                    console.log('加载历史对话记录成功:', savedHistory.length, '条消息');
                    // 延迟滚动到底部，确保 DOM 渲染完成
                    setTimeout(() => {
                        this.scrollToBottom();
                    }, 300);
                }
            } catch (error) {
                console.error('加载聊天历史记录失败:', error);
            }
        },

        /**
         * 保存聊天历史记录到本地存储
         */
        saveChatHistory(history) {
            try {
                uni.setStorageSync('customerServiceChatHistory', history);
                console.log('保存聊天历史记录成功');
            } catch (error) {
                console.error('保存聊天历史记录失败:', error);
            }
        },

        /**
         * 初始化对话会话
         */
        async initChatSession() {
            // 防止重复初始化
            if (this.isInitializing || this.sessionId) return;
            
            // 确保userInfo和userId存在
            if (!this.userInfo || !this.userInfo.userId) {
                console.log('userInfo或userId为空，等待获取后再初始化会话');
                return;
            }

            try {
                this.isInitializing = true;
                this.apiError = false;
                const res = await getChatbotWelcome(this.userInfo.userId);

                console.log('欢迎接口返回:', res);

                if (res.answer && res.sessionId) {
                    this.sessionId = res.sessionId;

                    // 只有在没有历史记录的情况下才添加欢迎消息
                    if (this.chatHistory.length === 0) {
                        this.chatHistory.push({
                            id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                            type: 'kf',
                            tag: '欢迎语',
                            content: res.answer,
                            suggestedQuestions: res.suggestedQuestions || [],
                            time: new Date().getTime()
                        });
                    }
                } else {
                    throw new Error('获取会话失败，请重试');
                }
            } catch (error) {
                this.apiError = true;
                this.apiErrorMsg = error.response?.data?.message || '网络异常，无法连接客服';
                console.error('欢迎接口调用失败：', error);
            } finally {
                this.isInitializing = false;
            }
        },

        /**
         * 发送消息
         */
        async sendMsg() {
            const question = (this.inputValue || '').trim();
            if (!question || this.isSending || !this.sessionId || !this.userInfo || !this.userInfo.userId) return;

            // 添加用户消息到本地
            this.chatHistory.push({
                id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                type: 'user',
                content: question,
                time: new Date().getTime()
            });
            this.inputValue = '';
            this.inputHeight = 36;
            this.isSending = true;

            try {
                // 调用对话接口
                const res = await askChatbot(this.sessionId, this.userInfo.userId, question);
                this.isSending = false;

                // 添加客服回复到本地
                if (res.answer) {
                    this.chatHistory.push({
                        id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                        type: 'kf',
                        tag: this.getKfTag(res.questionType),
                        content: res.answer || '暂无相关解答，可尝试其他问题',
                        suggestedQuestions: res.suggestedQuestions || [],
                        time: new Date().getTime()
                    });
                } else {
                    throw new Error('客服回复失败，请稍后再试');
                }
            } catch (error) {
                this.isSending = false;
                this.chatHistory.push({
                    id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                    type: 'kf',
                    tag: '错误提示',
                    content: `❌ ${error.response?.data?.message || '网络异常，请重试'}`,
                    time: new Date().getTime()
                });
                console.error('对话接口调用失败：', error);
            }
        },

        /**
         * 格式化消息内容
         */
        formatMsgContent(content) {
            if (!content) return '';
            // 处理换行、表情符号和列表序号
            return content
                .replace(/\n/g, '<br/>')
                .replace(/(\⚡|📱|🔋|💡)/g, '<span class="msg-emoji">$1</span>')
                .replace(/(\d+\.)/g, '<span class="list-num">$1</span>');
        },

        /**
         * 按时间分组消息
         */
        formatChatByTime(msgs) {
            if (!msgs.length) {
                this.formattedChatHistory = [];
                return;
            }

            const groups = {};
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            msgs.forEach(msg => {
                const msgDate = new Date(msg.time);
                const msgDay = new Date(msgDate);
                msgDay.setHours(0, 0, 0, 0);

                // 判断是否是今天
                const isToday = msgDay.getTime() === today.getTime();

                // 格式化时间
                let timeKey;
                if (isToday) {
                    // 今天只显示时间，按每10分钟分组
                    const minuteGroup = Math.floor(msgDate.getMinutes() / 10) * 10;
                    timeKey = `${msgDate.getHours().toString().padStart(2, '0')}:${minuteGroup.toString().padStart(2, '0')}`;
                } else {
                    // 非今天显示日期和时间
                    const month = (msgDate.getMonth() + 1).toString().padStart(2, '0');
                    const day = msgDate.getDate().toString().padStart(2, '0');
                    const minuteGroup = Math.floor(msgDate.getMinutes() / 10) * 10;
                    timeKey = `${month}-${day} ${msgDate.getHours().toString().padStart(2, '0')}:${minuteGroup.toString().padStart(2, '0')}`;
                }

                if (!groups[timeKey]) {
                    groups[timeKey] = {
                        time: timeKey,
                        messages: []
                    };
                }
                groups[timeKey].messages.push(msg);
            });

            // 对每个分组内的消息按时间排序（旧消息在前，新消息在后）
            Object.keys(groups).forEach(key => {
                groups[key].messages.sort((a, b) => a.time - b.time);
            });

            // 转换为数组并按时间排序（旧消息在前，新消息在后）
            this.formattedChatHistory = Object.values(groups).sort((a, b) => {
                // 使用iOS支持的日期格式：将-替换为/，或使用其他兼容格式
                const timeA = new Date('1970/01/01 ' + a.time);
                const timeB = new Date('1970/01/01 ' + b.time);
                return timeA - timeB;
            });
        },

        /**
         * 动态调整输入框高度
         */
        adjustInputHeight() {
            const query = uni.createSelectorQuery().in(this);
            query.select('.input-text').boundingClientRect(rect => {
                if (rect) {
                    const minHeight = 36;
                    const maxHeight = 120;
                    this.inputHeight = Math.min(Math.max(rect.scrollHeight, minHeight), maxHeight);
                }
            }).exec();
        },

        /**
         * 计算输入区域高度
         */
        calcInputAreaHeight() {
            const query = uni.createSelectorQuery().in(this);
            query.select('.input-area').boundingClientRect(rect => {
                if (rect) {
                    this.inputAreaHeight = rect.height;
                }
            }).exec();
        },

        /**
         * 快捷发送消息
         */
        sendQuickMsg(text) {
            this.inputValue = text || '';
            this.sendMsg();
        },

        /**
         * 根据问题类型获取客服消息标签
         */
        getKfTag(questionType) {
            const tagMap = {
                'welcome': '欢迎语',
                '使用方法': '操作指南',
                '故障处理': '故障解决',
                '计费相关': '费用说明',
                '其他问题': '服务通知'
            };
            return tagMap[questionType] || '服务通知';
        },

        /**
         * 滚动到底部（优化平滑滚动）
         */
        scrollToBottom() {
            this.$nextTick(() => {
                setTimeout(() => {
                    this.scrollTopTimestamp = Date.now();
                    this.scrollTop = 99999 + this.scrollTopTimestamp;
                }, 100);
            });
        },

        /**
         * 辅助方法
         */
        navBack() {
            uni.navigateBack({ delta: 1 });
        },
        handleScroll(e) {
            this.showBackTop = e.detail.scrollTop > 800;
        },
        onInputFocus() {
            setTimeout(() => this.scrollToBottom(), 300);
        },
        onInputBlur() {
            if (!this.inputValue.trim()) this.inputHeight = 36;
        },
        retryInit() {
            this.initChatSession();
        },
        // 处理右侧按钮点击事件
        handleRightBtnClick(index) {
            if (index === 0) {
                this.clearChat();
            }
        },
        clearChat() {
            uni.showModal({
                title: '提示',
                content: '确定清空所有对话记录吗？',
                confirmText: '清空',
                success: (res) => {
                    if (res.confirm) {
                        this.chatHistory = [];
                        this.sessionId = '';
                        this.initChatSession();
                    }
                }
            });
        },
        showPlusMenu() {
            uni.showActionSheet({
                itemList: ['当前充电记录', '历史充电记录'],
                success: async (res) => {
                    if (res.tapIndex === 0) {
                        try {
                            uni.showLoading({ title: '加载中...' });
                            // 确保userInfo和userId存在
                            if (!this.userInfo || !this.userInfo.userId) {
                                console.log('userInfo或userId为空，无法获取充电记录');
                                return;
                            }
                            const chargeRes = await getNowChargingRecordByUserId(this.userInfo.userId);
                            uni.hideLoading();

                            if (chargeRes && chargeRes.status === 200) {
                                console.log('完整API响应:', chargeRes);
                                console.log('chargeRes.data类型:', typeof chargeRes.data);
                                console.log('chargeRes.data:', chargeRes.data);

                                // 直接使用chargeRes.data作为实际记录
                                const actualRecord = chargeRes.data;

                                // 检查actualRecord是否有效
                                if (!actualRecord || (typeof actualRecord === 'object' && Object.keys(actualRecord).length === 0)) {
                                    console.log('实际记录为空或无效:', actualRecord);
                                    uni.showToast({ title: '暂无充电记录', icon: 'none' });
                                    return;
                                }

                                const recordText = `当前充电记录：\n充电桩：${actualRecord.pileName || '未知'}\n开始时间：${actualRecord.startTime || '未知'}\n充电时长：${actualRecord.durationMinute || 0}分${actualRecord.durationSecond || 0}秒\n充电电量：${actualRecord.chargedKwh || 0}kWh\n消费金额：${actualRecord.totalCost || 0}币`;

                                this.chatHistory.push({
                                    id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                                    type: 'user',
                                    content: recordText,
                                    time: new Date().getTime()
                                });

                                this.isSending = true;
                                const askRes = await askChatbot(this.sessionId, this.userInfo.userId, recordText);
                                this.isSending = false;

                                if (askRes.answer) {
                                    this.chatHistory.push({
                                        id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                                        type: 'kf',
                                        tag: this.getKfTag(askRes.questionType),
                                        content: askRes.answer || '暂无相关解答，可尝试其他问题',
                                        suggestedQuestions: askRes.suggestedQuestions || [],
                                        time: new Date().getTime()
                                    });
                                } else {
                                    throw new Error('客服回复失败，请稍后再试');
                                }
                            } else {
                                uni.showToast({ title: '暂无充电记录', icon: 'none' });
                            }
                        } catch (error) {
                            uni.hideLoading();
                            uni.showToast({ title: error.message || '加载失败', icon: 'none' });
                            console.error('获取当前充电记录失败：', error);
                        }
                    } else if (res.tapIndex === 1) {
                        try {
                            uni.showLoading({ title: '加载中...' });
                            // 确保userInfo和userId存在
                            if (!this.userInfo || !this.userInfo.userId) {
                                console.log('userInfo或userId为空，无法获取充电记录');
                                return;
                            }
                            const chargeRes = await getFirstChargingRecordByUserId(this.userInfo.userId);
                            uni.hideLoading();

                            if (chargeRes && chargeRes.status === 200) {
                                console.log('完整API响应:', chargeRes);
                                console.log('chargeRes.data类型:', typeof chargeRes.data);
                                console.log('chargeRes.data:', chargeRes.data);

                                // 直接使用chargeRes.data作为实际记录
                                const actualRecord = chargeRes.data;

                                // 检查actualRecord是否有效
                                if (!actualRecord || (typeof actualRecord === 'object' && Object.keys(actualRecord).length === 0)) {
                                    console.log('实际记录为空或无效:', actualRecord);
                                    uni.showToast({ title: '暂无历史记录', icon: 'none' });
                                    return;
                                }

                                const recordText = `历史充电记录：\n充电桩：${actualRecord.pileName || '未知'}\n开始时间：${actualRecord.startTime || '未知'}\n结束时间：${actualRecord.endTime || '未知'}\n充电时长：${actualRecord.durationMinute || 0}分${actualRecord.durationSecond || 0}秒\n充电电量：${actualRecord.chargedKwh || 0}kWh\n消费金额：${actualRecord.totalCost || 0}币`;

                                this.chatHistory.push({
                                    id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                                    type: 'user',
                                    content: recordText,
                                    time: new Date().getTime()
                                });

                                this.isSending = true;
                                const askRes = await askChatbot(this.sessionId, this.userInfo.userId, recordText);
                                this.isSending = false;

                                if (askRes.answer) {
                                    this.chatHistory.push({
                                        id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                                        type: 'kf',
                                        tag: this.getKfTag(askRes.questionType),
                                        content: askRes.answer || '暂无相关解答，可尝试其他问题',
                                        suggestedQuestions: askRes.suggestedQuestions || [],
                                        time: new Date().getTime()
                                    });
                                } else {
                                    throw new Error('客服回复失败，请稍后再试');
                                }
                            } else {
                                uni.showToast({ title: '暂无历史记录', icon: 'none' });
                            }
                        } catch (error) {
                            uni.hideLoading();
                            uni.showToast({ title: error.message || '加载失败', icon: 'none' });
                            console.error('获取历史充电记录失败：', error);
                        }
                    }
                }
            });
        },

        previewImage(url) {
            uni.previewImage({
                urls: [url],
                current: url
            });
        },


    }
};
</script>

<style scoped>
/* 全局样式 */
.wechat-kf-container {
    width: 100%;
    min-height: 100vh;
    background-color: #F7F7F9;
    padding-top: 44px;
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* 导航栏 */
.wechat-nav-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 44px;
    padding: 0 16rpx;
    background-color: #FFFFFF;
    border-bottom: 1px solid #E8E8EB;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 99;
    box-shadow: 0 1rpx 3rpx rgba(0, 0, 0, 0.05);
}

.nav-back {
    width: 44rpx;
    height: 44rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: background-color 0.2s;
}

.nav-back:active {
    background-color: #F0F0F0;
}

.nav-title {
    font-size: 32rpx;
    font-weight: 500;
    color: #1D1D1F;
}

.nav-right {
    width: 44rpx;
    height: 44rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: background-color 0.2s;
}

.nav-right:active {
    background-color: #F0F0F0;
}

/* 聊天滚动区域 */
.chat-scroll {
    width: 100%;
    height: calc(100vh - 44px);
    box-sizing: border-box;
}

.chat-content {
    padding: 20rpx 16rpx;
    padding-top: 90rpx;
}

/* 时间分隔线（优化样式） */
.time-split {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 24rpx 0 12rpx;
}

.time-line {
    flex: 1;
    height: 1px;
    background-color: #E8E8EB;
    max-width: 200rpx;
}

.time-text {
    font-size: 24rpx;
    color: #86868B;
    padding: 0 16rpx;
    background-color: #F7F7F9;
}

/* 消息项通用样式 */
.msg-item {
    margin-bottom: 24rpx;
}

/* 客服消息样式 */
.msg-kf {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
}

.kf-msg-wrap {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
}

/* 客服消息标签 */
.kf-tag {
    font-size: 22rpx;
    color: #FFFFFF;
    background-color: #8A87FB;
    padding: 4rpx 12rpx;
    border-radius: 12rpx;
    margin-bottom: 8rpx;
    margin-left: 76rpx;
    box-shadow: 0 2rpx 8rpx rgba(138, 135, 251, 0.2);
}

.kf-msg-content {
    display: flex;
    align-items: flex-start;
}

.kf-avatar {
    width: 56rpx;
    height: 56rpx;
    border-radius: 12rpx;
    margin-right: 12rpx;
    flex-shrink: 0;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
}

.kf-bubble {
    background-color: #FFFFFF;
    border: 1px solid #E8E8EB;
    border-radius: 16rpx 16rpx 16rpx 4rpx;
    padding: 18rpx 22rpx;
    max-width: 75%;
    box-sizing: border-box;
    position: relative;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

/* 客服气泡小三角 */
.kf-bubble::before {
    content: '';
    position: absolute;
    left: -12rpx;
    top: 20rpx;
    width: 0;
    height: 0;
    border-top: 10rpx solid transparent;
    border-bottom: 10rpx solid transparent;
    border-right: 12rpx solid #FFFFFF;
    z-index: 1;
}

.kf-bubble::after {
    content: '';
    position: absolute;
    left: -14rpx;
    top: 20rpx;
    width: 0;
    height: 0;
    border-top: 10rpx solid transparent;
    border-bottom: 10rpx solid transparent;
    border-right: 12rpx solid #E8E8EB;
    z-index: 0;
}

.kf-text {
    font-size: 28rpx;
    color: #1D1D1F;
    line-height: 42rpx;
}

.msg-emoji {
    font-size: 32rpx;
    margin: 0 4rpx;
    vertical-align: middle;
}

.list-num {
    font-weight: 600;
    margin-right: 8rpx;
    color: #8A87FB;
}

/* 推荐问题样式 */
.suggested-questions {
    margin-top: 20rpx;
    padding-top: 20rpx;
    border-top: 1px solid #F0F0F0;
}

.suggested-title {
    font-size: 24rpx;
    color: #86868B;
    margin-bottom: 12rpx;
    display: block;
}

.suggested-list {
    display: flex;
    flex-wrap: wrap;
    gap: 12rpx;
}

.suggested-item {
    font-size: 26rpx;
    color: #007AFF;
    background-color: #F0F7FF;
    padding: 10rpx 18rpx;
    border-radius: 20rpx;
    cursor: pointer;
    transition: all 0.2s ease;
}

.suggested-item-hover {
    background-color: #E0EDFF;
    transform: scale(0.98);
}

/* 用户消息样式 */
.msg-user {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
}

.user-msg-wrap {
    animation: fadeInRight 0.3s ease-out;
}

.user-msg-content {
    display: flex;
    align-items: flex-end;
    /* flex-direction: row-reverse; */
    gap: 16rpx;
    padding-right: 20rpx;
    padding-left: 60rpx;
}

.user-avatar {
    width: 60rpx;
    height: 60rpx;
    border-radius: 50%;
    flex-shrink: 0;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.12);
    border: 2rpx solid #f5f5f5;
    transition: transform 0.2s ease;
}

.user-avatar:hover {
    transform: scale(1.05);
}

.user-bubble {
    background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
    border-radius: 20rpx 8rpx 20rpx 20rpx;
    padding: 20rpx 24rpx;
    max-width: 85%;
    box-sizing: border-box;
    position: relative;
    box-shadow: 0 4rpx 16rpx rgba(76, 175, 80, 0.2);
    transition: all 0.3s ease;
}

.user-bubble:hover {
    box-shadow: 0 6rpx 20rpx rgba(76, 175, 80, 0.3);
    transform: translateY(-1rpx);
}

/* 用户气泡小三角 */
.user-bubble::before {
    content: '';
    position: absolute;
    right: -12rpx;
    bottom: 20rpx;
    width: 0;
    height: 0;
    border-top: 12rpx solid transparent;
    border-bottom: 12rpx solid transparent;
    border-left: 12rpx solid #4CAF50;
    z-index: 1;
}

.user-bubble::after {
    content: '';
    position: absolute;
    right: -14rpx;
    bottom: 20rpx;
    width: 0;
    height: 0;
    border-top: 12rpx solid transparent;
    border-bottom: 12rpx solid transparent;
    border-left: 12rpx solid #45a049;
    z-index: 0;
}

.user-text {
    font-size: 28rpx;
    color: #FFFFFF;
    line-height: 44rpx;
    font-weight: 400;
    word-break: break-word;
    white-space: pre-wrap;
}

.user-image {
    max-width: 400rpx;
    border-radius: 12rpx;
    margin-top: 12rpx;
    display: block;
}

/* 添加消息出现动画 */
@keyframes fadeInRight {
    from {
        opacity: 0;
        transform: translateX(20rpx);
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}

/* 加载中样式 */
.loading-bubble {
    display: flex;
    align-items: center;
    padding: 18rpx 22rpx;
    min-width: 120rpx;
    justify-content: center;
}

.loading-dots {
    display: flex;
    gap: 8rpx;
}

.loading-dots .dot {
    width: 12rpx;
    height: 12rpx;
    border-radius: 50%;
    background-color: #86868B;
    animation: loading 1.4s infinite ease-in-out;
}

.loading-dots .dot:nth-child(2) {
    animation-delay: 0.2s;
}

.loading-dots .dot:nth-child(3) {
    animation-delay: 0.4s;
}

@keyframes loading {

    0%,
    60%,
    100% {
        transform: scale(0.8);
        opacity: 0.5;
    }

    30% {
        transform: scale(1);
        opacity: 1;
    }
}

/* 空状态样式 */
.empty-state {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 80rpx 0;
    margin-top: 40rpx;
}

.empty-card {
    background-color: #FFFFFF;
    border-radius: 20rpx;
    padding: 60rpx 40rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
    width: 80%;
}

.empty-icon {
    width: 120rpx;
    height: 120rpx;
    margin-bottom: 24rpx;
}

.empty-text {
    font-size: 32rpx;
    color: #1D1D1F;
    margin-bottom: 12rpx;
    font-weight: 500;
}

.empty-desc {
    font-size: 26rpx;
    color: #86868B;
    text-align: center;
}

/* 错误状态样式 */
.error-state {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 60rpx 20rpx;
    margin-top: 40rpx;
}

.error-card {
    background-color: #FFFFFF;
    border-radius: 20rpx;
    padding: 40rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
    width: 80%;
    text-align: center;
}

.error-text {
    font-size: 28rpx;
    margin: 20rpx 0 32rpx;
    max-width: 80%;
    color: #F56C6C;
}

.retry-btn {
    width: 200rpx;
    height: 64rpx;
    background-color: #007AFF;
    color: #FFFFFF;
    border-radius: 32rpx;
    font-size: 28rpx;
    border: none;
}

.retry-btn-hover {
    background-color: #0066CC;
}

/* 底部快捷按钮栏 */
.quick-btn-bar {
    position: fixed;
    bottom: calc(100rpx + env(safe-area-inset-bottom));
    left: 0;
    right: 0;
    padding: 0 20rpx;
    background-color: transparent;
    z-index: 98;
    animation: fadeInUp 0.3s ease-out;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20rpx);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.quick-btn-scroll {
    white-space: nowrap;
    /* padding: 12rpx 0; */
}

.quick-btn-item {
    display: inline-block;
    font-size: 26rpx;
    color: #007AFF;
    border: 1px solid rgba(0, 122, 255, 0.2);
    border-radius: 32rpx;
    padding: 14rpx 32rpx;
    margin-right: 16rpx;
    cursor: pointer;
    background-color: #FFFFFF;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 4rpx 16rpx rgba(0, 122, 255, 0.1);
}

.quick-btn-item:active {
    transform: scale(0.96);
    box-shadow: 0 2rpx 8rpx rgba(0, 122, 255, 0.15);
}

/* 底部输入区域 */
.input-area {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background-color: #FFFFFF;
    border-top: 1px solid rgba(0, 0, 0, 0.05);
    padding: 16rpx 20rpx;
    padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
    box-sizing: border-box;
    z-index: 99;
    box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.04);
}

.input-wrap {
    display: flex;
    align-items: flex-end;
    gap: 16rpx;
}

/* 加号按钮 */
.input-plus {
    width: 52rpx;
    height: 52rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    background-color: #FFFFFF;
    box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
    flex-shrink: 0;
}

.input-plus:active {
    background-color: #F7F7F9;
    transform: scale(0.95);
    box-shadow: 0 1rpx 6rpx rgba(0, 0, 0, 0.1);
}

/* 输入框 */
.input-text {
    flex: 1;
    min-height: 52rpx;
    max-height: 140rpx;
    background-color: #F7F7F9;
    border-radius: 26rpx;
    padding: 14rpx 20rpx;
    font-size: 28rpx;
    line-height: 38rpx;
    resize: none;
    border: 1px solid transparent;
    outline: none;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.input-text:focus {
    background-color: #FFFFFF;
    border-color: rgba(0, 122, 255, 0.3);
    box-shadow: 0 0 0 2rpx rgba(0, 122, 255, 0.1);
}

.input-placeholder {
    color: #86868B;
    font-size: 28rpx;
}

/* 发送按钮 */
.input-send {
    /* width: 90rpx; */
    height: 52rpx;
    background-color: #007AFF;
    color: #FFFFFF;
    border: none;
    border-radius: 26rpx;
    font-size: 26rpx;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 4rpx 16rpx rgba(0, 122, 255, 0.25);
    flex-shrink: 0;
    /* min-width: auto; */
}

.input-send[disabled] {
    background-color: #E8E8EB;
    color: #86868B;
    box-shadow: none;
}

.input-send:active:not([disabled]) {
    background-color: #0066CC;
    box-shadow: 0 2rpx 8rpx rgba(0, 122, 255, 0.3);
    transform: scale(0.96);
}

/* 发送按钮加载状态 */
.send-loading {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6rpx;
}

.loading-dot {
    width: 6rpx;
    height: 6rpx;
    border-radius: 50%;
    background-color: #FFFFFF;
    animation: loadingPulse 1.4s infinite ease-in-out;
    display: inline-block;
}

.loading-dot:nth-child(2) {
    animation-delay: 0.2s;
}

.loading-dot:nth-child(3) {
    animation-delay: 0.4s;
}

@keyframes loadingPulse {

    0%,
    60%,
    100% {
        transform: scale(0.8);
        opacity: 0.5;
    }

    30% {
        transform: scale(1);
        opacity: 1;
    }
}

/* 发送按钮加载状态 */
.send-loading {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4rpx;
}

.loading-dot {
    width: 6rpx;
    height: 6rpx;
    border-radius: 50%;
    background-color: #FFFFFF;
    animation: loading-pulse 1.4s infinite ease-in-out;
}

.loading-dot:nth-child(2) {
    animation-delay: 0.2s;
}

.loading-dot:nth-child(3) {
    animation-delay: 0.4s;
}

@keyframes loading-pulse {

    0%,
    60%,
    100% {
        transform: scale(0.8);
        opacity: 0.5;
    }

    30% {
        transform: scale(1);
        opacity: 1;
    }
}

/* 样式穿透 */
::v-deep .uni-icons {
    vertical-align: middle;
}
</style>