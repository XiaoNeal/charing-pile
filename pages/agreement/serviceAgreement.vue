<template>
  <view class="agreement-container">
    <!-- 使用自定义导航栏组件 -->
    <custom-nav-bar :title="'服务协议与隐私条款'" :showBack="true" :bgColor="'#fff'" :textColor="'#333'"/>
    <!-- 占位元素，避免内容被固定的导航栏遮挡 -->
    <view style="height: 100rpx;"></view>
    
    <!-- 协议内容区域（可滚动） -->
    <scroll-view class="content" scroll-y>
      <view class="agreement-content">
        <text class="heading">一、服务内容与范围</text>
        <text class="paragraph">1.1 本平台为用户提供充电桩查询、预约、充电、支付及设备状态监控等服务，涵盖平台自营及合作第三方充电桩（以下统称"充电设备"）。</text>
        <text class="paragraph">1.2 用户需确保使用的车辆及充电接口符合国家相关标准（如GB/T 18487.1-2015），因车辆或接口不兼容导致的设备损坏，平台不承担责任。</text>
        <text class="paragraph">1.3 平台有权根据技术升级、政策调整等情况优化服务内容（如新增扫码充电、远程启停功能），重大变更将通过APP推送或短信通知用户。</text>

        <text class="heading">二、用户权利与义务</text>
        <text class="paragraph">2.1 用户权利：</text>
        <text class="paragraph indent">（1）免费查询充电设备位置、实时状态（空闲/占用）及收费标准；</text>
        <text class="paragraph indent">（2）对充电服务质量进行评价、投诉及要求平台协调处理；</text>
        <text class="paragraph indent">（3）查阅本人的充电记录、支付凭证及账户信息；</text>
        <text class="paragraph indent">（4）注销账户并要求平台删除个人信息（法律法规另有规定的除外）。</text>

        <text class="paragraph">2.2 用户义务：</text>
        <text class="paragraph indent">（1）注册时提供真实、有效的手机号及车辆信息（如车型、车牌号），信息变更需及时更新；</text>
        <text class="paragraph indent">（2）规范使用充电设备，不得擅自拆卸、改装设备或破坏充电设施，因操作不当导致设备损坏需承担维修费用；</text>
        <text class="paragraph indent">（3）遵守充电场所的管理规定（如停车位使用时间限制），超时占用需支付额外费用。</text>

        <text class="heading">三、平台权利与义务</text>
        <text class="paragraph">3.1 平台权利：</text>
        <text class="paragraph indent">（1）对用户提交的信息进行核验，对虚假信息或违规账号有权暂停服务；</text>
        <text class="paragraph indent">（2）因设备维护、电网检修等原因需暂停服务的，可提前24小时在APP公示（紧急情况除外）。</text>

        <text class="paragraph">3.2 平台义务：</text>
        <text class="paragraph indent">（1）保障充电设备的正常运行，定期进行安全检测及维护；</text>
        <text class="paragraph indent">（2）确保充电数据（如充电时长、电量、费用）的准确性，提供清晰的消费明细；</text>
        <text class="paragraph indent">（3）设立客服热线（400-XXX-XXXX），7×12小时受理用户咨询及投诉。</text>

        <text class="heading">四、费用与支付</text>
        <text class="paragraph">4.1 充电费用由电费+服务费组成，不同设备的收费标准在APP内实时显示，用户确认充电后即视为同意按该标准计费；</text>
        <text class="paragraph">4.2 支持微信支付、支付宝及平台余额支付，支付成功后生成电子凭证，可在"我的订单"中查询；</text>
        <text class="paragraph">4.3 因设备故障导致充电中断的，平台将自动退还未完成充电的费用。</text>

        <text class="heading">五、隐私保护条款</text>
        <text class="paragraph">5.1 平台收集的个人信息范围及用途详见《个人信息保护指引》；</text>
        <text class="paragraph">5.2 未经用户同意，平台不会向第三方共享、转让个人信息，法律法规另有规定的除外；</text>
        <text class="paragraph">5.3 用户可在APP"设置-隐私管理"中修改信息授权范围。</text>

        <text class="heading">六、违约责任与免责</text>
        <text class="paragraph">6.1 用户违反本协议导致平台或第三方损失的，需承担赔偿责任（如损坏设备的维修费用）；</text>
        <text class="paragraph">6.2 因不可抗力（如自然灾害、电网故障）导致的服务异常，平台不承担责任。</text>

        <text class="heading">七、协议生效与终止</text>
        <text class="paragraph">7.1 本协议自用户点击"同意"并完成注册后生效；</text>
        <text class="paragraph">7.2 用户可随时注销账户终止协议，账户注销后，平台将删除用户个人信息（法律法规要求留存的除外）。</text>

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

.indent {
  padding-left: 40rpx;
}

.update-info {
  display: block;
  margin-top: 60rpx;
  text-align: center;
  font-size: 24rpx;
  color: #999;
}
</style>