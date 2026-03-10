<template>
  <view class="agreement-container">
    <!-- 使用自定义导航栏组件 -->
    <custom-nav-bar :title="'规则中心'" :showBack="true" :bgColor="'#fff'" :textColor="'#333'"/>
    <!-- 占位元素，避免内容被固定的导航栏遮挡 -->
    <view style="height: 100rpx;"></view>
    
    <!-- 协议内容区域（可滚动） -->
    <scroll-view class="content" scroll-y>
      <view class="agreement-content">
        <text class="heading">一、用户行为规范</text>
        <text class="paragraph">1.1 用户应遵守国家法律法规及平台规则，不得利用平台从事违法活动</text>
        <text class="paragraph">1.2 不得发布虚假信息、恶意攻击他人或破坏平台秩序</text>
        <text class="paragraph">1.3 不得恶意占用充电资源，影响其他用户正常使用</text>

        <text class="heading">二、充电服务规则</text>
        <text class="paragraph">2.1 充电前请确认车辆接口与充电设备兼容</text>
        <text class="paragraph">2.2 充电过程中请勿离开车辆过久，确保充电安全</text>
        <text class="paragraph">2.3 充电完成后请及时拔枪，超时占用将收取额外费用</text>

        <text class="heading">三、费用规则</text>
        <text class="paragraph">3.1 充电费用由电费和服务费组成，不同区域可能有所差异</text>
        <text class="paragraph">3.2 支持微信支付、支付宝及平台余额支付</text>
        <text class="paragraph">3.3 因设备故障导致的充电中断，平台将自动退还未使用的费用</text>

        <text class="heading">四、投诉与处理</text>
        <text class="paragraph">4.1 用户可通过客服热线或APP内投诉渠道反馈问题</text>
        <text class="paragraph">4.2 平台将在24小时内响应投诉，并在7个工作日内给出处理结果</text>

        <text class="update-info">最后更新日期：2024年5月1日</text>
      </view>
    </scroll-view>
  </view>
</template>

<script>
// 导入自定义导航栏组件
import customNavBar from '@/charging/components/custom-nav-bar.vue';

export default {
  components: {
    customNavBar
  }
};
</script>

<style scoped>
.agreement-container {
  min-height: 100vh;
  background-color: #fff;
}

.content {
  height: calc(100vh - 100rpx);
}

.agreement-content {
  padding: 30rpx;
}

.heading {
  display: block;
  margin: 50rpx 0 20rpx;
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.paragraph {
  display: block;
  margin-bottom: 20rpx;
  font-size: 26rpx;
  color: #666;
  line-height: 1.8;
}

.update-info {
  display: block;
  margin-top: 60rpx;
  text-align: center;
  font-size: 24rpx;
  color: #999;
}
</style>