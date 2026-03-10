<template>
  <view class="agreement-container">
    <!-- 使用自定义导航栏组件 -->
    <custom-nav-bar :title="'平台资质'" :showBack="true" :bgColor="'#fff'" :textColor="'#333'"/>
    <!-- 占位元素，避免内容被固定的导航栏遮挡 -->
    <view style="height: 100rpx;"></view>
    
    <!-- 协议内容区域（可滚动） -->
    <scroll-view class="content" scroll-y>
      <view class="agreement-content">
        <text class="heading">一、企业资质</text>
        <text class="paragraph">1.1 国创能源互联网创新中心（广东）有限公司</text>
        <text class="paragraph">1.2 统一社会信用代码：91440300XXXXXXXXXX</text>
        <text class="paragraph">1.3 法定代表人：XXX</text>
        <text class="paragraph">1.4 经营范围：新能源技术研发、智能充电设备销售与服务等</text>

        <text class="heading">二、业务资质</text>
        <text class="paragraph">2.1 增值电信业务经营许可证：粤B2-XXXXXXX</text>
        <text class="paragraph">2.2 新能源汽车充电设施运营资质：XXXXX</text>
        <text class="paragraph">2.3 网络安全等级保护备案证明：XXXXX</text>

        <text class="heading">三、荣誉认证</text>
        <text class="paragraph">3.1 国家高新技术企业</text>
        <text class="paragraph">3.2 广东省专精特新企业</text>
        <text class="paragraph">3.3 ISO9001质量管理体系认证</text>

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