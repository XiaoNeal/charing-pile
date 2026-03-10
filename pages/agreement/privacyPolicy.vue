<template>
  <view class="agreement-container">
    <custom-nav-bar :title="'个人信息保护指引'" :showBack="true" :bgColor="'#fff'" :textColor="'#333'"/>
    
    <scroll-view class="content" scroll-y>
      <view class="agreement-content">
        <text class="heading">一、收集的个人信息及用途</text>
        <view class="table">
          <view class="table-row header">
            <view class="table-cell">信息类型</view>
            <view class="table-cell">收集方式</view>
            <view class="table-cell">用途说明</view>
            <view class="table-cell">必要性</view>
          </view>
          <view class="table-row">
            <view class="table-cell">手机号及验证码</view>
            <view class="table-cell">用户主动输入</view>
            <view class="table-cell">账户注册、登录验证、服务通知</view>
            <view class="table-cell">必要</view>
          </view>
          <view class="table-row">
            <view class="table-cell">车辆信息（车牌号、车型）</view>
            <view class="table-cell">用户主动填写</view>
            <view class="table-cell">匹配充电接口、关联充电记录</view>
            <view class="table-cell">必要</view>
          </view>
          <view class="table-row">
            <view class="table-cell">位置信息</view>
            <view class="table-cell">用户授权GPS</view>
            <view class="table-cell">推荐附近充电桩、导航</view>
            <view class="table-cell">非必要</view>
          </view>
          <view class="table-row">
            <view class="table-cell">支付信息（脱敏）</view>
            <view class="table-cell">第三方支付同步</view>
            <view class="table-cell">完成费用支付、生成凭证</view>
            <view class="table-cell">必要</view>
          </view>
          <view class="table-row">
            <view class="table-cell">充电记录</view>
            <view class="table-cell">自动记录</view>
            <view class="table-cell">生成消费明细、查询历史</view>
            <view class="table-cell">必要</view>
          </view>
        </view>

        <text class="heading">二、信息存储与保护</text>
        <text class="paragraph">2.1 存储期限：个人信息存储至用户注销账户后30天（法律法规要求更长留存期的除外，如支付记录需留存5年）；</text>
        <text class="paragraph">2.2 安全措施：采用SSL加密传输、数据库加密存储，员工需通过权限审批方可访问用户信息；</text>
        <text class="paragraph">2.3 本地存储：APP会在用户设备本地存储登录状态、常用充电地点等信息，用户可通过"清除缓存"删除。</text>

        <text class="heading">三、信息共享与转让</text>
        <text class="paragraph">3.1 为完成充电服务，向合作充电桩运营方提供必要的车辆信息（如车牌号用于场地管理）；</text>
        <text class="paragraph">3.2 根据法律法规要求，向监管部门提供用户信息（如配合调查违规充电行为）；</text>
        <text class="paragraph">3.3 获得用户明确同意后，向第三方提供信息（如用户授权保险公司获取充电记录用于车险服务）。</text>

        <text class="heading">四、用户信息权利及行使方式</text>
        <text class="paragraph">4.1 查询与更正：在"我的-个人信息"中可查看、修改手机号、车辆信息等；</text>
        <text class="paragraph">4.2 删除权：可申请删除非必要信息（如位置信息历史记录），路径："设置-隐私管理-删除历史数据"；</text>
        <text class="paragraph">4.3 撤回授权：在手机系统设置中关闭对应权限（如关闭位置权限），但可能影响部分功能使用；</text>
        <text class="paragraph">4.4 注销账户：在"设置-账户安全-注销账户"中操作，注销后不可恢复，需先清空账户余额。</text>

        <text class="heading">五、未成年人信息保护</text>
        <text class="paragraph">本平台不向未成年人提供服务，如发现未成年人使用，将立即终止服务并删除其信息（监护人可联系客服处理）。</text>

        <text class="update-info">最后更新日期：2024年5月1日</text>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import customNavBar from '@/charging/components/custom-nav-bar.vue';

export default {
  components: {
    customNavBar
  }
};
</script>

<style scoped>
/* 基础样式同服务协议页面，新增表格样式 */
.table {
  width: 100%;
  border-collapse: collapse;
  margin: 20rpx 0 40rpx;
  font-size: 24rpx;
}

.table-row {
  display: flex;
  border-bottom: 1rpx solid #eee;
}

.table-row.header {
  background-color: #f5f7fa;
  font-weight: bold;
}

.table-cell {
  flex: 1;
  padding: 15rpx 10rpx;
  text-align: center;
  word-break: break-all;
}

/* 其他样式复用serviceAgreement.vue的样式 */
.agreement-container {
  min-height: 100vh;
  background-color: #fff;
  padding-top: 100rpx; /* 为导航栏留出空间 */
}

.content {
  height: calc(100vh - 100rpx);
  box-sizing: border-box;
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