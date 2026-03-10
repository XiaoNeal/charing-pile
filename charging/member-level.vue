<template>
    <view class="container">
        <!-- 导航栏 -->
        <custom-nav-bar title="会员等级" :showBack="true" :showHome="true" :bgColor="'unset'" titleAlign="center" textColor="#333"
            :titleSize="18"></custom-nav-bar>

        <view class="content">
            <!-- 用户头像和等级 -->
            <view class="user-level-section">
                <view class="avatar-container">
                    <image class="avatar" :src="avatarUrl" mode="aspectFill"></image>
                </view>
                <view class="level-badge">
                    <image :src="memberLevelImagePath" mode="aspectFit" style="width: 120px; height: 40px;"></image>
                </view>
                <!-- <view class="level-percentage">
                    已超过{{ percentage }}%的用户
                </view> -->
            </view>

            <!-- 统计数据 -->
            <view class="statistics-section">
                <view class="stat-item">
                    <text class="stat-value">{{ statistics.totalCharged }}</text>
                    <text class="stat-label">总充电量（度）</text>
                </view>
                <view class="stat-item">
                    <text class="stat-value">{{ statistics.chargeCount }}</text>
                    <text class="stat-label">充电次数</text>
                </view>
                <view class="stat-item">
                    <text class="stat-value">{{ formattedTotalCost }}</text>
                    <text class="stat-label">总消费（币）</text>
                </view>
            </view>

            <!-- 等级区间说明 -->
            <view class="level-rules-section">
                <view class="rules-header">
                    <text class="interval-text">区间</text>
                    <text class="level-title">标识</text>
                </view>
                <view class="rules-list">
                    <view v-for="(rule, index) in levelRules" :key="index" 
                          class="rule-item" :class="{ active: currentLevelIndex === index }">
                        <text class="interval-text">{{ rule.interval }}</text>
                        <view class="level-badge small" >
                            <image :src="rule.imagePath" mode="aspectFit" style="width: 100px; height: 30px;"></image>
                        </view>
                    </view>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
import customNavBar from '@/charging/components/custom-nav-bar.vue';
import { mapState } from 'vuex';

export default {
    components: {
        customNavBar
    },
    data() {
        return {
            percentage: 96.8,
            statistics: {
                totalCharged: 260.5,
                chargeCount: 260,
                totalCost: 159.21
            },
            levelRules: [
                { interval: '充电量 < 20', levelName: '绿色先锋', imagePath: '/static/LV1.svg' },
                { interval: '20 ≤ 充电量 < 1000', levelName: '乐充达人', imagePath: '/static/LV2.svg' },
                { interval: '1000 ≤ 充电量 < 5000', levelName: '绿电智尊', imagePath: '/static/LV3.svg' },
                { interval: '5000 ≤ 充电量', levelName: '绿能宗师', imagePath: '/static/LV4.svg' }
            ]
        };
    },
    computed: {
        ...mapState(['userInfo']),
        // 计算会员等级
        memberLevel() {
            const totalCharged = this.statistics.totalCharged || 0;
            if (totalCharged < 20) {
                return '绿色先锋';
            } else if (totalCharged < 1000) {
                return '乐充达人';
            } else if (totalCharged < 5000) {
                return '绿电智尊';
            } else {
                return '绿能宗师';
            }
        },
        // 获取当前会员等级对应的图片路径
        memberLevelImagePath() {
            const totalCharged = this.statistics.totalCharged || 0;
            if (totalCharged < 20) {
                return '/static/LV1.svg';
            } else if (totalCharged < 1000) {
                return '/static/LV2.svg';
            } else if (totalCharged < 5000) {
                return '/static/LV3.svg';
            } else {
                return '/static/LV4.svg';
            }
        },
        // 获取当前等级的索引，用于高亮显示
        currentLevelIndex() {
            const totalCharged = this.statistics.totalCharged || 0;
            if (totalCharged < 20) {
                return 0;
            } else if (totalCharged < 1000) {
                return 1;
            } else if (totalCharged < 5000) {
                return 2;
            } else {
                return 3;
            }
        },
        // 格式化总消费金额
        formattedTotalCost() {
            return (this.statistics.totalCost || 0).toFixed(2);
        },
        // 用户头像URL，优先使用用户信息中的头像，否则使用默认头像
        avatarUrl() {
            return this.userInfo && this.userInfo.avatar ? this.userInfo.avatar : '/static/logo.png';
        }
    },
    onLoad(options) {
        // 如果从my.vue传递了数据，可以在这里接收
        if (options.statistics) {
            try {
                this.statistics = JSON.parse(options.statistics);
            } catch (e) {
                console.error('解析统计数据失败:', e);
            }
        }
    }
};
</script>

<style scoped>
.container {
    display: flex;
    flex-direction: column;
    height: 100vh;
    background: linear-gradient(to bottom, #c4deff, #ffffff);
}

.content {
    padding: 0;
    margin-top: 91px;
    display: flex;
    flex-direction: column;
    align-items: center;
}

/* 用户等级部分 */
.user-level-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 30px;
}

.avatar-container {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    background-color: #4488fb;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 15px;
}

.avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
}

.level-badge {
    margin-bottom: 10px;
}

.level-percentage {
    font-size: 14px;
    color: #4488fb;
}

/* 统计数据部分 */
.statistics-section {
    display: flex;
    justify-content: space-around;
    width: 90%;
    background: linear-gradient(120deg, #4488fb, #60a5fa);
    border-radius: 10px;
    padding: 20px 15px;
    margin-bottom: 20px;
}

.stat-item {
    text-align: center;
    flex: 1;
}

.stat-value {
    display: block;
    font-size: 24px;
    font-weight: bold;
    color: #fff;
    margin-bottom: 5px;
}

.stat-label {
    display: block;
    font-size: 12px;
    color: #fff;
    opacity: 0.9;
}

/* 等级规则部分 */
.level-rules-section {
    width: 90%;
    background-color: #fff;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.rules-header {
    display: flex;
    justify-content: space-between;
    padding: 15px;
    background-color: #4488fb;
    color: #fff;
    font-weight: bold;
}

.interval-title,
.level-title {
    flex: 1;
    text-align: center;
}



.rule-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px;
    border-bottom: 1px solid #f0f0f0;
}

.rule-item:last-child {
    border-bottom: none;
}

.rule-item.active {
    background-color: rgba(68, 136, 251, 0.05);
}

.interval-text {
    flex: 1;
    text-align: center;
    min-width: fit-content;
}

.level-badge.small {
    flex: 1;
    display: flex;
    justify-content: flex-end;
    margin-bottom:unset;
    margin-right: 20px;

}

/* 会员等级徽章样式 - 与my.vue保持一致 */
.green-pioneer-badge {
    font-size: 12px;
    background: linear-gradient(120deg, #e6f7ef, #22c55e);
    color: #fff;
    padding: 2px 10px;
    border-radius: 12px;
    display: inline-block;
    border: none;
    font-weight: 500;
}

.happy-charger-badge {
    font-size: 12px;
    background: linear-gradient(120deg, #e6f0ff, #60a5fa);
    color: #fff;
    padding: 2px 10px;
    border-radius: 12px;
    display: inline-block;
    border: none;
    font-weight: 500;
}

.green-master-badge {
    font-size: 12px;
    background: linear-gradient(120deg, #fff9e6, #f59e0b);
    color: #fff;
    padding: 2px 10px;
    border-radius: 12px;
    display: inline-block;
    border: none;
    font-weight: 500;
}

.green-energy-master-badge {
    font-size: 12px;
    background: linear-gradient(120deg, #e6f0ff, #3b82f6);
    color: #fff;
    padding: 2px 10px;
    border-radius: 12px;
    display: inline-block;
    border: none;
    font-weight: 500;
}
</style>