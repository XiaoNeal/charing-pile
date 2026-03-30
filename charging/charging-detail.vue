<template>
  <view class="container">
    <custom-nav-bar :title="isDischargeMode ? '放电详情' : '充电详情'" :showBack="true" :showHome="true" :bgColor="'unset'"
      titleAlign="center" textColor="#000" :titleSize="18"
      :currentPath="isDischargeMode ? 'charging/放电详情' : 'charging/充电详情'" :selected="selected"
      @update:selected="$emit('update:selected', $event)"></custom-nav-bar>
    <view class="charging-container">
      <!-- 头部区域 -->
      <view class="header" @click="handleUserInfoClick">
        <view class="user-info" v-if="isLogin">
          <image class="avatar" :src="userInfo.avatar" mode="aspectFill"></image>
          <view class="account-info">
            <text class="phone">{{ formatPhone(userInfo.mobile_phone) }}</text>
            <image :src="memberLevelImage" mode="aspectFit" class="member-badge" lazy-load="true"></image>
          </view>

          <view class="balance-info">
            <image class="coin-icon" src="/static/coin.svg" mode="aspectFit"></image>
            <text class="balance">{{ userInfo.balance || 0 }}</text>
          </view>
          <uni-icons type="right" size="20" color="#000" class="arrow-icon"></uni-icons>
        </view>
      </view>

      <!-- 步骤导航 -->
      <view class="step-bar">
        <view class="step-line"></view>
        <view class="step-item" v-for="(item, index) in steps" :key="index" @click="handleStepClick(item.step)" :class="{
          disabled: (currentStep === 3 && item.step <= 2) || (currentStep === 2 && item.step === 1)
        }">
          <view class="step-circle" :class="{
            active: currentStep === item.step,
            completed: currentStep > item.step,
            disabled: (currentStep === 3 && item.step <= 2) || (currentStep === 2 && item.step === 1)
          }">
            <text class="step-number">{{ item.step }}</text>
          </view>
          <view class="step-name" :class="{
            active: currentStep === item.step,
            completed: currentStep > item.step,
            disabled: (currentStep === 3 && item.step <= 2) || (currentStep === 2 && item.step === 1)
          }">
            <text class="step-name-text">{{ item.step === 2 && isDischargeMode ? '放电' : item.name }}</text>

          </view>
        </view>
      </view>

      <!-- 不同步骤内容区域 -->
      <view class="step-content">

        <!-- <view v-if="currentStep === 1" class="step-panel">
          <view class="login-prompt" :style="{ marginTop: (!scannedPileInfo || !scannedPileInfo.qrId) ? '82px' : '' }">
            <image src="@/static/charge.png" mode="widthFix" class="login-icon"></image>
          </view>

        
          <view class="charging-station-card">
            <view class="station-info">
              <view class="station-left" v-if="currentStep == 2 && scannedPileInfo && scannedPileInfo.qrId">
                <text class="station-id">{{ scannedPileInfo.chargingPile.pileName }}</text>
                <text class="station-location">当前位置</text>
              </view>
              <view class="station-divider" v-if="currentStep == 2 && scannedPileInfo && scannedPileInfo.qrId"></view>
              <view class="station-right" v-if="currentStep == 2 && scannedPileInfo && scannedPileInfo.qrId">
                <text class="station-price">{{ typeof currentPrice === 'number' && !isNaN(currentPrice) ? Number(currentPrice).toFixed(2) :
                  '--' }}/度 </text>
                <text class="station-label">当前电价</text>
                <text class="station-period" v-if="currentPeriodName">{{ currentPeriodName }}</text>
              </view>
            </view>
          </view>
          <view v-if="currentStep === 1" class="fixed-bottom-button">

            <button class="next-btn" :class="{ 'scan-required': !isScanned }" @click="handleScanClick">
              扫码
            </button>
          </view>


        </view> -->

        <!-- 步骤2：充电 -->
        <view v-if="currentStep === 2" class="step-panel" :class="{ 'isCharging': isCharging }">
          <!-- 使用transition组件包裹，添加过渡效果 -->
          <transition name="fade" mode="out-in">
            <!-- 插枪提示阶段 -->
            <view v-if="connectionStatus === 'insert-gun'" class="connection-step" key="insert-gun">
              <view class="connection-status">
                <image src="@/static/insert-gun.svg" mode="widthFix" class="status-icon"></image>
              </view>

              <view class="charging-station-card">
                <view class="station-info">
                  <view class="station-left">
                    <text class="station-id">{{ scannedPileInfo.chargingPile.pileName }}</text>
                    <text class="station-location">当前位置</text>
                  </view>
                  <view class="station-divider"></view>
                  <view class="station-right">
                    <text class="station-price">{{ currentPrice && !isNaN(currentPrice) ?
                      Number(currentPrice).toFixed(2) : '--' }}/度</text>
                    <text class="station-label">当前电价</text>
                  </view>
                </view>
              </view>
              <view v-if="currentStep === 2 && connectionStatus === 'insert-gun'" class="fixed-bottom-button">
                <!-- <button class="operation-btn" @click="simulateGunInserted">
                  {{ connectorStatus === 2 && workStatus === 0 ? '已插入充电枪' :
                    (connectorStatus === 2 && workStatus !== 0 ? '充电桩数据异常,请稍后重试！' :
                      (connectorStatus === 4 ? '请重新拔插枪' :
                        (connectorStatusCheckTimerExpired ? '充电枪未插入，请检查充电枪连接' :
                          '充电枪状态正在加载'))) }}
                  <view class="loading-indicator"
                    :class="{ loading: !connectorStatusCheckTimerExpired && connectorStatus !== 2 }"></view>
                </button> -->


                <button class="operation-btn" @click="simulateGunInserted">
                  {{ getConnectorStatusText() }}
                  <view class="loading-indicator" :class="{ loading: isConnectorStatusLoading }">
                  </view>
                </button>
              </view>
            </view>

            <!-- 已连接阶段 - 仅在未充电时显示 -->
            <view
              v-else-if="connectionStatus === 'connected' && ((workStatus === 0 || (workStatus >= 10 && workStatus <= 13)) && !isCharging)"
              class="connection-step" key="connected">
              <view class="connection-status">
                <text class="status-text">{{ getConnectionStatusText() }}</text>
                <view class="status-desc">
                  <text v-show="false">
                    {{ getBatteryLevel(true) }}%
                  </text>
                </view>

                <view class="battery-status">
                  <image v-show="false" src="@/static/电量.svg" mode="widthFix"
                    style="width:24rpx;height:24rpx;margin-right:8rpx;vertical-align:middle;"></image>
                  <text v-show="false" class="status-tips">剩余电量</text>
                </view>
                <image src="@/static/car-connected.svg" mode="widthFix" class="car-icon"></image>
              </view>

              <!-- 充电/放电模式选择 -->
              <view class="charging-modes">
                <view class="mode-title" style="margin-bottom:10px">
                  <text>{{ isDischargeMode ? '放电模式选择' : '充电模式选择' }}</text>
                  <text class="current-price">{{ currentPrice && !isNaN(currentPrice) ? Number(currentPrice).toFixed(2)
                    :
                    '--' }}币/度</text>
                </view>
                <view class="mode-list">
                  <view class="mode-item" :class="{ active: selectedMode === 'full' }" @click="selectMode('full')">
                    <view class="mode-info">
                      <text class="mode-name">{{ isDischargeMode ? '放完' : '充满' }}</text>
                      <!-- <text class="mode-desc">{{ estimatedDurations.full }}</text> -->
                    </view>
                  </view>
                  <view class="mode-item" :class="{ active: selectedMode === '10coins' }"
                    @click="selectMode('10coins')">
                    <view class="mode-info">
                      <text class="mode-name">10币</text>
                      <text class="mode-desc">{{ estimatedDurations['10coins'] }}</text>
                    </view>
                  </view>
                  <view class="mode-item" :class="{ active: selectedMode === '20coins' }"
                    @click="selectMode('20coins')">
                    <view class="mode-info">
                      <text class="mode-name">20币</text>
                      <text class="mode-desc">{{ estimatedDurations['20coins'] }}</text>
                    </view>
                  </view>
                  <view class="mode-item" :class="{ active: selectedMode === '30coins' }"
                    @click="selectMode('30coins')">
                    <view class="mode-info">
                      <text class="mode-name">30币</text>
                      <text class="mode-desc">{{ estimatedDurations['30coins'] }}</text>
                    </view>
                  </view>
                  <view class="mode-item" :class="{ active: selectedMode === '50coins' }"
                    @click="selectMode('50coins')">
                    <view class="mode-info">
                      <text class="mode-name">50币</text>
                      <text class="mode-desc">{{ estimatedDurations['50coins'] }}</text>
                    </view>
                  </view>
                  <view class="mode-item" :class="{ active: selectedMode === 'custom' }" @click="selectMode('custom')">
                    <view class="mode-info">
                      <text class="mode-name">自定义</text>
                      <text class="mode-desc">{{ estimatedDurations.custom }}</text>
                    </view>
                  </view>
                </view>
              </view>

              <!-- 风险提示 -->
              <view class="risk-warning">
                <text class="warning-text">
                  点击开始{{ isDischargeMode ? '放电' : '充电' }}即代表已阅读并同意
                  <text style="color: #4488FB; text-decoration: underline;" @click.stop="handleRiskWarningClick">
                    充电桩使用风险提示
                  </text>
                </text>
              </view>
              <view v-if="currentStep === 2 && connectionStatus === 'connected' && !isCharging"
                class="fixed-bottom-button">
                <button class="operation-btn" style="margin-top:unset" @click="readyToCharge">
                  立即开始{{ isDischargeMode ? '放电' : '充电' }}
                </button>
              </view>
            </view>
          </transition>

          <!-- 充电/放电中状态 -->
          <view v-if="connectionStatus === 'connected' && isCharging" class="charging-status">
            <view class="connection-status" style="margin-bottom:10rpx">
              <text class="status-text">{{ getWorkStatusText() }}</text>

              <view class="status-desc">
                <text
                  v-show="((workStatus >= 4 && workStatus <= 8) || (workStatus >= 14 && workStatus <= 18)) && batteryLevel > 0">
                  {{ getBatteryLevel(true) }}%
                </text>
              </view>
              <view class="battery-status">
                <image src="@/static/电量.svg" mode="widthFix"
                  v-show="((workStatus >= 4 && workStatus <= 8) || (workStatus >= 14 && workStatus <= 18)) && batteryLevel > 0"
                  style="width:24rpx;height:24rpx;margin-right:8rpx;vertical-align:middle;"></image>
                <text class="status-tips"
                  v-show="((workStatus >= 4 && workStatus <= 8) || (workStatus >= 14 && workStatus <= 18)) && batteryLevel > 0">剩余电量</text>
              </view>
            </view>
            <view class="status-image-container">
              <image
                :src="((workStatus >= 4 && workStatus <= 8) || (workStatus >= 14 && workStatus <= 18)) ? 'https://iems.neiic.com/wechatImage/images/car-charing.gif' : '/static/car-connected.svg'"
                mode="widthFix" style="width:249px;height:96px" class="status-icon" />
            </view>

            <!-- 充电/放电数据显示区域 -->
            <view class="charging-data">
              <view style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20rpx;">
                <text class="mode-title">{{ isDischargeMode ? '放电状态' : '充电状态' }}</text>
                <text v-if="isControl == 1"
                  style="font-size: 30rpx; background-color: #00B42A; color: white; padding: 2px 6px; border-radius: 4px;">
                  需求响应中
                </text>
                <view style="display: flex; align-items: center;">
                  <text class="mode-title">预估时长 &nbsp;</text>
                  <text style="font-size: 30rpx; color: #bbbbbb;">
                    {{ chargingData.powerValue > 0 ? (chargingData.remainingDuration) :
                      '--:--:--' }}
                  </text>
                </view>
              </view>

              <view class="data-row">
                <view class="data-item">
                  <text class="data-value">{{ ((workStatus >= 4 && workStatus <= 8) || (workStatus >= 14 && workStatus <=
                    18)) ? chargingData.power : 0 }} kWh</text>
                        <text class="data-label">{{ isDischargeMode ? '放电度数' : '充电度数' }}</text>
                </view>
                <view class="data-item">
                  <!-- <text class="data-value">{{ deviceLists && deviceLists[0].energyData &&
                    ((deviceLists[0].energyData.workStatus >= 4 && deviceLists[0].energyData.workStatus <= 8) || (deviceLists[0].energyData.workStatus >= 14 && deviceLists[0].energyData.workStatus <= 18)) ? chargingData.duration : '00:00:00' }}
                  </text> -->

                  <text class="data-value">{{ chargingData.duration }}
                  </text>
                  <text class="data-label">{{ isDischargeMode ? '放电时长' : '充电时长' }}</text>
                </view>
                <view class="data-item">
                  <text class="data-value">{{ displayCost }}币</text>
                  <text class="data-label">{{ isDischargeMode ? '放电收益' : '充电费用' }}</text>
                </view>
              </view>
              <view class="data-row">
                <view class="data-item">
                  <text class="data-value">{{ ((workStatus >= 4 && workStatus <= 8) || (workStatus >= 14 && workStatus <=
                    18)) ? chargingData.voltage : 0 }}V</text>
                        <text class="data-label">电压</text>
                </view>
                <view class="data-item">
                  <text class="data-value">{{ ((workStatus >= 4 && workStatus <= 8) || (workStatus >= 14 && workStatus <=
                    18)) ? chargingData.current : 0 }}A</text>
                        <text class="data-label">电流</text>
                </view>
                <view class="data-item">
                  <text class="data-value">{{ ((workStatus >= 4 && workStatus <= 8) || (workStatus >= 14 && workStatus <=
                    18)) ? (chargingData.powerValue).toFixed(2) : 0 }}kW</text>
                        <text class="data-label">功率</text>
                </view>
              </view>
            </view>
            <!-- 步骤2：结束充电/放电按钮 -->
            <view v-if="currentStep === 2 && connectionStatus === 'connected' && isCharging"
              class="fixed-bottom-button">

              <button class="operation-btn danger"
                :class="{ 'disabled': isStoppingCharging || (!((workStatus >= 4 && workStatus <= 8) || (workStatus >= 14 && workStatus <= 18))) }"
                :disabled="isStoppingCharging || (!((workStatus >= 4 && workStatus <= 8) || (workStatus >= 14 && workStatus <= 18)))"
                @click="stopCharging">
                {{ (!((workStatus >= 4 && workStatus <= 8) || (workStatus >= 14 && workStatus <= 18))) ? (isDischargeMode
                  ? '放电准备中...' : '充电准备中...') : (isDischargeMode ? '结束放电' : '结束充电') }} </button>
            </view>
          </view>
        </view>

        <!-- 步骤3：结算 -->
        <!-- 遮罩层 -->
        <view v-if="currentStep === 3" class="dialog-overlay" @click="resetProcess">
          <!-- 充电完成弹窗容器 -->
          <view class="charge-complete-dialog modal-container" @click.stop="">
            <!-- 关闭按钮 -->
            <view class="close-btn" @click="resetProcess">
              <text style="color: #fff;">×</text>
            </view>

            <!-- 成功图标 -->
            <view class="success-icon-container">
              <image src="@/static/success-icon.svg" @click="resetProcess" mode="aspectFit" class="success-icon-big">
              </image>
            </view>

            <!-- 标题 -->
            <text class="complete-title">{{ isDischargeMode ? '放电完成' : '充电完成' }}</text>
            <view style="background: #4488fb;border-radius: 0 0 10px 10px;">
              <!-- 信息列表 -->
              <view class="info-list">
                <view class="info-item">
                  <text class="info-label">{{ isDischargeMode ? '放电时长' : '充电时长' }}</text>
                  <text class="info-value">
                    {{ formatDurationInMinutes(chargingData.durationMinute, chargingData.durationSecond) }}
                  </text>
                </view>
                <view class="info-item">
                  <text class="info-label">{{ isDischargeMode ? '放电度数' : '充电度数' }}</text>
                  <text class="info-value">
                    {{ chargingData.chargedKwh }}kWh
                  </text>
                </view>
                <view class="info-item">
                  <text class="info-label">{{ isDischargeMode ? '放电收益' : '充电费用' }}
                    <!-- ({{ currentPrice && !isNaN(currentPrice) ?Number(currentPrice).toFixed(2) : '--'}}币/度) -->
                  </text>
                  <text class="info-value">{{ displayTotalCost }}(币)</text>
                </view>
              </view>

              <view class="thank-you-section" @click="resetProcess">
                <text>感谢您选择直流柔性智能桩,</text>
                <text>期待下次相遇！</text>
              </view>
            </view>

          </view>
        </view>
      </view>


      <!-- 自定义充电参数弹窗 -->
      <view class="popup-mask" v-if="showCustomPopup">
        <view class="popup-content custom-popup">
          <text class="popup-title">自定义充电参数</text>
          <view class="custom-input-section">
            <!-- 充电费用显示在最上面 -->
            <view class="custom-input-group">
              <text class="input-label">充电费用（币）</text>
              <input type="text" v-model.number="customMoney" class="custom-input" placeholder="请输入充电费用" min="1"
                max="1000" step="0.1" inputmode="decimal" pattern="^\d+(\.\d{1,2})?$" />
            </view>
            <!-- 然后是充电时长 -->
            <view class="custom-input-group">
              <text class="input-label">充电时长（分钟）</text>
              <input type="number" v-model.number="customMinutes" class="custom-input" placeholder="请输入充电时长" min="1"
                max="1440" />
            </view>
            <!-- 最后是充电电量 -->
            <view class="custom-input-group">
              <text class="input-label">充电电量（kWh）</text>
              <input type="number" v-model.number="customAmount" class="custom-input" placeholder="请输入充电电量" min="1"
                max="100" step="0.1" />
            </view>
            <text class="custom-hint">提示：请至少填写一项参数，系统将优先按照费用 > 电量 > 时长的顺序进行充电</text>
          </view>
          <view class="popup-actions">
            <button class="popup-btn cancel" @click="showCustomPopup = false">取消</button>
            <button class="popup-btn confirm" @click="confirmCustomSettings">确认</button>
          </view>
        </view>
      </view>

      <!-- 风险提示弹窗 -->
      <view class="popup-mask" v-if="showRiskWarningPopup">
        <view class="popup-content risk-warning-popup">
          <text class="popup-title">⚠️ 充电桩使用风险提示</text>
          <scroll-view class="risk-content" scroll-y="true">
            <view v-for="(section, index) in riskWarningContent" :key="index" class="risk-section">
              <!-- <text class="risk-title" :class="'risk-title-' + (index + 1)">{{ section.title }}</text> -->
              <view class="risk-items">
                <view v-for="(item, itemIndex) in section.items" :key="itemIndex" class="risk-item">
                  <!-- <text class="risk-dot">!</text> -->
                  <text class="risk-text">{{ item }}</text>
                </view>
              </view>
            </view>
          </scroll-view>
          <view class="risk-actions">
            <view class="risk-buttons">
              <button class="risk-btn confirm" @click="closeRiskWarning">
                <text class="btn-icon">✓</text>
                <text class="btn-text">我已知晓</text>
              </button>
            </view>
          </view>
        </view>
      </view>
      <!-- 需求响应邀请弹窗 -->
      <view v-if="isDemandResponseVisible && isControl !== 1" class="custom-popup-mask">

        <!-- 自定义弹窗内容 -->
        <view class="demand-response-container" @click.stop>
          <!-- 标题区域 -->
          <view class="demand-response-header">
            <text class="demand-response-title">参与需求响应邀请</text>
            <text class="demand-response-subtitle">节能减排 · 共创绿色未来</text>
            <!-- 关闭按钮 -->
            <view class="close-btn" @click="handlePopupClose">×</view>
          </view>
          <!-- 内容区域 -->
          <view class="demand-response-content">
            <text class="demand-response-text">
              因近期电力供应紧张，现诚挚邀请您参与电力需求响应。感谢您主动践行社会责任、为国家能源平衡助力，您的积极参与将帮助电网错峰减负、保障关键领域用电稳定，这份担当与支持，终将汇聚成保障能源安全的强大力量，我们也将以实际福利回馈您的付出！</text>
          </view>
          <!-- 滑块和刻度容器 -->
          <view class="slider-container">
            <!-- 标准slider组件 -->
            <slider min="0" max="100" step="1" :value="demandResponseLevel" @change="onSliderChange"
              activeColor="#007AFF" backgroundColor="#E0E0E0" block-size="24" show-value="true" />
            <!-- 显示当前百分比值 -->
            <text class="slider-value" style="text-align: center; width: 100%; display: block;">参与程度：{{
              demandResponseLevel }}%{{ demandResponseLevel === 0 ? '（拒绝响应）' : demandResponseLevel === 100 ? '（完全响应）' :
                '' }}</text>
          </view>
          <view class="confirm-btn" @click="handleConfirmResponse">确认</view>
        </view>
      </view>
    </view>

    <view class="copyright">
      Copyright © {{ new Date().getFullYear() }} 国创能源互联网创新中心（广东）有限公司
    </view>
    <!-- </view> -->

    <!-- 客服弹窗 -->
    <view class="popup-mask" v-if="showCustomerServicePopup">
      <view class="popup-content">
        <text class="popup-title">联系客服充值</text>
        <text class="popup-desc">长按扫描二维码，添加微信客服进行充值操作</text>
        <view class="qrcode-container">
          <image :src="wechatQrCodeUrl" mode="widthFix" class="qrcode" show-menu-by-longpress="true"></image>
        </view>
        <!-- <text class="wechat-id">微信号：EVChargeService</text> -->
        <button class="close-btn"
          style=" position: relative;margin: unset !important;top: unset;min-width: fit-content;border-radius: 4px;"
          @click="showCustomerServicePopup = false">关闭</button>
      </view>
    </view>
  </view>
</template>

<script>
import CustomNavBar from './components/custom-nav-bar.vue';
import { RealtimeDataProviderService } from '@/service/socket/realtime-data-provider.js';
import { quickControl, getNowChargingRecordByUserId, getFirstChargingRecordByUserId, getPileInfoByQrId, getUserBalance } from '@/api/devices.js';
import { wxLoginApi, getWechatCustomerServiceQrCode } from '@/api/user.js';
import { get3003EnergyDataByPileNo } from '@/api/charging.js';

// 页面配置常量
const PAGE_CONFIG = {
  navBarTitle: '直流柔性智能桩',
  navBarBgColor: '#fff',
  navBarTextColor: '#000',
  SCAN_PAGE_PATH: '/charging/scan',
  LOGIN_PAGE_PATH: '/pages/login/login',
};

const RISK_WARNING_CONTENT = [
  {
    title: "⚠️ 充电桩使用风险提示",
    items: [
      "1. 充电前确认车辆与充电桩连接稳固",
      "2. 充电过程中请勿拔插充电枪",
      "3. 雷雨天气请暂停充电操作",
      "4. 使用符合标准的充电设备",
      "5. 发现异常（冒烟、异味等）立即停止使用",
      "6. 禁止改装或拆卸充电设备",
      "7. 按实际用电量计费（含电费和服务费）",
      "8. 异常中断按实际充电量收费",
      "9. 最终费用以实际结算为准",
      "10. 操作不当造成损失由用户自行承担"
    ]
  }
];

export default {
  components: {
    CustomNavBar,
    // uniPopup
  },
  props: {
    selected: {
      type: Number,
      default: 0
    }
  },
  emits: ['update:selected'],
  data() {
    return {
      // 导航栏配置
      ...PAGE_CONFIG,
      // 自定义滑块相关
      sliderActiveWidth: 0,
      sliderThumbPosition: 0,
      isDragging: false,
      // 服务实例
      realTimeService: new RealtimeDataProviderService(),
      // 步骤相关
      steps: [
        { step: 1, name: "扫码" },
        { step: 2, name: "充电" },
        { step: 3, name: "结算" }
      ],
      currentStep: 1,
      isScanned: false,
      chargingqrId: '',
      statistics: {
        // 初始时从缓存读取数据
        ...uni.getStorageSync('chargingStatistics') || {
          totalCharged: '--',
          chargeCount: '--',
          totalCost: '--'
        }
      },
      // 充电枪状态追踪
      connectorStatus: 0, // 0: 未连接, 2: 已连接,
      connectorStatusCheckTimer: null, // 充电枪状态检查定时器
      connectorStatusCheckTimerExpired: false, // 标记3秒检查期是否已过

      // 风险提示相关
      showRiskWarningPopup: false,
      riskWarningContent: RISK_WARNING_CONTENT,
      hasReadRiskWarning: false,

      // 充电连接状态
      connectionStatus: 'insert-gun', // insert-gun, connected
      selectedMode: 'full', // 默认选中"充满"模式

      // 充电相关
      isCharging: false,
      isDischargeMode: false, // 是否为放电模式
      chargingData: {
        power: 0,
        duration: "00:00:00",
        cost: 0,
        voltage: 0,
        current: 0,
        powerValue: 0,
        totalCost: 0, // 总费用（含服务费）
        chargedKwh: 0, // 已充电kwh
        remainingDuration: "--:--:--" // 剩余时长
      },
      // 倒计时相关
      remainingSeconds: 0,
      countdownTimer: null,
      // 充电时长更新定时器
      durationUpdateTimer: null,
      // 倒计时开始时间，用于刷新页面后恢复倒计时
      countdownStartTime: null,

      // 自定义充电参数
      customMinutes: 0,
      customAmount: 0,
      customMoney: 0,

      chargingTimer: null,
      startChargingTime: 0,
      batteryLevel: '--', // 车辆剩余电量

      // 弹窗相关
      showSuccessPopup: false,
      showCustomPopup: false, // 新增：控制自定义充电参数弹窗
      // 充电故障弹窗相关
      showChargingErrorPopup: false,
      chargingErrorMsg: "充电过程中出现异常，请检查设备后重试",
      chargingErrorBtnText: "重新充电",
      chargingErrorType: "",
      isDemandResponseVisible: false,

      // 状态锁
      isStoppingCharging: false,
      statusLock: false,
      // 防止多次调用停止充电命令的标志
      _chargingStopped: false,
      // 当前充电参数，用于剩余时长计算
      currentChargeParams: null,

      // 当前时段电价（已包含服务费）和时段名称
      currentPrice: 0,
      currentPeriodName: '',

      // 设备列表
      deviceLists: [],

      // 新增：不同充电模式的预计时长
      estimatedDurations: {
        full: '预计1.5小时',
        '10coins': '预计0.4小时',
        '20coins': '预计0.8小时',
        '30coins': '预计1.2小时',
        '50coins': '预计2.0小时',
        custom: '自定义时间或电量'
      },

      // 需求响应邀请相关
      showDemandResponse: false,
      userControlSuggestionId: null, // 存储从WebSocket接收的用户控制建议ID
      isControl: 0, // 需求响应状态，1表示需求响应中
      demandResponseLevel: 0, // 需求响应程度，0%表示拒绝，其他表示接受并包含百分比

      // 充电枪连接状态超时检查定时器
      connectorStatusTimeoutTimer: null,
      lastUsedPower: 0, // 记录最近使用的功率值

      // 充电状态监测变量
      lastWorkStatus: null, // 上一次的工作状态
      workStatusStableCount: 0, // 相同状态持续的次数
      workStatusCheckTimer: null, // 状态检查定时器
      maxStableStatusTime: 60000, // 最大稳定状态时间（毫秒），设为1分钟
      // 上次显示充电订单通知的时间，用于防止重复提示
      lastChargingNotificationTime: null,
      // 开始指令下发标志位
      isStartCommandSent: false,
      workStatus: 0,

      // 客服弹窗相关
      showCustomerServicePopup: false,
      wechatQrCodeUrl: '',
      initConnectorStatus: false,

    };
  },

  watch: {
    // 监听scannedPileInfo变化，更新当前电价
    'scannedPileInfo.consumptionElectricityPrices': {
      handler(newVal) {
        if (newVal && newVal.length > 0) {
          // console.log("scannedPileInfo.consumptionElectricityPrices", newVal)
          this.updateCurrentPriceByTime();
        }
      },
      deep: true
    },
    // 深度监听设备数据变化（核心：数据驱动UI）
    deviceLists: {
      handler(newDeviceLists) {


        // 无论 connectorStatus 是什么，都尝试获取它的值
        let currentConnectorStatus = 0;
        // if (newDeviceLists && newDeviceLists.length > 0) {
        //   const connectorStatusValue = newDeviceLists[0].energyData.connectorStatus;
        //   // 只有当 connectorStatus 不是 '--' 时才更新
        //   if (connectorStatusValue !== '--') {
        //     currentConnectorStatus = parseInt(connectorStatusValue) || 0;
        //     // 更新 connectorStatus，触发 watcher
        //     this.connectorStatus = currentConnectorStatus;
        //   }
        // }

        // 无充电桩信息时，只更新connectorStatus，不处理其他数据
        if (!this.scannedPileInfo?.qrId) {
          console.log(this.scannedPileInfo, newDeviceLists, '未获取到充电桩信息，只处理connectorStatus更新');
          return;
        }

        if (!newDeviceLists || newDeviceLists.length === 0) return;
        const energyData = newDeviceLists[0].energyData;
        if (!energyData) {
          console.log('energyData 为空，不处理其他数据');
          return;
        }

        // 添加对connectorStatus的更新
        // if (newDeviceLists && newDeviceLists.length > 0 && newDeviceLists[0].energyData) {

        // }
        // console.log(energyData.connectorStatus, "connectorStatus", newDeviceLists)

        this.connectorStatus = energyData.connectorStatus;
        // 实时显示车辆剩余电量
        this.batteryLevel = energyData.batteryLevel !== undefined ? energyData.batteryLevel : '--';
        // 处理充电度数
        const chargeAmount = energyData.dcChargeAmount !== '--' ? parseFloat(energyData.dcChargeAmount) : 0;
        // 处理充电功率
        const powerValue = energyData.dcPower !== '--' ? parseFloat(energyData.dcPower) : 0;

        this.workStatus = energyData.workStatus !== '--' ? energyData.workStatus : 0;
        // console.log("workStatus", this.workStatus)

        this.chargingData = {
          ...this.chargingData,
          power: chargeAmount,
          voltage: energyData.dcVoltage !== '--' ? parseFloat(energyData.dcVoltage) : 0,
          current: energyData.dcCurrent !== '--' ? parseFloat(energyData.dcCurrent) : 0,
          powerValue: powerValue,
          // 充电时长由定时器自动更新，不再在这里计算
          cost: (chargeAmount * this.currentPrice),
          totalCost: (chargeAmount * this.currentPrice)
        };
        // 基于设备上报数据同步页面状态
        this.syncPageStatusByEnergyData(energyData);
        this.loadingConnectorStatus(energyData.connectorStatus);
      },
      deep: true,
      immediate: true
    },

    // 监听充电时长变化，自动计算电量和费用
    'customMoney': {
      handler(newMoney) {
        // 防止在输入过程中重复计算
        if (!newMoney || newMoney <= 0) {
          // 如果费用为0或负数，重置电量和时长
          this.customAmount = 0;
          this.customMinutes = 0;
          return;
        }

        // 获取当前电价
        const price = this.currentPrice && !isNaN(this.currentPrice) ? Number(this.currentPrice) : 0;



        // 确保价格有效，避免除零错误
        if (price <= 0) {
          console.log('电价无效，无法计算电量和时长');
          return;
        }

        // 获取充电功率 - 优先使用充电桩的额定功率，与系统中其他地方保持一致
        const chargingPower = this.scannedPileInfo?.chargingPile?.ratedPower || this.chargingData?.powerValue || 30; // 单位：kW

        // 考虑充电效率（实际充电可能有能量损耗）
        const chargingEfficiency = 0.95;

        // 根据费用计算充电电量（单位：kWh） = 费用 / 电价
        const calculatedAmount = (newMoney / price).toFixed(2);

        // 根据电量和功率计算时长（单位：分钟）
        const calculatedMinutes = Math.ceil((parseFloat(calculatedAmount) / chargingPower / chargingEfficiency) * 60);

        // 更新电量和时长
        this.customAmount = parseFloat(calculatedAmount);
        this.customMinutes = calculatedMinutes;

        // 添加调试日志
        console.log('充电参数计算 - 功率:', newMoney, price, chargingPower, this.scannedPileInfo, this.chargingData, 'kW, 费用:', newMoney, '币, 电量:', calculatedAmount, 'kWh, 时长:', calculatedMinutes, '分钟');
      }
    },

    // 监听isCharging状态变化，控制充电桩控制WebSocket连接
    'isCharging': {
      handler(newStatus) {
        // console.log('充电状态已更新:', newStatus ? '正在充电' : '未充电', this.currentStep, this.isCharging);
        // 调用RealtimeDataProviderService的方法控制WebSocket连接
        this.realTimeService.checkAndCreateSocketConnection(newStatus);
      },
      immediate: true // 立即执行，确保初始状态正确
    },

    // 添加专门监听connectorStatus的watch
    // 'connectorStatus': {
    //   handler(newStatus) {
    //     console.log('充电枪状态:', newStatus);

    //     // 清除之前的定时器（如果有）
    //     if (this.connectorStatusCheckTimer) {
    //       clearTimeout(this.connectorStatusCheckTimer);
    //       this.connectorStatusCheckTimer = null;
    //     }

    //     // 清除2分钟超时定时器（如果有）
    //     if (this.connectorStatusTimeoutTimer) {
    //       clearTimeout(this.connectorStatusTimeoutTimer);
    //       this.connectorStatusTimeoutTimer = null;
    //     }

    //     // 重置过期状态
    //     this.connectorStatusCheckTimerExpired = false;

    //     console.log('currentStep:', newStatus, this.currentStep, 'connectionStatus:', this.connectionStatus);

    //     // 只有在currentStep为2且connectionStatus为'insert-gun'状态下才启动检查
    //     if (this.currentStep === 2 && this.connectionStatus === 'insert-gun') {
    //       if (newStatus === 2) {
    //         // 如果充电枪已连接，直接设置过期状态为false
    //         this.connectorStatusCheckTimerExpired = false;
    //       } else {
    //         // 如果当前不是已连接状态（2），设置3秒后检查
    //         this.connectorStatusCheckTimer = setTimeout(() => {
    //           // 再次检查状态，确保用户没有在3秒内插入充电枪
    //           if (this.connectorStatus !== 2 && this.currentStep === 2 && this.connectionStatus === 'insert-gun') {
    //             this.connectorStatusCheckTimerExpired = true;
    //             console.log('3秒检查期已过，充电枪仍未连接');
    //           }
    //         }, 3000);
    //       }
    //     }
    //   },
    //   immediate: true // 立即执行，确保初始状态正确
    // },
  },

  computed: {


    // 登录状态判断
    isLogin() {
      return !!this.userInfo?.isLogin;
    },


    // 获取会员等级对应的图片路径
    memberLevelImage() {
      const totalCharged = this.statistics?.totalCharged || 0;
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

    // 显示费用（充电过程中）
    displayCost() {
      if (this.workStatus == 4 || this.workStatus == 14) {
        const currentCost = parseFloat(this.chargingData.cost) || 0;
        if (this.selectedMode?.includes('coins') || (this.selectedMode === 'custom' && this.currentChargeParams?.chargeMoney)) {
          let targetMoney = 0;
          if (this.selectedMode?.includes('coins')) {
            targetMoney = parseInt(this.selectedMode.replace('coins', ''));
          } else if (this.currentChargeParams?.chargeMoney) {
            targetMoney = this.currentChargeParams?.chargeMoney || this.customMoney;
          } else {
            // 如果currentChargeParams为null或没有chargeMoney，使用customMoney
            targetMoney = this.customMoney || 0;
          }
          // 如果当前费用达到或超过目标金额，显示目标金额
          if (currentCost >= targetMoney) {
            return targetMoney.toFixed(2);
          } else {
            // 否则显示实际费用，但不超过余额
            return Math.min(currentCost, (this.userInfo.balance || 0)).toFixed(2);
          }
        } else {
          return Math.min((this.chargingData.cost || 0), (this.userInfo.balance || 0)).toFixed(2);
        }
      } else {
        return '0';
      }
    },

    // 显示总费用（结算时）
    displayTotalCost() {
      if (this.chargingData.totalCost <= 0) {
        return '0.00';
      } else {
        // 计算实际费用
        const actualCost = Math.min((this.chargingData.totalCost || 0), (this.userInfo.balance || 0));

        // 检查是否为金额模式
        if (this.selectedMode?.includes('coins') || (this.selectedMode === 'custom' && this.currentChargeParams?.chargeMoney)) {
          // 获取设定金额
          let targetMoney = 0;
          if (this.selectedMode?.includes('coins')) {
            targetMoney = parseInt(this.selectedMode.replace('coins', ''));
          } else if (this.currentChargeParams?.chargeMoney) {
            targetMoney = this.currentChargeParams?.chargeMoney || this.customMoney;
          } else {
            // 如果currentChargeParams为null或没有chargeMoney，使用customMoney
            targetMoney = this.customMoney || 0;
          }

          // 比较实际费用和设定金额
          // 如果实际费用显著小于设定金额（小于90%），说明是提前结束，显示实际费用
          if (actualCost < targetMoney * 0.9) {
            return actualCost.toFixed(2);
          } else {
            // 否则显示设定金额
            return targetMoney.toFixed(2);
          }
        } else {
          // 非金额模式，直接显示实际费用
          return actualCost.toFixed(2);
        }
      }
    },


  },

  mounted() {
    // 预加载网络图片（本地静态资源无需预加载）
    const networkImages = [
      'https://iems.neiic.com/wechatImage/images/car-charing.gif'
    ];

    // 在小程序环境中使用wx.getImageInfo预加载网络图片
    // #ifdef MP
    networkImages.forEach(src => {
      wx.getImageInfo({
        src: src,
        success: function (res) {
          console.log('图片预加载成功:', src);
        },
        fail: function (err) {
          console.error('图片预加载失败:', src, err);
        }
      });
    });
    // #endif

    // 在Web环境中使用Image构造函数预加载图片
    // #ifdef H5
    networkImages.forEach(src => {
      const img = new Image();
      img.src = src;
    });
    // #endif
  },

  onLoad(options) {

    console.log('charging-detail onLoad options---------------:', options);

    // 登录状态检查
    if (!this.isLogin) {
      return
    }
    // 加载用户信息和统计数据
    this.loadUserInfo();

    // 检查是否是放电模式
    const query = options.query || options;
    this.isDischargeMode = query.type === 'discharge';
    console.log('放电模式:', this.isDischargeMode);

    // 如果是从放电设置页面跳转过来的，直接进入放电界面
    if (this.isDischargeMode) {
      console.log('从放电设置页面跳转过来，直接进入放电界面');
      this.currentStep = 2; // 进入步骤2（充电/放电界面）
      this.connectionStatus = 'connected'; // 设置为已连接状态
      this.isCharging = true; // 设置为充电/放电中状态
      this.startChargingTime = Date.now(); // 立即设置放电开始时间
      // 启动放电时长更新定时器
      this.startDurationUpdateTimer();
      // 加载充电数据，确保显示最新状态
      this.loadChargingData();
    } else {
      // 立即加载充电数据，确保尽快获取充电开始时间
      // this.loadChargingData();
      // 检查是否是扫码进入的场景（场景值1011、1047、1048、1049）
      // const scanSceneValues = [1011, 1047, 1048, 1049]
      // if ((options && options.scene && scanSceneValues.includes(parseInt(options.scene))) ||
      //   query.q) { // 如果有q参数，也认为是扫码场景
      //   console.log('检测到扫码进入场景，场景值:', options.scene)

      //   // 尝试从不同位置获取qrId
      //   let qrId = ''

      //   // 方法1：直接从query中获取qrId
      //   if (query && query.qrId) {
      //     qrId = query.qrId
      //   }
      //   // 方法2：从query.q参数（URL编码）中解析qrId
      //   else if (query && query.q) {
      //     try {
      //       // 解码URL
      //       const decodedUrl = decodeURIComponent(query.q)
      //       console.log('解码后的URL:', decodedUrl)

      //       // 使用自定义方法从URL中提取qrId参数
      //       qrId = this.extractParamFromUrl(decodedUrl, 'qrId')
      //       console.log('从URL中解析的qrId:', qrId)
      //     } catch (error) {
      //       console.error('解析URL参数失败:', error)
      //     }
      //   }

      //   // 如果获取到了qrId，保存到组件data中
      //   if (qrId) {
      //     // this.scanQrId = qrId
      //     console.log('成功保存qrId到组件data:', qrId)
      //     this.handleScanQrCode(qrId)

      //   } else {
      //     console.warn('未能从扫码参数中提取qrId')
      //   }
      // } else {
      //   console.log('未检测到扫码场景，直接初始化充电页')

      // }
      this.initchargingPileInfo(options)
    }

    // 添加应用显示事件监听
    this.addAppShowListener();

    // 监听来自socket的需求响应弹窗事件
    uni.$off('showDemandResponsePopup');
    uni.$on('showDemandResponsePopup', (data) => {
      // 检查充电桩编号是否匹配当前扫描的充电桩
      const isPileNoMatch = this.scannedPileInfo && this.scannedPileInfo.chargingPile &&
        data.pileNo && this.scannedPileInfo.chargingPile.pileNo === data.pileNo;
      console.log('接收到需求响应弹窗事件:', data, isPileNoMatch);





      // 保存从WebSocket接收的userControlSuggestionId
      if (data.userControlSuggestionId) {
        this.userControlSuggestionId = data.userControlSuggestionId;
        console.log('保存用户控制建议ID:', this.userControlSuggestionId);
      }
      // 更新需求响应状态
      this.isControl = data.isControl;
      console.log(this.isDemandResponseVisible, data.isControl == 1, !isPileNoMatch, this.currentStep, !this.isCharging)
      // 只有当弹窗未显示、有控制需求、充电桩编号匹配且在充电中页面时才显示弹窗
      if (this.isDemandResponseVisible || data.isControl == 1 || !isPileNoMatch || this.currentStep !== 2 || !this.isCharging) return
      // 显示需求响应弹窗
      this.isDemandResponseVisible = true;
    });


    // 监听充电桩状态通知事件
    uni.$off('chargingStatusNotification');
    uni.$on('chargingStatusNotification', (data) => {

      // 验证充电桩编号是否匹配
      const isPileNoMatch = this.scannedPileInfo?.chargingPile?.pileNo && data.pileNo &&
        this.scannedPileInfo.chargingPile.pileNo === data.pileNo;
      // 如果是充电中状态(isCharging=1)、充电桩编号匹配且用户ID不匹配，提示并退出
      if (this.currentStep == 2 && isPileNoMatch && !this.isCharging && data.isCharging == 1 && data.userId && data.userId != this.userInfo?.userId) {
        console.log('检测到其他用户使用当前充电桩', data.userId, this.userInfo?.userId);
        this.resetPageState();
      }
      // 如果是停止充电状态(isCharging=0)、充电桩编号匹配且用户ID匹配，显示结算页面
      else if (this.isCharging && isPileNoMatch && !this.isStoppingCharging && data.isCharging == 0 && data.userId && data.userId == this.userInfo?.userId) {
        console.log('检测到当前用户充电停止', this.isStoppingCharging);
        // this.handleChargeComplete();

        this.handleSettlement();
      }
      // 当用户在步骤1、用户匹配、充电桩编号匹配且有充电中的订单时，提示并提供跳转
      else if ((this.currentStep === 1 || (this.currentStep === 2 && this.isCharging === false)) && isPileNoMatch && data.isCharging == 1 && data.userId && data.userId == this.userInfo?.userId) {

        console.log('检测到当前用户充电中', this.currentStep, this.isCharging);
        // 检查是否在短时间内已经显示过提示，避免重复提示
        const now = Date.now();
        const lastNotificationTime = this.lastChargingNotificationTime || 0;
        const notificationInterval = 5000; // 5秒内不重复显示

        if (now - lastNotificationTime > notificationInterval) {
          // 记录本次提示时间
          this.lastChargingNotificationTime = now;
          this.loadChargingData();

        }
      }
    });
  },

  onShow() {
    // 应用显示时确保WebSocket连接
    if (this.realTimeService) {
      this.realTimeService.getConnectedSocket();
    }
  },

  onUnload() {
    console.log('charging-detail onUnload 组件销毁时移除所有事件监听器，防止内存泄漏');
    // 组件销毁时移除所有事件监听器，防止内存泄漏
    uni.$off('showDemandResponsePopup');
    uni.$off('chargingStatusNotification');
    // 移除应用显示事件监听
    if (this.appShowHandler) {
      uni.offAppShow(this.appShowHandler);
      this.appShowHandler = null;
    }

    if (this.chargingTimer) {
      clearInterval(this.chargingTimer);
      this.chargingTimer = null;
    }
    // 清除充电枪连接状态超时定时器
    if (this.connectorStatusTimeoutTimer) {
      clearTimeout(this.connectorStatusTimeoutTimer);
      this.connectorStatusTimeoutTimer = null;
    }
    // 清除充电枪连接状态检查定时器
    if (this.connectorStatusCheckTimer) {
      clearTimeout(this.connectorStatusCheckTimer);
      this.connectorStatusCheckTimer = null;
    }

    this.$store.commit('$uStore', { name: 'scannedPileInfo', value: {} });
    this.$store.dispatch('device/setUnpaidChargingRecord', this.chargingData);
    if (this.deviceLists && this.deviceLists.length > 0 && this.deviceLists[0].barCode) {
      const barCode = this.deviceLists[0].barCode;
      // 调用RealtimeDataProviderService中的deregisterDevice方法
      this.realTimeService.deregisterDevice(barCode);
      console.log('注销设备:', barCode);
    }

    // if (this.chargingTimer) {
    //   clearInterval(this.chargingTimer);
    //   this.chargingTimer = null;
    // }
  },

  methods: {
    // 加载充电数据
    async loadChargingData() {
      try {
        console.log('开始加载充电数据', this.isCharging, this.currentStep);
        // 获取当前充电记录
        const chargeRes = await getNowChargingRecordByUserId(this.userInfo.userId);
        if (chargeRes && chargeRes.status === 200 && chargeRes.data && chargeRes.data.chargingRecord) {
          console.log('获取充电记录成功:---------', chargeRes.data, chargeRes.data.chargingRecord && chargeRes.data.chargingRecord.endTime === '');

          // 检查是否有充电记录且endTime为空字符串
          // 先调用fetch3003EnergyData获取最新状态，确保数据没过期
          const pileNo = this.scannedPileInfo?.chargingPile?.pileNo || chargeRes.data.chargingRecord?.pileNo;
          if (pileNo) {
            await this.fetch3003EnergyData(pileNo);
          }

          // 只有当workStatus为4（充电）或14（放电）时才判断endTime
          if (this.workStatus === 4 || this.workStatus === 14) {
            if (chargeRes.data.chargingRecord && chargeRes.data.chargingRecord.endTime === '') {
              // 如果有开始时间，使用接口返回的开始时间作为充电时间
              if (chargeRes.data.chargingRecord.startTime && !this.startChargingTime) {
                // 显示检测到订单的提示
                // if (chargeRes.data.chargingRecord.startTime) {
                let startTimeStr = chargeRes.data.chargingRecord.startTime;
                if (startTimeStr.includes('-')) {
                  startTimeStr = startTimeStr.replace(/-/g, '/');
                }
                const startTime = new Date(startTimeStr).getTime();
                // 无论当前是否有设置开始时间，都使用接口返回的真实开始时间来更新，确保刷新后充电时长计算正确
                this.startChargingTime = startTime;
                // 立即更新充电时长，避免刷新后显示0分钟
                this.chargingData.duration = this.calculateChargingDuration();
                // 启动充电时长更新定时器
                this.startDurationUpdateTimer();

                this.handleChargingRecordAndInitializeStation(chargeRes.data.chargingRecord, chargeRes.data.t3003Energy, chargeRes.data.consumptionElectricityPrices);

              }
            } else if (chargeRes.data.chargingRecord && chargeRes.data.chargingRecord.endTime !== '' && this.isCharging) {
              // 如果有endTime且在充电中，跳转到结算页面
              console.log('检测到已结束的充电订单，跳转到结算页面');
              this.loadChargingRecord();
            }
          } else {
            this.scannedPileInfo && this.processScannedPileInfo(this.scannedPileInfo.qrId);
            // 其他情况，正常处理
          }
        } else {

          // if (
          //   this.scannedPileInfo && this.scannedPileInfo.qrId === qrId) {
          this.scannedPileInfo && this.processScannedPileInfo(this.scannedPileInfo.qrId);

        }
      } catch (error) {
        console.error('加载充电数据失败:', error);
      }
    },

    // 充电枪状态文本
    getConnectorStatusText() {
      const gunType = this.isDischargeMode ? '放电枪' : '充电枪';
      if (this.connectorStatus === 2 && this.workStatus === 0) {
        return `已插入${gunType}`;
      } else if (this.connectorStatus === 2 && this.workStatus !== 0) {
        return '充电桩数据异常,请稍后重试！';
      } else if (this.connectorStatus === 4) {
        return '请重新拔插枪';
      } else if (this.connectorStatus === 0) {
        return '按下插枪按钮';
      } else if (this.connectorStatusCheckTimerExpired) {
        return `${gunType}未插入，请检查${gunType}连接`;
      } else {
        return `${gunType}状态正在加载`;
      }
    },

    // 充电枪状态是否正在加载
    isConnectorStatusLoading() {
      return !this.connectorStatusCheckTimerExpired && this.connectorStatus !== 2 && this.connectorStatus !== 0;
    },

    loadingConnectorStatus(newStatus) {

      // console.log('充电枪状态:', newStatus);

      // 清除之前的定时器（如果有）
      // if (this.connectorStatusCheckTimer) {
      //   clearTimeout(this.connectorStatusCheckTimer);
      //   this.connectorStatusCheckTimer = null;
      // }

      // // 清除2分钟超时定时器（如果有）
      // if (this.connectorStatusTimeoutTimer) {
      //   clearTimeout(this.connectorStatusTimeoutTimer);
      //   this.connectorStatusTimeoutTimer = null;
      // }

      // 重置过期状态
      // this.connectorStatusCheckTimerExpired = false;

      // console.log('currentStep:', newStatus, this.currentStep, 'connectionStatus:', this.connectionStatus);

      // 只有在currentStep为2且connectionStatus为'insert-gun'状态下才启动检查
      if (this.currentStep === 2 && this.connectionStatus === 'insert-gun') {
        if (newStatus === 2) {
          // 如果充电枪已连接，直接设置过期状态为false
          this.connectorStatusCheckTimerExpired = false;
        } else if (!this.initConnectorStatus) {

          // this.connectorStatusCheckTimerExpired = true;
          // 如果当前不是已连接状态（2），设置3秒后检查
          this.connectorStatusCheckTimer =
            setTimeout(() => {
              // 再次检查状态，确保用户没有在3秒内插入充电枪
              if (newStatus !== 2 && !this.initConnectorStatus) {
                this.connectorStatusCheckTimerExpired = true;
                this.initConnectorStatus = true;
                console.log('3秒检查期已过，充电枪仍未连接');
              }
            }, 3000);
        }
      }

    },

    // 处理扫描到的充电桩信息
    processScannedPileInfo(qrId) {

      const scannedPileInfo = this.scannedPileInfo;
      // 将信息合并并提交到Vuex store
      const updatedPileInfo = {
        ...scannedPileInfo,
        type: 'DEFAULT',
        name: scannedPileInfo.chargingPile.pileName,
        timestamp: new Date().toISOString(),
        pileNumber: scannedPileInfo.chargingPile.pileNo || qrId,
        stationName: scannedPileInfo.chargingPile.pileName,
        location: scannedPileInfo.chargingPile.locationDesc
      };
      this.$store.commit('$uStore', { name: 'scannedPileInfo', value: updatedPileInfo });

      console.log('充电桩信息scannedPileInfo:', this.scannedPileInfo);
      this.isScanned = true;
      this.initSocketAfterGetStation();
      // 处理谷平峰电价数据
      if (this.scannedPileInfo.consumptionElectricityPrices && Array.isArray(this.scannedPileInfo.consumptionElectricityPrices)) {
        this.updateCurrentPriceByTime();
      }
      this.currentStep = 2;
    },

    async fetch3003EnergyData(pileNo) {
      try {
        const res = await get3003EnergyDataByPileNo(pileNo);
        if (res && res.status === 200 && res.data && res.data.length > 0) {
          const energyData = res.data[0];
          console.log('获取3003数据成功:', energyData);

          let createTimeStr = energyData.createTime;
          if (createTimeStr.includes('-')) {
            createTimeStr = createTimeStr.replace(/-/g, '/');
          }
          const createTime = new Date(createTimeStr).getTime();
          const now = Date.now();
          const timeDiff = (now - createTime) / 1000;
          if (timeDiff > 60) {
            console.log('3003数据已过期，不更新:', timeDiff, '秒');
            return;
          }

          this.connectorStatus = energyData.connectorStatusGunHeadStatus;
          this.workStatus = energyData.workingStatus;

          const barCode = this.scannedPileInfo?.chargingPile?.barCode || pileNo;
          const address = this.scannedPileInfo?.chargingPile?.address || '';
          const typeCode = this.scannedPileInfo?.chargingPile?.typeCode || '';
          const deviceKey = `${barCode}_${address}_${typeCode}`;
          const device = this.$store.state.deviceMap.get(deviceKey);
          if (device && device.energyData) {
            let remainingTime = '--';
            if (energyData.chargingRemainingTime !== undefined && energyData.chargingRemainingTime !== '--') {
              const seconds = parseInt(energyData.chargingRemainingTime);
              if (!isNaN(seconds)) {
                const hours = Math.floor(seconds / 3600);
                const minutes = Math.floor((seconds % 3600) / 60);
                const secs = seconds % 60;
                remainingTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
              }
            }

            device.energyData.dcVoltage = energyData.dcVoltage;
            device.energyData.dcCurrent = energyData.dcCurrent;
            device.energyData.dcPower = energyData.dcPower !== undefined && !isNaN(energyData.dcPower) ? (parseFloat(energyData.dcPower) / 1000).toFixed(2) : '--';
            device.energyData.dcChargeAmount = energyData.dcChargingAmount;
            device.energyData.batteryLevel = energyData.batteryEnergy;
            device.energyData.remainingChargeTime = remainingTime;
            device.energyData.remainingDuration = remainingTime;
            device.energyData.connectorStatus = energyData.connectorStatusGunHeadStatus;
            device.energyData.workStatus = energyData.workingStatus;
          }
        }
      } catch (error) {
        console.error('获取3003数据异常:', error);
      }
    },

    // 添加应用显示事件监听
    addAppShowListener() {
      // 保存监听函数引用，以便在onUnload中移除
      this.appShowHandler = async () => {
        console.log('应用显示事件触发，检查充电状态', this.userInfo, this.scannedPileInfo);

        // 检查充电状态并刷新实时数据
        if (this.userInfo?.userId) {
          try {
            // 获取最新的3003数据
            const pileNo = this.scannedPileInfo?.chargingPile?.pileNo;
            if (pileNo) {
              await this.fetch3003EnergyData(pileNo);
            }
            // 调用接口检查当前充电记录状态
            await this.loadChargingData();
            // 刷新充电实时数据
            if (this.isCharging) {
              this.updateChargingDataFromRealDevice();
              console.log('刷新充电实时数据');
            }
          } catch (error) {
            console.error('检查充电状态失败:', error);
          }
        }
      };

      // 注册应用显示事件
      uni.onAppShow(this.appShowHandler);
    },
    // 显示需求响应弹窗
    showDemandResponsePopup() {
      this.isDemandResponseVisible = true;
    },

    // 处理需求响应选择
    handleDemandResponseChoice(isAgree, level = 0) {
      // 显示加载动画
      uni.showLoading({ title: '处理中...' });
      // 确定操作类型
      const isAccept = isAgree === 1;

      // 准备接口参数
      const params = {
        isAgree: isAgree,
        userControlSuggestionId: this.userControlSuggestionId || 1, // 使用从WebSocket接收的ID，默认1
        flexibilityRatio: level / 100 // 响应程度参数，将百分比转换为0-1范围
      };

      const logPrefix = isAccept ? '同意' : '拒绝';
      console.log(`调用${logPrefix}接口参数:`, params);

      // 导入并使用api/devices.js中的agreeChargingPileControl函数
      import('@/api/devices').then(({ agreeChargingPileControl }) => {
        agreeChargingPileControl(params).then(res => {
          console.log(`${logPrefix}接口调用成功:`, res);

          // 隐藏加载动画
          uni.hideLoading();

          // 根据不同操作类型显示相应提示
          // 根据status字段判断是否成功
          if (res.status === 200) {
            if (isAccept) {
              uni.showToast({
                title: '已成功参与需求响应',
                icon: 'success'
              });
            }
          } else if (res.status === 500 && res.msg === '不存在当前调控请求') {
            // 特殊情况：不存在当前调控请求
            console.log(`${logPrefix}不存在当前调控请求`);
            if (isAccept) {
              uni.showToast({
                title: '该调控请求已不存在',
                icon: 'none'
              });
            }
          } else {
            // 其他失败情况
            console.log(`${logPrefix}处理失败，状态码: ${res.status}, 消息: ${res.msg}`);
            if (isAccept) {
              uni.showToast({
                title: '处理失败，请稍后重试',
                icon: 'none'
              });
            }
          }
        }).catch(error => {
          // 隐藏加载动画
          uni.hideLoading();

          console.error(`${logPrefix}接口调用失败:`, error);

          // 根据不同操作类型显示相应失败提示
          if (isAccept) {
            uni.showToast({
              title: '参与失败，请稍后重试',
              icon: 'none'
            });
          }
        }).finally(() => {
          // 关闭弹窗
          this.isDemandResponseVisible = false;
        });
      });
    },


    // 滑块变化处理
    onSliderChange(e) {
      let value = typeof e === 'number' ? e : e.detail.value;
      // 确保值在0-100之间
      this.demandResponseLevel = value//  Math.max(0, Math.min(100, Math.round(value)));
    },
    // 处理确认响应
    handleConfirmResponse() {
      const isAgree = this.demandResponseLevel === 0 ? -1 : 1;
      // 确保滑块位置正确
      this.handleDemandResponseChoice(isAgree, this.demandResponseLevel);
    },

    // 处理弹窗关闭
    handlePopupClose() {
      // 调用接口，isAgree=2表示"暂不处理"
      this.handleDemandResponseChoice(2);
    },

    initchargingPileInfo(options) {
      console.log('---------', options)

      // 处理URL参数
      // if (options) {
      //   // 步骤参数处理
      //   if (options.step) {
      //     const step = Number(options.step);
      //     if (!isNaN(step) && step >= 1 && step <= this.steps.length) {
      //       this.currentStep = step;
      //     }
      //   }

      //   // 充电桩ID处理
      //   if (options.pileId || options.qrId) {
      //     const qrId = options.pileId || options.qrId;
      //     // this.chargingqrId = qrId;

      //     // 优先从store中获取充电桩信息
      //     if (
      //       this.scannedPileInfo && this.scannedPileInfo.qrId === qrId) {
      //       const scannedPileInfo = this.scannedPileInfo;
      //       // 将信息合并并提交到Vuex store
      //       const updatedPileInfo = {
      //         ...scannedPileInfo,
      //         type: 'DEFAULT',
      //         name: scannedPileInfo.chargingPile.pileName,
      //         timestamp: new Date().toISOString(),
      //         pileNumber: scannedPileInfo.chargingPile.pileNo || qrId,
      //         stationName: scannedPileInfo.chargingPile.pileName,
      //         location: scannedPileInfo.chargingPile.locationDesc
      //       };
      //       this.$store.commit('$uStore', { name: 'scannedPileInfo', value: updatedPileInfo });

      //       console.log('充电桩信息scannedPileInfo:', this.scannedPileInfo);
      //       this.isScanned = true;
      //       this.initSocketAfterGetStation();
      //       // 处理谷平峰电价数据
      //       if (this.scannedPileInfo.consumptionElectricityPrices && Array.isArray(this.scannedPileInfo.consumptionElectricityPrices)) {
      //         this.updateCurrentPriceByTime();
      //       }

      //       // 自动进入下一步
      //       uni.showToast({
      //         title: '扫码成功，即将进入充电步骤',
      //         icon: 'none',
      //         duration: 1500
      //       });
      //     } else {
      //       console.log('this.handleScanQrCode未从store中获取到充电桩信息，尝试从接口获取')
      //       this.handleScanQrCode(qrId)
      //     }
      //   }
      // }
      if (options.pileId || options.qrId) {
        // 自动进入下一步
        uni.showToast({
          title: '扫码成功，即将进入充电步骤',
          icon: 'none',
          duration: 1500
        });
      }


      this.loadChargingData();

      if (!options || (!options.pileId && !options.qrId && !options.step)) {
        this.checkInitialChargingRecord();
      }
    },

    // 提取URL中的参数值（兼容微信小程序的自定义方法）
    // extractParamFromUrl(url, paramName) {
    //   if (!url || !paramName) return ''
    //   // 查找URL中的查询参数部分
    //   const queryStartIndex = url.indexOf('?')
    //   if (queryStartIndex === -1) return ''

    //   const queryString = url.substring(queryStartIndex + 1)
    //   // 分割查询参数
    //   const params = queryString.split('&')

    //   // 遍历参数查找目标参数
    //   for (let i = 0; i < params.length; i++) {
    //     const param = params[i]
    //     // 分割参数名和参数值
    //     const equalsIndex = param.indexOf('=')

    //     if (equalsIndex !== -1) {
    //       const key = param.substring(0, equalsIndex).trim()
    //       const value = param.substring(equalsIndex + 1).trim()

    //       // 如果找到目标参数，返回其值
    //       if (key === paramName) {
    //         return value
    //       }
    //     }
    //   }

    //   return ''
    // },

    // 处理扫码进入的逻辑
    async handleScanQrCode(qrId) {
      if (!qrId || !this.userInfo?.userId) {
        console.log('缺少必要参数:', { qrId, userId: this.userInfo?.userId })
        return
      }

      try {


        // 调用接口获取充电桩信息
        const res = await getPileInfoByQrId(qrId, this.userInfo.userId)
        console.log('res1111:', res)


        if (res.status === 200 && res.data) {

          this.currentStep = 2
          // 适配新的API响应格式
          const pileInfo = res.data;
          const updatedPileInfo = {
            ...pileInfo,
            type: pileInfo.type || 'DEFAULT',
            name: pileInfo.chargingPile?.pileName || pileInfo.pileName || '未知充电桩',
            timestamp: pileInfo.timestamp || new Date().toISOString(),
            pileNumber: pileInfo.chargingPile?.pileNo || pileInfo.pileNo || qrId,
            stationName: pileInfo.chargingPile?.pileName || pileInfo.pileName || '未知充电桩',
            location: pileInfo.location || pileInfo.chargingPile?.locationDesc || '当前位置',
            consumptionElectricityPrices: pileInfo.consumptionElectricityPrices || [],
            // 保持chargingPile对象
            chargingPile: pileInfo.chargingPile || {}
          };
          // 提交到store
          this.$store.commit('$uStore', { name: 'scannedPileInfo', value: updatedPileInfo });
          this.isScanned = true;
          this.initSocketAfterGetStation();

          // 处理谷平峰电价数据
          if (this.scannedPileInfo.consumptionElectricityPrices && Array.isArray(this.scannedPileInfo.consumptionElectricityPrices)) {
            this.updateCurrentPriceByTime();
          }

          // 自动进入下一步
          uni.showToast({
            title: '扫码成功，即将进入充电步骤',
            icon: 'none',
            duration: 1500
          });
        } else if (res.status === 400) {
          uni.showToast({
            title: '当前桩正在充电',
            icon: 'none',
            duration: 1500
          });
        } else {
          uni.showToast({
            title: '获取充电桩信息失败',
            icon: 'none',
            duration: 1500
          });
        }

      } catch (error) {
        uni.hideLoading()
        console.error('处理扫码进入失败:', error)
        uni.showToast({
          title: '网络异常，请重试',
          icon: 'none',
          duration: 2000
        })

        // 清除扫码状态
        this.scanQrId = ''
      }
    },

    // 添加手机号格式化方法
    formatPhone(phone) {
      if (!phone) return '';

      // 移除非数字字符
      const cleanPhone = phone.replace(/\D/g, '');

      if (cleanPhone.length === 11) {
        // 标准11位手机号，显示前3位和后4位，中间4位用*代替
        return cleanPhone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
      } else if (cleanPhone.length > 7) {
        // 非标准手机号但长度足够，显示前3位和后4位
        const prefix = cleanPhone.substring(0, 3);
        const suffix = cleanPhone.substring(cleanPhone.length - 4);
        const masked = '*'.repeat(cleanPhone.length - 7);
        return `${prefix}${masked}${suffix}`;
      } else {
        // 手机号太短，保持原样
        return phone;
      }
    },

    // 加载用户信息和统计数据
    loadUserInfo() {
      // 从API获取用户信息
      try {
        // 从store获取用户信息
        const userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo') || {};
        if (userInfo && userInfo.userId) {
          // 调用getUserBalance接口获取余额和统计数据
          const getUserBalance = require('@/api/devices.js').getUserBalance;

          getUserBalance(userInfo.userId).then(response => {
            if (response && response.status === 200 && response.data) {
              console.log('获取用户余额和统计数据成功:', response.data);

              // 更新用户余额
              if (response.data.accountBalance !== undefined) {
                this.userInfo.balance = response.data.accountBalance;
                // 同时更新到store中
                // this.$store.commit('SET_BALANCE', response.data.accountBalance);
              }

              // 更新统计数据
              if (response.data.totalChargingCapacity !== undefined) {
                this.statistics.totalCharged = response.data.totalChargingCapacity;
              }
              if (response.data.totalChargingCount !== undefined) {
                this.statistics.chargeCount = response.data.totalChargingCount;
              }
              if (response.data.totalConsumption !== undefined) {
                this.statistics.totalCost = response.data.totalConsumption;
              }

              // 将更新后的统计数据保存到缓存
              uni.setStorageSync('chargingStatistics', this.statistics);
            }
          }).catch(error => {
            console.error('获取用户余额和统计数据失败:', error);
            // 即使获取失败，也继续使用本地缓存的数据
          });
        } else {
          console.warn('未找到用户ID，无法获取统计数据');
        }
      } catch (error) {
        console.error('加载用户信息时出错:', error);
      }
    },

    /**
     * 自动处理充电枪连接
     */
    handleAutomaticGunConnection() {
      this.connectionStatus = 'connected';
      this.selectMode('full')
      uni.showToast({ title: '充电枪已连接', icon: 'success' });
    },


    /**
     * 首次进入系统页面，检查是否有未完成的充电记录
     */
    async checkInitialChargingRecord() {
      try {
        // 登录状态检查

        if (!this.isLogin) {
          return;
        }

        // 使用微信登录API获取用户信息
        wx.login({
          success: async (wxRes) => {
            if (wxRes.code) {
              try {
                const loginRes = await wxLoginApi(wxRes.code);
                if (loginRes && loginRes.code === 200 && loginRes.data) {

                  console.log(loginRes, "------------------------", this.userInfo)
                  // 更新store中的用户信息和余额
                  this.$store.commit('SET_LOGIN', {
                    isLogin: true,
                    userId: loginRes.data.id || this.userInfo.userId,
                    userName: loginRes.data.wxNickName || this.userInfo.userName,
                    mobile_phone: loginRes.data.mobile_phone || this.userInfo.mobile_phone,
                    balance: loginRes.data.accountBalance || this.userInfo.balance,
                    avatarUrl: loginRes.data.wxAvaterUrl ? `https://iems.neiic.com${loginRes.data.wxAvaterUrl}` : this.userInfo.avatar
                  });
                  console.log('用户信息更新成功:', this.userInfo);
                }
              } catch (e) {
                console.error('获取用户信息失败:', e);
                // 可以选择静默失败，不影响用户体验
              }
            }
          },
          fail: (err) => {
            console.error('获取微信登录码失败:', err);
            // 静默失败，不影响用户体验
          }
        });
      } catch (error) {
        console.error('获取首次充电记录失败:', error);
        // 发生错误时，不影响用户体验，保持在扫码界面
      }
    },


    // 处理充电记录数据并初始化相关对象
    handleChargingRecordAndInitializeStation(chargingRecord, t3003Energy, consumptionElectricityPrices) {
      try {

        // 构造并初始化scannedPileInfo对象
        const updatedPileInfo = {
          qrId: chargingRecord.pileId.toString(),
          // price: this.currentPrice, // 示例价格，实际应从接口获取
          chargingPile: {
            qrId: chargingRecord.pileId.toString(),
            pileName: chargingRecord.pileName,
            pileNo: chargingRecord.pileNo,
            barCode: chargingRecord.barCode,
            typeCode: chargingRecord.typeCode,
            address: chargingRecord.address,
            deviceId: chargingRecord.pileId.toString(),
            locationDesc: "示例位置" // 实际应从接口获取
          },
          consumptionElectricityPrices: consumptionElectricityPrices,
          type: 'DEFAULT',
          name: chargingRecord.pileName,
          timestamp: new Date().toISOString(),
          pileNumber: chargingRecord.pileNo || chargingRecord.pileId.toString(),
          stationName: chargingRecord.pileName,
          location: "示例位置"
        };
        this.$store.commit('$uStore', { name: 'scannedPileInfo', value: updatedPileInfo });
        // 初始化Socket连接
        this.initSocketAfterGetStation();

        // 根据orderType设置放电模式
        this.isDischargeMode = chargingRecord.orderType === 1;

        if (consumptionElectricityPrices && Array.isArray(consumptionElectricityPrices)) {
          this.updateCurrentPriceByTime();
        }



        // 处理设备实时数据
        if (t3003Energy) {
          // const t3003Energy = chargeRes.data.t3003Energy;
          console.log('获取到设备实时数据:', t3003Energy);

          // 处理充电剩余时间，将秒数转换为HH:MM:SS格式
          let remainingTime = "--:--:--";
          if (t3003Energy.chargingRemainingTime) {
            const seconds = parseInt(t3003Energy.chargingRemainingTime);
            if (!isNaN(seconds)) {
              const hours = Math.floor(seconds / 3600);
              const minutes = Math.floor((seconds % 3600) / 60);
              const secs = seconds % 60;
              remainingTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
            }
          }
          // 同时更新chargingData
          this.chargingData = {
            ...this.chargingData,
            voltage: t3003Energy.dcVoltage || 0,
            current: t3003Energy.dcCurrent || 0,
            powerValue: t3003Energy.dcPower ? (t3003Energy.dcPower / 1000) : 0,
            power: t3003Energy.dcChargingAmount || 0,
            remainingDuration: remainingTime,
            cost: chargingRecord.totalCost,
            totalCost: chargingRecord.totalCost,
          };

          // this.chargingData.cost = (this.chargingData.powerValue * this.currentPrice),
          //   this.chargingData.totalCost = (this.chargingData.powerValue * this.currentPrice)

          // 更新连接状态和充电状态
          this.connectorStatus = t3003Energy.connectorStatusGunHeadStatus || 0;
          this.workStatus = t3003Energy.workingStatus

          // 如果工作状态是4（充电中），更新充电状态
          if (this.workStatus === 4) {
            this.isCharging = true;
            this.connectionStatus = 'connected';
            this.currentStep = 2;
          }

          console.log('更新充电数据:', this.connectorStatus, this.currentPrice, this.workStatus, this.chargingData);
        }

        // 跳转到充电中页面

        const checkConnectorStatus = () => {
          console.log(this.connectorStatus, this.deviceLists[0].energyData, "-----")
          this.currentStep = 2;
          this.connectionStatus = 'connected';
          this.isCharging = true;

          // 尝试恢复倒计时状态，不依赖初始isCharging值
          this.restoreCountdownFromSession();

          // 如果正在充电且已成功恢复剩余秒数，则启动定时器
          if ((this.isCharging || this.chargingData?.status === 'charging') && this.remainingSeconds > 0 && this.chargingData.powerValue > 0 && this.chargingData.voltage > 0) {
            this.startCountdownTimer();
            console.log('页面刷新后启动倒计时定时器，剩余秒数:', this.remainingSeconds);
          }


          console.log('已成功跳转到充电中页面');
        };

        checkConnectorStatus();
      } catch (error) {
        console.error('处理充电记录和初始化stationInfo时发生错误:', error);
      }
    },

    /**
     * 新增：获取充电桩信息后初始化Socket
     */
    initSocketAfterGetStation() {
      console.log(this.scannedPileInfo, this.currentPrice, this.currentStep, this.isCharging, "--------------")
      // 仅当有充电桩信息时，才传入设备ID初始化Socket
      const deviceConfig = this.scannedPileInfo.chargingPile
        ? [{
          id: this.scannedPileInfo.chargingPile.qrId,
          name: this.scannedPileInfo.chargingPile.pileName,
          barCode: this.scannedPileInfo.chargingPile.barCode,
          typeCode: this.scannedPileInfo.chargingPile.typeCode,
          address: this.scannedPileInfo.chargingPile.address,
          deviceId: this.scannedPileInfo.chargingPile.deviceId
        }]
        : [];

      // 初始化Socket服务并获取设备列表

      // 检查deviceLists中是否已包含相同barCode、deviceType和address的设备
      const deviceToAdd = deviceConfig[0];
      let deviceExists = false;

      // 使用参数获取指定设备
      if (deviceToAdd) {
        const existingDevice = this.realTimeService.getDeviceList(
          deviceToAdd.barCode,
          deviceToAdd.address,
          deviceToAdd.typeCode
        );
        deviceExists = !!existingDevice;
        console.log(deviceExists, 'deviceExists', existingDevice);

        // 只有当设备不存在时才初始化
        if (!deviceExists) {
          this.realTimeService.initDeviceList(deviceConfig);
          // 初始化后使用参数获取指定设备
          const initializedDevice = this.realTimeService.getDeviceList(
            deviceToAdd.barCode,
            deviceToAdd.address,
            deviceToAdd.typeCode
          );
          this.deviceLists = initializedDevice ? [initializedDevice] : [];
        } else {
          console.log('设备已存在，跳过初始化:', deviceToAdd.barCode);
          this.realTimeService.bindDevicesRealtimeData(deviceToAdd.barCode);
          // 设备已存在，直接使用现有设备
          this.deviceLists = [existingDevice];
        }
      } else {
        // 没有设备配置时获取完整列表
        // this.deviceLists = this.realTimeService.getDeviceList();
      }
      console.log(this.deviceLists, 'this.deviceLists')
      // 若已处于充电中，启动数据更新定时器
      if (this.isCharging) {
        this.updateChargingDataFromRealDevice();
      }
    },

    /**
     * 核心函数：基于设备上报的energyData同步页面所有状态
     * @param {Object} energyData - 设备实时上报的energyData
     */
    syncPageStatusByEnergyData(energyData) {
      // 新增：无充电桩信息时，直接返回
      if (!this.scannedPileInfo?.qrId) {
        console.warn('无充电桩信息，无法同步充电状态');
        return;
      }


      const hasValidData = this.deviceLists &&
        this.deviceLists.length > 0 &&
        this.deviceLists[0].energyData;

      if (!hasValidData) {
        console.log("无效的设备数据");
        return;
      }

      // const connectorStatus = this.deviceLists[0].energyData.connectorStatus;
      // console.log("充电枪状态", connectorStatus, new Date());

      // 当充电枪状态为4时，调用结算功能
      if (this.connectorStatus === 4) {
        console.log("充电枪状态为4，判断为结束");
        this.handleSettlement();
        return;
      }

      // 检查energyData有效性
      if (!energyData || energyData.workStatus === undefined || energyData.workStatus === '--') {
        console.warn('无效的设备数据，无法同步状态', energyData);
        return;
      }

      // 确保workStatus是数字类型
      const workStatus = parseInt(energyData.workStatus);
      // 如果转换失败，直接返回
      if (isNaN(workStatus)) {
        console.warn('无法将workStatus转换为数字', energyData.workStatus);
        return;
      }

      // 状态锁：防止同一状态重复处理
      if (this.statusLock) return;
      this.statusLock = true;

      try {
        // 增加对connectorStatus的检查
        if (this.deviceLists && this.deviceLists.length > 0 && this.deviceLists[0].energyData) {
          const connectorStatus = this.connectorStatus;

          // 当处于等待插枪状态且connectorStatus变为2且workStatus为0时，自动处理连接
          if (this.currentStep === 2 && this.connectionStatus === 'insert-gun' && connectorStatus === 2 && this.workStatus === 0) {
            this.handleAutomaticGunConnection();
          }

          // 充电中且充电枪断开（connectorStatus≠2），触发中断弹窗
          if (this.isCharging && connectorStatus !== 2) {

            console.log(this.isCharging, connectorStatus, this.deviceLists[0].energyData)
            this.showChargingErrorPopupFn(
              "charge_interrupt",
              "充电枪已断开，已暂停充电，请重新插枪"
            );
          }
        }

        // 同步基础充电数据
        this.syncChargingData(energyData);

        // 根据workStatus同步步骤和核心UI状态
        const startChargeCmd = energyData.startChargeCmd;


        switch (workStatus) {
          // 状态4：充电中→步骤2+充电UI+实时更新数据
          case 4:

            if (this.currentStep == 3) break;
            if (!this.startChargingTime) {
              getNowChargingRecordByUserId(this.userInfo.userId).then(chargeRes => {
                console.log('获取当前充电记录', chargeRes)
                if (chargeRes && chargeRes.status === 200 && chargeRes.data && chargeRes.data.chargingRecord && chargeRes.data.chargingRecord.endTime === '') {
                  console.log('获取当前充电记录成功:', chargeRes.data);
                  // 根据orderType设置放电模式
                  this.isDischargeMode = chargeRes.data.chargingRecord.orderType === 1;
                  this.chargingData = {
                    ...this.chargingData,
                    chargedKwh: chargeRes.data.chargedKwh || this.chargingData.power,
                    duration: this.formatDurationInMinutes(chargeRes.data.durationMinute || 0, chargeRes.data.durationSecond || 0) || this.chargingData.duration,
                    durationMinute: chargeRes.data.durationMinute || 0,
                    durationSecond: chargeRes.data.durationSecond || 0,
                    totalCost: chargeRes.data.totalCost || this.chargingData.totalCost,
                    recordId: chargeRes.data.id
                  };
                  this.currentStep = 2;
                  this.connectionStatus = 'connected';
                  this.isCharging = true;
                  this.startChargingTime = chargeRes.data.startTime ? new Date(chargeRes.data.startTime).getTime() : Date.now();
                  // 启动充电时长更新定时器
                  this.startDurationUpdateTimer();
                  this.$store.dispatch('device/setUnpaidChargingRecord', this.chargingData);
                }
              }).catch(error => {
                console.error('获取当前充电记录失败:', error);
              });
              if (this.chargingData.powerValue > 0 && this.chargingData.voltage > 0) {
                this.startCountdownTimer();
              }
            }
            this.updateChargingDataFromRealDevice();

            // 启动倒计时定时器

            break;

          // 状态14：放电中→步骤2+放电UI+实时更新数据
          case 14:

            if (this.currentStep == 3) break;
            if (!this.startChargingTime) {
              getNowChargingRecordByUserId(this.userInfo.userId).then(chargeRes => {
                console.log('获取当前放电记录', chargeRes)
                if (chargeRes && chargeRes.status === 200 && chargeRes.data && chargeRes.data.chargingRecord && chargeRes.data.chargingRecord.endTime === '') {
                  console.log('获取当前放电记录成功:', chargeRes.data);
                  // 根据orderType设置放电模式
                  this.isDischargeMode = chargeRes.data.chargingRecord.orderType === 1;
                  this.chargingData = {
                    ...this.chargingData,
                    chargedKwh: chargeRes.data.chargedKwh || this.chargingData.power,
                    duration: this.formatDurationInMinutes(chargeRes.data.durationMinute || 0, chargeRes.data.durationSecond || 0) || this.chargingData.duration,
                    durationMinute: chargeRes.data.durationMinute || 0,
                    durationSecond: chargeRes.data.durationSecond || 0,
                    totalCost: chargeRes.data.totalCost || this.chargingData.totalCost,
                    recordId: chargeRes.data.id
                  };
                  this.currentStep = 2;
                  this.connectionStatus = 'connected';
                  this.isCharging = true;
                  this.startChargingTime = chargeRes.data.startTime ? new Date(chargeRes.data.startTime).getTime() : Date.now();
                  // 启动放电时长更新定时器
                  this.startDurationUpdateTimer();
                  this.$store.dispatch('device/setUnpaidChargingRecord', this.chargingData);
                }
              }).catch(error => {
                console.error('获取当前放电记录失败:', error);
              });
              if (this.chargingData.powerValue > 0 && this.chargingData.voltage > 0) {
                this.startCountdownTimer();
              }
            }
            this.updateChargingDataFromRealDevice();

            // 启动倒计时定时器

            break;

          // 状态5：正常结束充电→步骤3+结算UI
          case 5:
            console.log("状态5", energyData)
            // return
            if (this.isCharging && this.currentStep === 2) {
              this.stopCharging();
            }
            break;

          // 状态15：正常结束放电→步骤3+结算UI
          case 15:
            console.log("状态15", energyData)
            if (this.isCharging && this.currentStep === 2) {
              this.stopCharging();
            }
            break;

          // 状态0-3：充电准备中→步骤2+待充电UI
          case 0:
          case 1:
          case 2:
          case 3:
            // 记录当前状态
            console.log(this.lastWorkStatus, workStatus, this.deviceLists, this.connectorStatus, "状态变化this.lastWorkStatus");

            // 只有在currentStep为2且isCharging为true时才进行状态监测
            if (this.currentStep === 2 && this.isCharging) {
              // 检查状态是否长时间未变化
              if (this.lastWorkStatus === workStatus) {
                this.workStatusStableCount++;
                console.log(`状态${workStatus}已持续${this.workStatusStableCount}次检测`);

                // 如果状态稳定时间超过阈值，认为异常
                if (this.workStatusStableCount * 1000 > this.maxStableStatusTime) { // 假设每10秒检测一次
                  console.error(`状态${workStatus}长时间未变化，认为异常`);
                  this.showChargingErrorPopupFn(
                    "device_error",
                    `充电桩状态长时间未变化（状态${workStatus}），请检查设备状况，已暂停充电`
                  );
                  // 清除定时器
                  if (this.workStatusCheckTimer) {
                    clearTimeout(this.workStatusCheckTimer);
                    this.workStatusCheckTimer = null;
                  }
                  return;
                }
              } else {
                console.log(`状2222态${workStatus}：${workStatus === 1 ? '低压辅助上电' : workStatus === 2 ? '充电握手' : '充电参数配置'}`);
                // 状态变化，重置计数器
                this.lastWorkStatus = workStatus;
                this.workStatusStableCount = 1;
              }
            } else {
              // 不在监测条件内时，清除定时器
              if (this.workStatusCheckTimer) {
                clearTimeout(this.workStatusCheckTimer);
                this.workStatusCheckTimer = null;
              }
            }
            break;

          // 状态10-13：放电准备中→步骤2+待放电UI
          case 10:
          case 11:
          case 12:
          case 13:
            // 记录当前状态
            console.log(this.lastWorkStatus, workStatus, this.deviceLists, this.connectorStatus, "状态变化this.lastWorkStatus");

            // 只有在currentStep为2且isCharging为true时才进行状态监测
            if (this.currentStep === 2 && this.isCharging) {
              // 检查状态是否长时间未变化
              if (this.lastWorkStatus === workStatus) {
                this.workStatusStableCount++;
                console.log(`状态${workStatus}已持续${this.workStatusStableCount}次检测`);

                // 如果状态稳定时间超过阈值，认为异常
                if (this.workStatusStableCount * 1000 > this.maxStableStatusTime) { // 假设每10秒检测一次
                  console.error(`状态${workStatus}长时间未变化，认为异常`);
                  this.showChargingErrorPopupFn(
                    "device_error",
                    `充电桩状态长时间未变化（状态${workStatus}），请检查设备状况，已暂停放电`
                  );
                  // 清除定时器
                  if (this.workStatusCheckTimer) {
                    clearTimeout(this.workStatusCheckTimer);
                    this.workStatusCheckTimer = null;
                  }
                  return;
                }
              } else {
                console.log(`状2222态${workStatus}：${workStatus === 11 ? '低压辅助上电' : workStatus === 12 ? '放电握手' : '放电参数配置'}`);
                // 状态变化，重置计数器
                this.lastWorkStatus = workStatus;
                this.workStatusStableCount = 1;
              }
            } else {
              // 不在监测条件内时，清除定时器
              if (this.workStatusCheckTimer) {
                clearTimeout(this.workStatusCheckTimer);
                this.workStatusCheckTimer = null;
              }
            }
            break;

          // 状态0：待机→仅在当前不是充电状态时才重置
          // case 0:
          //   console.log('状态0：待机', this.currentStep, this.isCharging);
          //   break;

          // 状态6/7：超时/中断→保持在步骤2，设置为非充电状态
          case 6:
            console.log('状态6：通讯超时');
            this.showChargingErrorPopupFn("network_error", "处理设备数据失败，请重试");
            break;
          case 7:
            console.log('状态7：充电中断要求');
            this.showChargingErrorPopupFn("charge_interrupt", "处理设备数据失败，请重试");
            break;

          // 状态16/17：放电超时/中断→保持在步骤2，设置为非充电状态
          case 16:
            console.log('状态16：通讯超时');
            this.showChargingErrorPopupFn("network_error", "处理设备数据失败，请重试");
            break;
          case 17:
            console.log('状态17：放电中断要求');
            this.showChargingErrorPopupFn("charge_interrupt", "处理设备数据失败，请重试");
            break;

          // 状态8：充电错误→保持在步骤2，设置为非充电状态
          case 8:
            this.showChargingErrorPopupFn(
              "device_error",
              `充电桩内部故障（错误码：8），已暂停充电，当前充电度数：${energyData.dcChargeAmount || 0}kWh`
            );
            console.log('状态8：充电错误阶段');
            break;

          // 状态18：放电错误→保持在步骤2，设置为非充电状态
          case 18:
            this.showChargingErrorPopupFn(
              "device_error",
              `充电桩内部故障（错误码：18），已暂停放电，当前放电度数：${energyData.dcChargeAmount || 0}kWh`
            );
            console.log('状态18：放电错误阶段');
            break;

          // 未知状态：不自动重置，仅显示提示
          default:
            if (this.currentStep !== 1) {
              uni.showToast({
                title: `设备状态更新（${workStatus}）`,
                icon: 'none',
                duration: 1000
              });
            }
            break;
        }
      } catch (error) {
        console.error('处理设备状态出错:', error);
        // this.showChargingErrorPopupFn("network_error", "处理设备数据失败，请重试");
        // this.currentStep = 2;
      } finally {
        // 释放状态锁
        setTimeout(() => {
          this.statusLock = false;
        }, 1000);
      }
    },

    // 清除充电计时器的辅助方法
    clearChargingTimer() {
      if (this.chargingTimer) {
        clearInterval(this.chargingTimer);
        this.chargingTimer = null;
      }
      // 同时清除倒计时定时器
      if (this.countdownTimer) {
        clearInterval(this.countdownTimer);
        this.countdownTimer = null;
      }
    },

    // 重置页面状态，用于其他用户占用充电桩时
    resetPageState() {
      // 清除所有定时器
      this.clearChargingTimer();
      // 显示提示信息
      uni.showToast({
        title: '该充电桩已被其他用户使用',
        icon: 'none',
        duration: 2000
      });
      this.resetProcess()

    },



    /**
     * 处理结算逻辑
     * 1. 清除充电定时器
     * 2. 注销设备监听
     * 3. 获取充电记录和用户余额
     * 4. 跳转到结算页面
     */
    handleSettlement() {
      console.log('处理结算逻辑------------------------------------------------------------------------');
      this.clearChargingTimer();
      this.loadChargingRecord();
    },

    /**
     * 开始充电时长更新定时器
     */
    startDurationUpdateTimer() {
      if (this.durationUpdateTimer) return;

      // 立即更新一次
      this.chargingData.duration = this.calculateChargingDuration();

      // 每秒更新一次充电时长
      this.durationUpdateTimer = setInterval(() => {
        this.chargingData.duration = this.calculateChargingDuration();
      }, 1000);
    },

    /**
     * 停止充电时长更新定时器
     */
    stopDurationUpdateTimer() {
      if (this.durationUpdateTimer) {
        clearInterval(this.durationUpdateTimer);
        this.durationUpdateTimer = null;
      }
    },

    // 启动倒计时定时器
    startCountdownTimer() {
      console.log('启动倒计时定时器-------------------------');
      // 先清除可能存在的定时器
      if (this.countdownTimer) {
        clearInterval(this.countdownTimer);
      }

      // 记录倒计时开始时间
      this.countdownStartTime = Date.now();

      // 设置每秒更新一次的定时器
      this.countdownTimer = setInterval(() => {
        // 检查是否应该继续倒计时：
        // 1. 充电中状态，或者
        // 2. 已发送开始充电指令，或者
        // 3. 剩余秒数大于0且有充电参数
        if (this.isCharging || this.isStartCommandSent || (this.remainingSeconds > 0 && this.currentChargeParams)) {
          // 获取当前充电模式
          const chargeParams = this.currentChargeParams || {};
          const selectedMode = chargeParams.selectedMode || this.selectedMode;

          // 对于非充满模式，每秒递减剩余秒数
          // 充满模式完全依赖设备返回的剩余时间，不进行本地递减
          if (selectedMode !== 'full' && this.remainingSeconds > 0) {
            this.remainingSeconds--;
            // console.log('非充满模式 - 本地递减剩余秒数:', this.remainingSeconds);
          }

          // 更新显示
          this.updateCountdownDisplay();

          // 检查剩余秒数是否为0，用于触发自动停止充电
          if (this.remainingSeconds <= 0) {
            // 倒计时结束，清除定时器
            clearInterval(this.countdownTimer);
            this.countdownTimer = null;

            // 直接停止充电
            this.autoStopCharging();
          }

          // 检查设备返回的剩余时长是否为00:00:00或0，用于触发自动停止充电
          if (this.deviceLists && this.deviceLists[0] && this.deviceLists[0].energyData) {
            const remainingDuration = this.deviceLists[0].energyData.remainingDuration;
            if (remainingDuration === '00:00:00' || remainingDuration === 0) {
              // 倒计时结束，清除定时器
              clearInterval(this.countdownTimer);
              this.countdownTimer = null;

              // 直接停止充电
              this.autoStopCharging();
            }
          }
        } else {
          // 充电已停止，清除定时器
          clearInterval(this.countdownTimer);
          this.countdownTimer = null;
        }
      }, 1000);
    },

    // 计算并恢复剩余倒计时（用于页面刷新后恢复状态）
    restoreCountdownFromSession() {
      try {
        console.log('尝试恢复倒计时状态，当前充电状态:', this.isCharging, '，是否有开始时间:', !!this.startChargingTime);

        // 放宽条件，只要有有效的startChargingTime就尝试恢复，不完全依赖isCharging
        if (this.startChargingTime) {
          // 计算已经过去的充电时间（秒）


          // 获取关键参数
          const realTimePower = (parseFloat(this.chargingData.powerValue) ||
            parseFloat(this.scannedPileInfo?.chargingPile?.ratedPower) || 0) || parseFloat(this.scannedPileInfo?.chargingPile?.ratedPower); // 实时功率(kW)
          console.log('计算使用的功率:', realTimePower, 'kW');

          // 只有在有有效功率时才尝试恢复倒计时
          if (realTimePower > 0) {
            const currentPrice = parseFloat(this.currentPrice) || 1; // 电价(元/度)
            const currentChargeAmount = parseFloat(this.chargingData.power) || 0; // 已充电量(kWh)
            // console.log('当前电价:', currentPrice, '元/度，已充电量:', currentChargeAmount, 'kWh', this.chargingData.power);

            // 获取充电参数 - 优化获取逻辑，确保能可靠地从本地存储中恢复
            let chargeParams = this.currentChargeParams || {};
            let chargingModeFound = false;

            // 更健壮的充电参数获取逻辑
            try {
              // 1. 首先尝试获取完整的充电参数
              const savedChargeParams = uni.getStorageSync('savedChargeParams');
              if (savedChargeParams && savedChargeParams.selectedMode) {
                // console.log('从存储中恢复完整充电参数:', savedChargeParams);
                chargeParams = { ...chargeParams, ...savedChargeParams };
                chargingModeFound = true;
              }

              // 2. 如果没有完整参数，则尝试只获取充电模式
              if (!chargingModeFound) {
                const savedChargingMode = uni.getStorageSync('savedChargingMode');
                if (savedChargingMode) {
                  // console.log('从存储中恢复充电模式:', savedChargingMode);
                  chargeParams = { ...chargeParams, selectedMode: savedChargingMode };
                  chargingModeFound = true;
                }
              }

              // 3. 最后检查this.selectedMode
              if (!chargingModeFound && this.selectedMode) {
                console.log('使用组件中的selectedMode:', this.selectedMode);
                chargeParams = { ...chargeParams, selectedMode: this.selectedMode };
                chargingModeFound = true;
              }

              if (!chargingModeFound) {
                console.warn('未能找到有效的充电模式');
              }
            } catch (error) {
              console.error('从存储获取充电参数失败:', error);
            }

            const chargeMode = chargeParams.selectedMode || this.selectedMode;
            // 重要：将恢复的充电模式更新到组件状态中，确保费用模式正确识别
            if (chargeParams.selectedMode) {
              this.selectedMode = chargeParams.selectedMode;
              console.log('已恢复充电模式到组件状态:', this.selectedMode);
            }

            // 计算目标充电量(kWh) - 与calculateRemainingDuration方法保持一致
            let targetEnergy = 0;

            if (chargeMode?.includes('coins')) {
              const chargeMoney = chargeParams.chargeMoney || parseInt(chargeMode.replace('coins', ''));
              if (chargeMoney > 0 && currentPrice > 0) {
                targetEnergy = chargeMoney / currentPrice;
              }
            } else if (chargeMode === 'custom') {
              const chargeMoney = chargeParams.chargeMoney || this.customMoney;
              const chargeAmount = chargeParams.chargeAmount || this.customAmount;
              const chargeMinute = chargeParams.chargeMinute || this.customMinutes;

              if (chargeMinute > 0) {
                // 自定义分钟模式：计算已经过去的时间，然后从总时长中减去
                const elapsedSeconds = Math.floor((Date.now() - this.startChargingTime) / 1000);
                const totalSeconds = chargeMinute * 60;
                const remainingSeconds = Math.max(0, totalSeconds - elapsedSeconds);

                // 直接更新剩余秒数
                this.remainingSeconds = remainingSeconds;

                console.log('刷新后恢复自定义分钟模式倒计时:', remainingSeconds, '秒，总时长:', totalSeconds, '秒，已过:', elapsedSeconds, '秒');

                // 确保倒计时定时器启动
                if (!this.countdownTimer && this.chargingData.powerValue > 0 && this.chargingData.voltage > 0) {
                  this.startCountdownTimer();
                  console.log('刷新后启动自定义分钟模式倒计时定时器');
                }

                // 直接返回，不再执行后续的功率计算
                return;
              } else if (chargeMoney > 0 && currentPrice > 0) {
                targetEnergy = chargeMoney / currentPrice;
              } else if (chargeAmount > 0) {
                targetEnergy = chargeAmount;
              }
            }

            // 计算剩余需充电量
            const remainingEnergy = Math.max(0, targetEnergy - currentChargeAmount);

            // 计算预计剩余秒数 - 只有当功率大于0时才计算
            if (remainingEnergy > 0 && realTimePower > 0) {
              // 基于当前已充电量重新计算剩余秒数
              const calculatedRemainingSeconds = Math.ceil((remainingEnergy / realTimePower) * 3600);

              // 更新剩余秒数
              this.remainingSeconds = calculatedRemainingSeconds;

              console.log('刷新后恢复倒计时:', calculatedRemainingSeconds, '秒');
            } else {
              console.log('功率为0或无剩余充电量，不计算剩余时长');
            }
          }
        }
      } catch (error) {
        console.error('恢复倒计时状态出错:', error);
      }
    },

    // 更新倒计时显示
    updateCountdownDisplay() {
      // 获取当前充电模式
      const chargeParams = this.currentChargeParams || {};
      const selectedMode = chargeParams.selectedMode || this.selectedMode;

      // 充满模式完全依赖设备返回的剩余时长
      if (selectedMode === 'full') {
        if (this.deviceLists && this.deviceLists[0] && this.deviceLists[0].energyData && this.deviceLists[0].energyData.remainingDuration) {
          const deviceRemainingDuration = this.deviceLists[0].energyData.remainingDuration;
          if (deviceRemainingDuration !== '--' && deviceRemainingDuration !== '--:--:--') {
            // 直接使用设备返回的剩余时长，不再本地计算
            this.chargingData.remainingDuration = deviceRemainingDuration;
            // console.log('充满模式 - 使用设备返回的剩余时长:', deviceRemainingDuration);
            return;
          }
        }
        // 如果设备没有返回有效剩余时长，显示默认值
        this.chargingData.remainingDuration = '--:--:--';
        return;
      }

      // 其他模式使用本地计算
      const format = (num) => {
        if (num === undefined || num === null) return '00';
        return String(num).padStart(2, '0');
      };

      // 确保即使remainingSeconds为0或负数也能正确格式化显示
      const currentRemainingSeconds = Math.max(0, this.remainingSeconds || 0);
      const hours = format(Math.floor(currentRemainingSeconds / 3600));
      const mins = format(Math.floor((currentRemainingSeconds % 3600) / 60));
      const secs = format(currentRemainingSeconds % 60);

      // 直接更新chargingData.remainingDuration以实时显示倒计时
      this.chargingData.remainingDuration = `${hours}:${mins}:${secs}`;
    },

    // 自动停止充电方法（避免重复调用）
    autoStopCharging() {
      // 确保只在充电状态且未正在停止时调用
      // 增加功率和电压大于0的检查，以及金额接近模式的特殊处理
      const realPower = parseFloat(this.chargingData.powerValue) || 0;
      const realVoltage = parseFloat(this.chargingData.voltage) || 0;
      const isPowerPositive = realPower > 0;
      const isVoltagePositive = realVoltage > 0;

      // 功率或电压为0时，不执行自动停止逻辑
      if (!isPowerPositive || !isVoltagePositive) {
        return;
      }

      // 获取充电参数和选择模式
      const chargeParams = this.currentChargeParams || {};
      const selectedMode = chargeParams.selectedMode || this.selectedMode;

      // 判断是否为费用接近模式（基于金额的充电模式）
      const isCostBasedMode = selectedMode?.includes('coins') || (selectedMode === 'custom' && chargeParams.chargeMoney);

      // 检查电池是否充满（SOC >= 100%）
      const isBatteryFull = parseFloat(this.batteryLevel) >= 100;

      // 检查费用是否达到设定值（适用于费用接近模式）
      let isCostReached = false;
      if (isCostBasedMode && this.chargingData) {
        let targetMoney = 0;

        // 获取目标充电金额
        if (selectedMode?.includes('coins')) {
          targetMoney = parseInt(selectedMode.replace('coins', ''));
        } else if (selectedMode === 'custom' && chargeParams.chargeMoney) {
          targetMoney = chargeParams.chargeMoney;
        }

        // 使用实际费用数据
        const currentCost = parseFloat(this.chargingData.cost) || 0;

        // console.log(targetMoney, currentCost, this.chargingData.power)

        // 如果已消耗金额达到或超过目标金额的99%，认为接近目标
        isCostReached = targetMoney > 0 && currentCost >= targetMoney * 0.99;

        // console.log(`费用接近检查 - 目标金额: ${targetMoney}, 当前费用: ${currentCost.toFixed(2)}, 是否已接近: ${isCostReached}`);
      }

      // 检查费用是否达到或超过余额
      let isBalanceReached = false;
      if (this.isLogin && this.userInfo && this.userInfo.balance !== undefined && this.chargingData) {
        const userBalance = parseFloat(this.userInfo.balance);
        const currentCost = parseFloat(this.chargingData.cost) || 0;

        // 如果当前费用达到或超过余额的99%，认为接近余额
        isBalanceReached = userBalance > 0 && currentCost >= userBalance * 0.99;

        if (isBalanceReached) {
          // console.log(`余额检查 - 用户余额: ${userBalance.toFixed(2)}, 当前费用: ${currentCost.toFixed(2)}, 已接近余额`);
        }
      }

      // 停止充电的条件：
      // 1. 电池已充满
      // 2. 费用模式下已达到或超过设定费用
      // 3. 费用达到或超过余额
      // 4. 非费用模式下倒计时结束
      // 直接使用组件中已有的remainingSeconds属性
      const isCountdownEnded = this.remainingSeconds <= 0;

      // 对于费用模式，当费用达到或超过目标金额或余额时停止
      // 移除isPowerPositive条件，确保即使功率为0，只要费用达到设定值，也会停止充电
      const shouldStop = (
        this.isCharging &&
        !this.isStoppingCharging &&
        (
          isBatteryFull ||
          (isCostBasedMode && isCostReached) ||
          isBalanceReached ||
          (!isCostBasedMode && isCountdownEnded)
        )
      );

      // console.log(`自动停止充电检查 - 充电状态:${this.isCharging}, 正在停止:${this.isStoppingCharging}, 功率:${realPower}, 电池已满:${isBatteryFull}, 费用模式:${isCostBasedMode}, 费用已达:${isCostBasedMode ? isCostReached : 'N/A'}, 余额已达:${isBalanceReached}, 倒计时结束:${!isCostBasedMode ? isCountdownEnded : 'N/A'}, 是否停止:${shouldStop}`);

      if (shouldStop) {
        if (isBatteryFull) {
          console.log('电池已充满(SOC >= 100%)，自动停止充电');
          this.stopCharging();
        } else if (isCostBasedMode && isCostReached) {
          console.log('费用已达到设定值，自动停止充电');
          this.stopCharging();
        } else if (isBalanceReached) {
          console.log('费用已达到或超过余额，自动停止充电');
          this.stopCharging();
        } else {
          console.log('非费用模式下倒计时结束，自动停止充电');
        }

      }
    },

    /**
     * 同步充电数据（从energyData提取实时数据更新到页面）
     * @param {Object} energyData - 设备实时上报的energyData
     */
    syncChargingData(energyData) {

      // console.log("-------------------------------", energyData)

      if (this.isStoppingCharging || (this.workStatus == 5 || this.workStatus == 15)) return

      // 只有充满模式才采用设备返回的remainingDuration
      const chargeParams = this.currentChargeParams || {};
      const selectedMode = chargeParams.selectedMode || this.selectedMode;
      if (selectedMode === 'full' && energyData.remainingDuration && energyData.remainingDuration !== '--' && energyData.remainingDuration !== '--:--:--') {
        const parts = energyData.remainingDuration.split(':');
        if (parts.length === 3) {
          const [hours, minutes, seconds] = parts.map(Number);
          this.remainingSeconds = hours * 3600 + minutes * 60 + seconds;
          // console.log('从设备获取剩余时长:', energyData.remainingDuration, '转换为秒数:', this.remainingSeconds);
        }
      } else if (selectedMode === 'custom') {
        // 自定义模式下，不更新this.remainingSeconds，保持本地计算的剩余时长
        // console.log('自定义模式，保持本地计算的剩余时长');
      }
      // 充电时长由定时器自动更新，不再在这里计算
      if (energyData.connectorStatus == '--') return
      // 实时显示车辆剩余电量
      this.batteryLevel = energyData.batteryLevel !== undefined ? energyData.batteryLevel : '--';
      // 处理充电度数
      const chargeAmount = energyData.dcChargeAmount !== '--' ? parseFloat(energyData.dcChargeAmount) : 0;
      // 处理充电功率
      const powerValue = energyData.dcPower !== '--' ? parseFloat(energyData.dcPower) : 0;

      // 优先使用设备返回的remainingDuration更新this.remainingSeconds


      // 更新页面充电数据，保留已有的remainingDuration
      // 对于自定义分钟模式，确保remainingDuration不被覆盖
      const chargeMinute = chargeParams.chargeMinute || this.customMinutes;

      // 构建更新后的充电数据
      const updatedChargingData = {
        ...this.chargingData,
        power: chargeAmount,
        voltage: energyData.dcVoltage !== '--' ? parseFloat(energyData.dcVoltage) : 0,
        current: energyData.dcCurrent !== '--' ? parseFloat(energyData.dcCurrent) : 0,
        powerValue: powerValue,
        cost: (chargeAmount * this.currentPrice),
        totalCost: (chargeAmount * this.currentPrice)
      };

      // 处理剩余时长
      if (selectedMode === 'full' && energyData.remainingDuration && energyData.remainingDuration !== '--' && energyData.remainingDuration !== '--:--:--') {
        // 充满模式：直接使用设备返回的剩余时长
        updatedChargingData.remainingDuration = energyData.remainingDuration;
      } else if (!(selectedMode === 'custom' && chargeMinute > 0)) {
        // 非自定义分钟模式：使用当前的remainingDuration（可能是本地计算或之前设备返回的值）
        updatedChargingData.remainingDuration = this.chargingData.remainingDuration;
      }

      // 更新充电数据
      this.chargingData = updatedChargingData;

      // 对于自定义分钟模式，确保倒计时定时器在运行
      if (selectedMode === 'custom' && chargeMinute > 0 && this.isCharging && this.remainingSeconds > 0 && !this.countdownTimer && this.chargingData.powerValue > 0 && this.chargingData.voltage > 0) {
        this.startCountdownTimer();
      }

      // 计算剩余时长（首次计算或实时功率显著变化时）
      this.calculateRemainingDuration();

      // 当功率变化时，更新预计充电时长
      if (powerValue > 0) {
        this.updateEstimatedDurations();
      }
    },
    /**
     * 根据充电模式和实时数据计算预计总时长并进行倒计时
     * @param {number} currentChargeAmount - 当前已充电量(kWh)
     * @param {number} realTimePower - 实时功率(kW)
     * @returns {string} 格式化后的剩余时长
     */
    /**
   * 计算充电时长（含已充电时长 + 预计剩余时长）
   * @returns {string} 格式化后的时长（已充电时长：HH:MM:SS | 预计总时长：HH小时MM分）
   */
    calculateRemainingDuration() {
      try {

        // 1. 计算已充电时长
        let chargedDuration = '00:00:00';
        if (this.startChargingTime) { // 放宽条件，只要有开始时间就计算已充电时长
          const seconds = Math.floor((Date.now() - this.startChargingTime) / 1000);
          const format = (num) => String(num || 0).padStart(2, '0');
          const hours = format(Math.floor(seconds / 3600));
          const mins = format(Math.floor((seconds % 3600) / 60));
          const secs = format(seconds % 60);
          chargedDuration = `${hours}:${mins}:${secs}`;
          // console.log('已充电时长:', chargedDuration);
        }



        // 3. 只有在充电状态下才进行完整的剩余时长计算
        // 增加更多充电停止的判断条件
        const isStopped =
          this.isStoppingCharging ||
          this.workStatus == 5 || this.workStatus == 15 ||
          this.currentStep == 3 || // 结算页面
          !this.isCharging ||
          this.chargingData?.status === 'stopped' ||
          this.chargingData?.status === 'completed';

        // 如果充电已停止，直接返回默认的--:--:--
        if (isStopped) {
          // 确保清除定时器
          if (this.countdownTimer) {
            clearInterval(this.countdownTimer);
            this.countdownTimer = null;
          }
          return '--:--:--';
        }

        // 先获取充电参数，避免使用未定义变量
        let chargeParams = this.currentChargeParams || {};
        let chargeMode = chargeParams.selectedMode || this.selectedMode;

        const hasValidStartTime = this.startChargingTime && typeof this.startChargingTime === 'number';
        const isActuallyCharging =
          this.isCharging &&
          (this.chargingData?.status === 'charging' ||
            this.chargingData?.status === 'connected');

        // 非充电状态下，直接返回默认的--:--:--
        // 但对于自定义分钟模式，放宽条件，只要isCharging为true即可
        const isCustomMinuteMode = chargeMode === 'custom' && (chargeParams.chargeMinute || this.customMinutes) > 0;
        if (!isActuallyCharging && !isCustomMinuteMode) {
          // 确保清除定时器
          if (this.countdownTimer) {
            clearInterval(this.countdownTimer);
            this.countdownTimer = null;
          }
          return '--:--:--';
        }

        // 4. 计算预计剩余时长 - 核心逻辑：金额 → 电量 → 时长
        // 重点优化：精确获取实时功率，确保计算准确性
        let realTimePower = 0;

        // 首先尝试从充电数据中获取实时功率
        const powerValue = parseFloat(this.chargingData.powerValue);

        // 对于自定义分钟模式，即使功率值为0，也要继续执行初始化逻辑
        if (powerValue <= 0 && !(chargeMode === 'custom' && (chargeParams.chargeMinute || this.customMinutes) > 0)) {
          return
        }

        realTimePower = powerValue > 0 ? powerValue : 0

        const currentPrice = parseFloat(this.currentPrice) || 1; // 电价(元/度)
        const currentChargeAmount = parseFloat(this.chargingData.power) || 0; // 已充电量(kWh)
        // console.log('当前电价:', currentPrice, '元/度，已充电量:', currentChargeAmount, 'kWh');

        // 更健壮的充电参数获取逻辑
        let chargingModeFound = false;

        try {
          // 1. 首先尝试获取完整的充电参数
          const savedChargeParams = uni.getStorageSync('savedChargeParams');
          if (savedChargeParams && savedChargeParams.selectedMode) {
            // console.log('从存储中恢复完整充电参数:', savedChargeParams);
            chargeParams = { ...chargeParams, ...savedChargeParams };
            chargingModeFound = true;
          }

          // 2. 如果没有完整参数，则尝试只获取充电模式
          if (!chargingModeFound) {
            const savedChargingMode = uni.getStorageSync('savedChargingMode');
            if (savedChargingMode) {
              // console.log('从存储中恢复充电模式:', savedChargingMode);
              chargeParams = { ...chargeParams, selectedMode: savedChargingMode };
              chargingModeFound = true;
            }
          }

          // 3. 最后检查this.selectedMode
          if (!chargingModeFound && this.selectedMode) {
            console.log('使用组件中的selectedMode:', this.selectedMode);
            chargeParams = { ...chargeParams, selectedMode: this.selectedMode };
            chargingModeFound = true;
          }
        } catch (error) {
          console.error('从存储获取充电参数失败:', error);
        }

        // 更新chargeMode，使用最新的chargeParams
        chargeMode = chargeParams.selectedMode || this.selectedMode;




        // 计算目标充电量(kWh)
        let targetEnergy = 0;

        // 金额模式 - 核心场景：金额 → 电量
        if (chargeMode?.includes('coins')) {
          // 从模式名或参数中获取充电金额
          const chargeMoney = chargeParams.chargeMoney || parseInt(chargeMode.replace('coins', ''));
          // console.log('coins模式充电金额:', chargeMoney);
          // 金额转换为电量：电量(kWh) = 金额(元) / 电价(元/度)
          if (chargeMoney > 0 && currentPrice > 0) {
            targetEnergy = chargeMoney / currentPrice;
            // console.log('计算目标电量:', targetEnergy, 'kWh');
          } else {
            // 如果无法计算，使用默认值
            // targetEnergy = 0.5; // 默认0.5kWh
            console.warn('无法计算目标电量，');
          }
        }
        // 充满模式
        else if (chargeMode === 'full') {
          // 充满模式下，完全依赖设备返回的remainingDuration进行倒计时
          // console.log('full模式 - 优先使用设备返回的remainingDuration');

          // 检查设备是否返回了有效的剩余时长
          if (this.deviceLists && this.deviceLists[0] && this.deviceLists[0].energyData && this.deviceLists[0].energyData.remainingDuration) {
            const deviceRemainingDuration = this.deviceLists[0].energyData.remainingDuration;
            if (deviceRemainingDuration !== '--' && deviceRemainingDuration !== '--:--:--') {
              // 直接使用设备返回的剩余时长，不再本地计算
              if (this.chargingData) {
                this.chargingData.remainingDuration = deviceRemainingDuration;
              }
              return deviceRemainingDuration;
            }
          }

          // 如果设备没有返回有效剩余时长，则使用本地计算的remainingSeconds
          const format = (num) => {
            if (num === undefined || num === null || isNaN(num)) return '00';
            return String(Math.floor(num)).padStart(2, '0');
          };
          const hours = format(Math.floor(this.remainingSeconds / 3600));
          const mins = format(Math.floor((this.remainingSeconds % 3600) / 60));
          const secs = format(this.remainingSeconds % 60);
          const countdownFormat = this.remainingSeconds > 0 ? `${hours}:${mins}:${secs}` : '--:--:--';

          // 更新chargingData.remainingDuration
          if (this.chargingData) {
            this.chargingData.remainingDuration = countdownFormat;
          }

          return countdownFormat;
        }
        // 自定义模式
        else if (chargeMode === 'custom') {
          const chargeMoney = chargeParams.chargeMoney || this.customMoney;
          const chargeAmount = chargeParams.chargeAmount || this.customAmount;
          const chargeMinute = chargeParams.chargeMinute || this.customMinutes;
          // console.log('custom模式参数 - 金额:', chargeMoney, ', 电量:', chargeAmount, ', 时长:', chargeMinute, '分钟');

          // 检查是否为自定义分钟模式
          if (chargeMinute > 0) {
            // 直接使用用户输入的分钟数，不依赖功率值
            // 仅在充电状态下打印日志
            if (isActuallyCharging) {
              console.log('custom分钟模式 - 使用用户输入的分钟数:', chargeMinute, '分钟');
            }
            // 在remainingSeconds初始化时设置为总秒数，然后由startCountdownTimer每秒递减
            if (this.remainingSeconds <= 0) {
              this.remainingSeconds = chargeMinute * 60;
              // 仅在充电状态下打印日志
              if (this.isCharging) {
                console.log('custom分钟模式 - 初始化剩余秒数:', this.remainingSeconds, '秒');
              }
            }

            // 跳过后续的功率计算，直接返回
            const format = (num) => {
              if (num === undefined || num === null || isNaN(num)) return '00';
              return String(Math.floor(num)).padStart(2, '0');
            };
            const hours = format(Math.floor(this.remainingSeconds / 3600));
            const mins = format(Math.floor((this.remainingSeconds % 3600) / 60));
            const secs = format(this.remainingSeconds % 60);
            const countdownFormat = this.remainingSeconds > 0 ? `${hours}:${mins}:${secs}` : '--:--:--';

            if (this.chargingData) {
              this.chargingData.remainingDuration = countdownFormat;
            }

            // 确保倒计时定时器在运行（修复自定义模式没有倒计时的问题）
            if (this.isCharging && this.remainingSeconds > 0 && !this.countdownTimer && this.chargingData.powerValue > 0 && this.chargingData.voltage > 0) {
              this.startCountdownTimer();
              console.log('custom分钟模式 - 启动倒计时定时器');
            }

            // 直接更新chargingData.remainingDuration，确保显示正确
            if (this.chargingData) {
              this.chargingData.remainingDuration = countdownFormat;
            }

            return countdownFormat;
          } else if (chargeMoney > 0 && currentPrice > 0) {
            // 自定义金额：金额 → 电量
            targetEnergy = chargeMoney / currentPrice;
          } else if (chargeAmount > 0) {
            // 直接指定电量
            targetEnergy = chargeAmount;
          }
          console.log('custom模式计算目标电量:', targetEnergy, 'kWh');

          // 如果目标电量仍为0，使用默认值确保倒计时正常工作
          if (targetEnergy <= 0) {
            targetEnergy = 0.5; // 默认0.5kWh
            console.warn('目标电量计算为0，使用默认值:', targetEnergy, 'kWh');
          }
        } else {
          // 金额模式如果无法计算目标电量，不使用默认值
          // 避免对充满模式造成影响
          if (targetEnergy <= 0) {
            console.warn('目标电量计算为0，不使用默认值');
          }
        }

        // 计算剩余需充电量
        const remainingEnergy = Math.max(0, targetEnergy - currentChargeAmount);
        // console.log('目标电量:', targetEnergy, 'kWh, 已充电量:', currentChargeAmount, 'kWh, 剩余电量:', remainingEnergy, 'kWh');

        // 预先声明变量，确保在整个函数作用域内可访问
        let calculatedRemainingSeconds = 0;

        // 重要改进：当已充电量达到或超过目标电量时，直接结束充电
        if (remainingEnergy === 0 && currentChargeAmount > 0) {
          console.log('已充电量达到或超过目标电量，启动自动结束充电', targetEnergy, remainingEnergy, currentChargeAmount);
          this.autoStopCharging();
          calculatedRemainingSeconds = 0;
        } else {
          // 计算剩余时长(秒数)：时长(秒) = 剩余电量(kWh) / 实时功率(kW) * 3600
          // 优化：确保基于实时功率的精确计算
          if (realTimePower > 0 && remainingEnergy > 0) {
            // 直接精确计算，确保计算准确性
            calculatedRemainingSeconds = Math.ceil((remainingEnergy / realTimePower) * 3600);
            // console.log('计算得到的剩余秒数:', calculatedRemainingSeconds, '秒, 计算公式: 剩余电量(', remainingEnergy, 'kWh) / 实时功率(', realTimePower, 'kW) * 3600');
          }

          // 确保计算出的秒数有合理的最小值（仅在还需要充电时使用）
          if (calculatedRemainingSeconds <= 0 && isActuallyCharging) {
            calculatedRemainingSeconds = 60; // 最小60秒
            console.log('计算秒数为0，设置最小剩余时间:', calculatedRemainingSeconds, '秒');
          }
        }

        // 优化剩余秒数更新逻辑，重点改进：
        // 1. 更精确的充电状态检测
        // 2. 实时功率变化时的剩余时长更新策略
        // 3. 确保页面刷新后能立即基于最新功率值更新

        // 重要改进：放宽条件，确保页面刷新后能立即基于最新功率值重新计算
        const shouldRecalculate = isActuallyCharging && calculatedRemainingSeconds > 0;
        const shouldInitialize = hasValidStartTime && this.remainingSeconds <= 0;

        // 功率变化显著时强制更新剩余时长
        let forceUpdate = false;
        if (this.lastUsedPower && Math.abs(this.lastUsedPower - realTimePower) > 3) { // 功率变化超过3kW时强制更新，减少跳变
          forceUpdate = true;
          console.log('实时功率变化显著（从', this.lastUsedPower, 'kW变为', realTimePower, 'kW），强制更新剩余时长');
        }

        // 记录当前使用的功率值，用于下次比较
        this.lastUsedPower = realTimePower;

        if (shouldRecalculate || shouldInitialize || forceUpdate) {
          // 如果已经有倒计时进行中且差值不大，保持现有倒计时
          if (this.remainingSeconds > 0 && calculatedRemainingSeconds > 0 && !forceUpdate) {
            const diffRatio = Math.abs(this.remainingSeconds - calculatedRemainingSeconds) / Math.max(this.remainingSeconds, calculatedRemainingSeconds);
            if (diffRatio < 0.5) { // 差值小于50%，保持现有倒计时，减少跳变
              // console.log('当前倒计时与计算值差异较小，保持现有倒计时:', this.remainingSeconds, '秒');
            } else {
              // 差值极大，更新为计算值
              this.remainingSeconds = calculatedRemainingSeconds;
              // console.log('更新剩余秒数为计算值:', this.remainingSeconds, '秒（差异:', (diffRatio * 100).toFixed(1), '%）');
            }
          } else if (this.remainingSeconds <= 0) {
            // 只有在剩余秒数为0时才使用计算值，否则保留设备返回的值
            this.remainingSeconds = calculatedRemainingSeconds;
            // console.log(forceUpdate ? '强制更新剩余秒数:' : '初始化剩余秒数:', this.remainingSeconds, '秒');
          }

          // 确保倒计时定时器在运行
          if ((isActuallyCharging || isCustomMinuteMode) && this.remainingSeconds > 0 && !this.countdownTimer && this.chargingData.powerValue > 0 && this.chargingData.voltage > 0) {
            this.startCountdownTimer();
            // console.log('启动倒计时定时器');
          }
        }

        // 格式化剩余时长为HH:MM:SS格式
        const format = (num) => {
          if (num === undefined || num === null || isNaN(num)) return '00';
          return String(Math.floor(num)).padStart(2, '0');
        };
        const hours = format(Math.floor(this.remainingSeconds / 3600));
        const mins = format(Math.floor((this.remainingSeconds % 3600) / 60));
        const secs = format(this.remainingSeconds % 60);
        const countdownFormat = this.remainingSeconds > 0 ? `${hours}:${mins}:${secs}` : '--:--:--';
        // 额外检查确保chargingData.remainingDuration也得到更新
        if (this.chargingData) {
          this.chargingData.remainingDuration = countdownFormat;
        }

        // 返回倒计时格式
        return countdownFormat;

      } catch (error) {
        console.error('充电时长计算异常:', error, '，尝试使用备用逻辑');
        try {
          // 异常时的备用逻辑
          if (this.remainingSeconds > 0) {
            const format = (num) => String(Math.floor(num || 0)).padStart(2, '0');
            const hours = format(Math.floor(this.remainingSeconds / 3600));
            const mins = format(Math.floor((this.remainingSeconds % 3600) / 60));
            const secs = format(this.remainingSeconds % 60);
            return `${hours}:${mins}:${secs}`;
          }
        } catch (backupError) {
          console.error('备用逻辑也失败:', backupError);
        }
        return '--:--:--'; // 异常时返回标准格式的--:--:--
      }
    },

    /**
     * 格式化数字为两位数
     * @param {number} num - 要格式化的数字
     * @returns {string} 格式化后的字符串
     */
    formatNumber(num) {
      if (num === undefined || num === null) return '00';
      return String(num).padStart(2, '0');
    },

    /**
     * 计算充电时长
     * @returns {string} 格式化后的时长（HH:MM:SS）
     */
    calculateChargingDuration() {
      // 优化：只要有有效充电开始时间就计算充电时长，不完全依赖isCharging状态
      if (!this.startChargingTime) return '--:--:--';
      try {
        const seconds = Math.floor((Date.now() - this.startChargingTime) / 1000);
        // 确保秒数不为负数
        if (seconds < 0) return '00:00:00';
        const hours = this.formatNumber(Math.floor(seconds / 3600));
        const mins = this.formatNumber(Math.floor((seconds % 3600) / 60));
        const secs = this.formatNumber(seconds % 60);
        return `${hours}:${mins}:${secs}`;
      } catch (error) {
        console.error('计算充电时长出错:', error);
        return '--:--:--';
      }
    },

    /**
     * 结算时计算费用
     * @param {number/string} deviceChargeAmount - 设备上报的累计充电度数
     */
    calculateChargingCostByPeriods(deviceChargeAmount) {
      const finalPower = deviceChargeAmount !== '--' ? parseFloat(deviceChargeAmount) : this.chargingData.power;
      this.chargingData.totalCost = finalPower * this.currentPrice;
      this.chargingData.power = finalPower;
    },

    /**
     * 根据当前时间更新谷平峰时段电价
     */
    updateCurrentPriceByTime() {
      try {
        let peakValleyData = [];
        if (this.scannedPileInfo.consumptionElectricityPrices && this.scannedPileInfo.consumptionElectricityPrices.length > 0) {
          peakValleyData = this.scannedPileInfo.consumptionElectricityPrices;
        } else {
          console.log('没有找到谷平峰电价数据，使用默认电价');
          return;
        }
        const now = new Date();
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();
        const currentTimeInMinutes = currentHour * 60 + currentMinute;

        let foundPrice = this.currentPrice;
        let foundServiceFee = 0;
        let foundPeriod = '';

        for (const period of peakValleyData) {
          if (period.startTime && period.endTime && period.price) {
            const [startHour, startMinute] = period.startTime.split(':').map(Number);
            const [endHour, endMinute] = period.endTime.split(':').map(Number);

            const startTimeInMinutes = startHour * 60 + startMinute;
            const endTimeInMinutes = endHour * 60 + endMinute;
            // console.log(currentTimeInMinutes >= startTimeInMinutes && currentTimeInMinutes < endTimeInMinutes, currentTimeInMinutes, startTimeInMinutes)
            if (currentTimeInMinutes >= startTimeInMinutes && currentTimeInMinutes < endTimeInMinutes) {
              foundPrice = Number(period.price);
              foundServiceFee = Number(period.serviceFee || 0);
              foundPeriod = period.periodName || '';
              break;
            }
          }
        }

        // 电价和服务费相加
        foundPrice = foundPrice + foundServiceFee;
        this.currentPrice = foundPrice;
        if (foundPrice !== this.currentPrice || foundPeriod !== this.currentPeriodName) {
          this.currentPrice = foundPrice;
          this.currentPeriodName = foundPeriod;
          console.log(`更新电价6：${foundPrice.toFixed(2)}元/度${foundPeriod ? `（${foundPeriod}）` : ''}`);

          // 新增：电价变化时，重新计算预计充电时长
          this.updateEstimatedDurations();
        }
      } catch (error) {
        console.error('更新谷平峰电价时出错:', error);
      }
    },


    /**
     * 跳转到扫码页面
     */
    goToScan() {
      uni.navigateTo({
        url: this.SCAN_PAGE_PATH
      });
    },

    /**
     * 扫码点击处理
     */
    async handleScanClick() {
      // 在充电过程中，不能再点击步骤1扫码
      if (this.isCharging) {
        uni.showToast({
          title: '充电过程中不能扫码',
          icon: 'none',
          duration: 2000
        });
        return;
      }

      if (!this.isLogin) {
        uni.showModal({
          title: '提示',
          content: '请先登录后再进行扫码充电',
          confirmText: '去登录',
          cancelText: '取消',
          success: (res) => {
            if (res.confirm) {
              this.goLogin();
            }
          }
        });
      } else {
        this.goToScan();
      }
    },


    /**
     * 前往登录
     */
    goLogin() {
      uni.navigateTo({
        url: this.LOGIN_PAGE_PATH
      });
    },


    /**
     * 处理用户信息点击事件
     */
    handleUserInfoClick() {
      // 跳转到 custom-tab-bar/index 页面，并指定切换到我的页面（索引为2）
      uni.navigateTo({
        url: '/pages/index/index?tab=2'
      });
    },


    /**
     * 步骤点击处理
     */
    handleStepClick(step) {


      console.log(this.currentStep, 'currentStep', this.isCharging)
      // 如果当前是步骤2（充电页面），则不允许点击步骤1
      if (this.currentStep === 2 && step === 1 && this.isCharging) {
        uni.showToast({
          title: '充电中，无法返回扫码',
          icon: 'none',
          duration: 1500
        });
        return;
      }

      if (step <= this.currentStep) {
        this.currentStep = step;
        // 回到步骤1时清空充电桩信息
        if (step === 1) {
          this.isScanned = false;
          this.currentPrice = '';
          this.currentPeriodName = '';
          if (this.deviceLists && this.deviceLists.length > 0 && this.deviceLists[0].barCode) {
            const barCode = this.deviceLists[0].barCode;
            // 调用RealtimeDataProviderService中的deregisterDevice方法
            this.realTimeService.deregisterDevice(barCode);
          }
          setTimeout(() => {
            this.$store.commit('$uStore', { name: 'scannedPileInfo', value: {} });
          }, 500);
        }
      } else {
        uni.showToast({
          title: '请先完成当前步骤',
          icon: 'none',
          duration: 1500
        });
      }
    },

    /**
     * 步骤切换
     */
    goStep(step) {
      const targetStep = Number(step);

      if (!isNaN(targetStep) && targetStep >= 1 && targetStep <= this.steps.length) {
        // 当从任意步骤跳回到步骤1时，清空相关数据
        if (targetStep === 1 || targetStep === 3) {
          this.isScanned = false;
          this.currentPrice = '';
          this.currentPeriodName = '';
          // 检查deviceLists是否存在且有元素
          if (this.deviceLists && this.deviceLists.length > 0 && this.deviceLists[0].barCode) {
            const barCode = this.deviceLists[0].barCode;
            // 调用RealtimeDataProviderService中的deregisterDevice方法
            this.realTimeService.deregisterDevice(barCode);
            console.log('注销设备:', barCode);
          }
          // 清空store中的scannedPileInfo
          setTimeout(() => {
            this.$store.commit('$uStore', { name: 'scannedPileInfo', value: {} });
          }, 500);

        }

        this.currentStep = targetStep;
      }
    },

    /**
     * 模拟充电枪已插入
     */
    simulateGunInserted() {
      // this.connectionStatus = 'connected';
      // this.currentStep = 2;
      // this.selectMode('full')
      // return
      // 先检查设备数据是否有效
      if (!this.deviceLists || this.deviceLists.length === 0 || !this.deviceLists[0].energyData) {
        uni.showToast({ title: '设备数据加载中，请稍候重试', icon: 'none' });
        return;
      }

      const connectorStatus = this.connectorStatus;
      const workStatus = this.workStatus;
      if (connectorStatus === 2 && workStatus === 0) {
        this.connectionStatus = 'connected';
        this.currentStep = 2;
        this.selectMode('full')
        uni.showToast({ title: '充电枪已连接', icon: 'success' });
      } else if (connectorStatus === 2 && workStatus !== 0) {
        uni.showToast({ title: '充电桩数据异常,请稍后重试！', icon: 'none' });
      } else if (connectorStatus === 4) {
        uni.showToast({ title: '上次充完电后，请重新拔插枪才能充电', icon: 'none' });
      } else {
        uni.showToast({ title: '请插入充电枪后重试', icon: 'none' });
      }
    },

    /**
     * 选择充电模式
     */
    selectMode(mode) {
      this.selectedMode = mode;
      // 更新currentChargeParams中的selectedMode，确保所有地方获取的充电模式一致
      if (this.currentChargeParams) {
        this.currentChargeParams.selectedMode = mode;
      }
      // 保存选择的充电模式到localStorage
      try {
        uni.setStorageSync('savedChargingMode', mode);
        console.log('充电模式已保存到本地存储:', mode);
      } catch (error) {
        console.error('保存充电模式到本地存储失败:', error);
      }

      // 选择模式后立即计算预计时长
      this.updateEstimatedDurations();

      // 监听自定义参数变化（仅在选择自定义模式时）
      if (mode === 'custom') {
        // 显示自定义参数弹窗
        this.showCustomPopup = true;

        this.$nextTick(() => {
          // 在实际项目中，这里可以添加防抖处理
          this.$watch('customMinutes', () => this.updateEstimatedDurations());
          this.$watch('customAmount', () => this.updateEstimatedDurations());
          this.$watch('customMoney', () => this.updateEstimatedDurations());
        });
      }
    },

    /**
     * 确认自定义充电设置
     * 严格遵循费用 > 电量 > 时长的优先级处理逻辑
     * 即使同时填写多个参数，也会按照优先级顺序使用第一个有效值
     */
    confirmCustomSettings() {
      // 参数验证：确保至少有一个有效参数
      if (this.customMoney > 0 || this.customAmount > 0 || this.customMinutes > 0) {
        // 关闭弹窗
        this.showCustomPopup = false;

        // 更新预计时长（内部已实现费用优先的计算逻辑）
        this.updateEstimatedDurations();

        // 根据优先级显示不同的成功提示
        let priorityInfo = '';
        // 费用优先：如果设置了充电费用，系统会优先按照费用计算
        if (this.customMoney > 0) {
          priorityInfo = `将按${this.customMoney}币充电，确保您有足够余额`;
          // 额外验证：检查余额是否足够
          if (this.isLogin && this.userInfo && this.userInfo.balance !== undefined &&
            parseFloat(this.userInfo.balance) < this.customMoney) {
            uni.showToast({
              title: `余额不足${this.customMoney}币，请先充值`,
              icon: 'none',
              duration: 2000
            });
            return;
          }
        }
        // 电量次之：如果未设置费用但设置了电量，按电量计算
        else if (this.customAmount > 0) {
          priorityInfo = `将按${this.customAmount}kWh充电，约${this.formatDurationInMinutes(Math.ceil(this.customAmount / (this.chargingData.powerValue || 30) * 60))}`;
        }
        // 时长最后：如果前两项都未设置，按时长计算
        else {
          priorityInfo = `将充电${this.formatDurationInMinutes(this.customMinutes)}`;
        }

        uni.showToast({
          title: `自定义参数已确认\n${priorityInfo}`,
          icon: 'success',
          duration: 2000
        });

        // 添加调试日志
        console.log('自定义充电参数确认:', {
          money: this.customMoney,
          amount: this.customAmount,
          minutes: this.customMinutes,
          priority: priorityInfo
        });
      } else {
        // 没有有效参数时的提示
        uni.showToast({
          title: '请至少填写一项充电参数',
          icon: 'none',
          duration: 2000
        });
      }
    },

    /**
     * 新增：更新各充电模式的预计时长
     */
    updateEstimatedDurations() {

      // 获取当前实时功率（kW）和电价（元/度）
      const realTimePower = this.chargingData.powerValue || this.scannedPileInfo.chargingPile.ratedPower || 60; // 默认6kW
      const currentPrice = this.currentPrice;

      // 计算各模式预计时长
      // 充满模式：基于当前SOC和电池容量计算
      const currentSOC = Math.max(0, Math.min(100, parseFloat(this.batteryLevel) || 0));
      const batteryCapacity = parseFloat(this.batteryCapacity) || 50; // 默认50kWh
      const fullChargeEnergy = batteryCapacity * ((100 - currentSOC) / 100);
      const adjustedEnergy = fullChargeEnergy < 0.5 && currentSOC < 100 ? 0.5 : fullChargeEnergy;
      this.estimatedDurations.full = `预计${this.formatDurationInMinutes(Math.ceil(adjustedEnergy / realTimePower * 60))}`;

      // 10币模式：10元能充多少度，再除以功率得到小时数
      const kwhFor10Coins = 10 / currentPrice;
      this.estimatedDurations['10coins'] = `预计${this.formatDurationInMinutes(Math.ceil(kwhFor10Coins / realTimePower * 60))}`;

      // 20币模式：20元能充多少度，再除以功率得到小时数
      const kwhFor20Coins = 20 / currentPrice;
      this.estimatedDurations['20coins'] = `预计${this.formatDurationInMinutes(Math.ceil(kwhFor20Coins / realTimePower * 60))}`;

      // 30币模式：30元能充多少度，再除以功率得到小时数
      const kwhFor30Coins = 30 / currentPrice;
      this.estimatedDurations['30coins'] = `预计${this.formatDurationInMinutes(Math.ceil(kwhFor30Coins / realTimePower * 60))}`;

      // 50币模式：50元能充多少度，再除以功率得到小时数
      const kwhFor50Coins = 50 / currentPrice;
      this.estimatedDurations['50coins'] = `预计${this.formatDurationInMinutes(Math.ceil(kwhFor50Coins / realTimePower * 60))}`;

      // 自定义模式：根据用户输入计算预计信息
      if (this.customMoney > 0) {
        const kwhForCustomMoney = this.customMoney / currentPrice;
        const minutesForCustomMoney = Math.ceil(kwhForCustomMoney / realTimePower * 60);
        this.estimatedDurations.custom = `预计${this.formatDurationInMinutes(minutesForCustomMoney)}`;
      } else if (this.customAmount > 0) {
        const minutesForCustomAmount = Math.ceil(this.customAmount / realTimePower * 60);
        this.estimatedDurations.custom = `预计${this.formatDurationInMinutes(minutesForCustomAmount)}`;
      } else if (this.customMinutes > 0) {
        this.estimatedDurations.custom = `预计${this.formatDurationInMinutes(this.customMinutes)}`;
      } else {
        this.estimatedDurations.custom = '请输入自定义参数';
      }
    },



    /**
     * 处理风险提示文本点击
     */
    handleRiskWarningClick() {
      this.showRiskWarningPopup = true;
    },

    /**
     * 关闭风险提示弹窗
     */
    closeRiskWarning() {
      this.showRiskWarningPopup = false;
      this.hasReadRiskWarning = false;
    },

    /**
     * 确认风险提示
     */
    confirmRiskWarning() {
      if (this.hasReadRiskWarning) {
        this.riskAcknowledged = true;
        this.showRiskWarningPopup = false;
        this.hasReadRiskWarning = false;
      } else {
        uni.showToast({
          title: '请先阅读完整风险提示',
          icon: 'none',
          duration: 2000
        });
      }
    },

    /**
     * 准备充电方法
     */
    readyToCharge() {
      if (this.isStoppingCharging) return;

      // 添加余额检查逻辑
      if (this.isLogin && this.userInfo && this.userInfo.balance !== undefined) {
        const userBalance = parseFloat(this.userInfo.balance);

        // 检查当前选择的模式需要的金额
        let requiredMoney = 0;

        switch (this.selectedMode) {
          case '10coins':
            requiredMoney = 10;
            break;
          case '20coins':
            requiredMoney = 20;
            break;
          case 'custom':
            requiredMoney = this.customMoney || 0;
            break;
        }

        // 如果需要的金额大于余额，提示用户
        if (requiredMoney > userBalance) {
          uni.showModal({
            title: '余额不足',
            content: `您的余额为${userBalance.toFixed(2)}币，当前模式需要${requiredMoney}币，请修改模式或重新设置参数`,
            confirmText: '去充值',
            cancelText: '修改模式',
            success: (res) => {
              if (res.confirm) {
                this.navigateToRecharge();
              }
            }
          });
          return;
        }

        // 假设余额小于1元时，认为余额不足（可根据实际需求调整阈值）
        const minimumBalance = 0;
        if (userBalance <= minimumBalance) {
          uni.showModal({
            title: '余额不足',
            content: `您的余额为${minimumBalance}元，请先充值后再充电`,
            confirmText: '去充值',
            cancelText: '取消',
            success: (res) => {
              if (res.confirm) {
                this.navigateToRecharge();
              }
            }
          });
          return;
        }
      }

      // 根据当前选择的充电模式生成充电参数
      const chargeParams = {};
      switch (this.selectedMode) {
        case 'full':
          // 充满模式不需要额外参数
          break;
        case '10coins':
          // 10币模式
          chargeParams.chargeMoney = 10;
          break;
        case '20coins':
          // 20币模式
          chargeParams.chargeMoney = 20;
          break;
        case '1hour':
          // 1小时模式
          chargeParams.chargeMinute = 60; // 转换为分钟
          break;
        case '20kwh':
          // 20kWh模式
          chargeParams.chargeAmount = 20;
          break;
        case 'custom':
          // 自定义模式，根据用户输入的参数设置
          if (this.customMoney > 0) {
            chargeParams.chargeMoney = this.customMoney;
          } else if (this.customAmount > 0) {
            chargeParams.chargeAmount = this.customAmount;
          } else if (this.customMinutes > 0) {
            chargeParams.chargeMinute = this.customMinutes;
          } else {
            // 如果没有输入任何自定义参数，提示用户
            uni.showToast({
              title: '请至少设置一项自定义充电参数',
              icon: 'none',
              duration: 2000
            });
            return;
          }
          break;
      }



      // 保存当前充电参数到currentChargeParams，用于后续剩余时长计算
      this.currentChargeParams = {
        ...chargeParams,
        selectedMode: this.selectedMode,
        startTime: Date.now() // 记录开始充电时间
      };

      // 初始化所有模式的剩余时长
      if (this.selectedMode === 'custom' && chargeParams.chargeMinute > 0) {
        // 自定义分钟模式：直接使用输入的分钟数
        this.remainingSeconds = chargeParams.chargeMinute * 60;
        console.log('自定义分钟模式 - 初始化剩余秒数:', this.remainingSeconds, '秒');
      } else if (this.selectedMode?.includes('coins')) {
        // 金额模式：根据金额计算初始剩余秒数
        const chargeMoney = chargeParams.chargeMoney || parseInt(this.selectedMode.replace('coins', ''));
        const currentPrice = parseFloat(this.currentPrice) || 1;
        const targetEnergy = chargeMoney / currentPrice;
        // 假设初始功率为5kW，计算初始剩余秒数
        const initialPower = 5; // kW
        this.remainingSeconds = Math.ceil((targetEnergy / initialPower) * 3600);
        console.log('金额模式 - 初始化剩余秒数:', this.remainingSeconds, '秒');
      } else if (this.selectedMode === 'full') {
        // 充满模式：设置一个初始值，后续会被设备返回值覆盖
        this.remainingSeconds = 3600; // 默认1小时
        console.log('充满模式 - 初始化剩余秒数:', this.remainingSeconds, '秒');
      }

      // 立即更新充电数据中的剩余时长
      const format = (num) => {
        if (num === undefined || num === null || isNaN(num)) return '00';
        return String(Math.floor(num)).padStart(2, '0');
      };
      const hours = format(Math.floor(this.remainingSeconds / 3600));
      const mins = format(Math.floor((this.remainingSeconds % 3600) / 60));
      const secs = format(this.remainingSeconds % 60);
      const countdownFormat = this.remainingSeconds > 0 ? `${hours}:${mins}:${secs}` : '--:--:--';

      if (this.chargingData) {
        this.chargingData.remainingDuration = countdownFormat;
      }

      // 确保倒计时定时器启动，所有模式都在点击充电后开始倒计时
      if (!this.countdownTimer && this.chargingData.powerValue > 0 && this.chargingData.voltage > 0) {
        this.startCountdownTimer();
        console.log('点击充电后立即启动倒计时定时器');
      }

      // 同时保存充电参数到localStorage
      try {
        uni.setStorageSync('savedChargingMode', this.selectedMode);
        uni.setStorageSync('savedChargeParams', this.currentChargeParams);
        console.log('充电参数已保存到本地存储:', this.currentChargeParams);
      } catch (error) {
        console.error('保存充电参数到本地存储失败:', error);
      }

      console.log('保存充电参数:', this.currentChargeParams);

      // 调用quickControl下发开始充电指令，并传递充电参数
      const device = this.deviceLists[0];
      //2，否则提示车未连接
      if (this.connectorStatus !== 2) {
        uni.showToast({
          title: '车未连接，请检查充电枪连接',
          icon: 'none',
          duration: 2000
        });
        return;
      }

      if (device.energyData.workStatus > 0 && device.energyData.workStatus < 19) {
        uni.showToast({
          title: '当前桩不可使用，请稍后使用',
          icon: 'none',
          duration: 2000
        });
        return;
      }

      // 显示等待弹窗，提示正在等待设备状态更新
      // 创建一个不能人为关闭的弹窗
      uni.showLoading({
        title: `正在开启${this.isDischargeMode ? '放电' : '充电'}...`,
        mask: true // 设置mask为true，用户无法点击其他区域关闭弹窗
      });

      // 操作类型：1 表示开始充电，2 表示开始放电
      const operationType = this.isDischargeMode ? 2 : 1;

      quickControl(device.barCode, device.address, operationType, 0, this.userInfo?.userId, chargeParams).then(res => {
        // 无论成功失败都关闭loading弹窗
        uni.hideLoading();
        if (res && res.status === 200) {
          // 显示成功提示
          uni.showToast({
            title: `开始${this.isDischargeMode ? '放电' : '充电'}`,
            icon: 'success',
            duration: 2000
          });

          // 设置开始指令下发标志位为true
          this.isStartCommandSent = true;
          this.isCharging = true;
          this.connectionStatus = 'connected';
          this.startChargingTime = Date.now();
          // 启动充电时长更新定时器
          this.startDurationUpdateTimer();
          this.updateChargingDataFromRealDevice();
          console.log('开始充电指令下发成功', this.isCharging, this.currentStep, this.isStartCommandSent);
        } else {
          console.error('开始充电指令下发失败:', res);
          // 设置开始指令下发标志位为false
          this.isStartCommandSent = false;

          // 特定错误处理：充电桩正在充电中
          if (res.status === 500 && res.msg === '当前充电桩正在充电中,请等待充完后充电') {
            uni.showToast({
              title: res.msg,
              icon: 'none',
              duration: 3000
            });
            this.resetProcess()
          } else {
            // 其他错误情况
            uni.showToast({
              title: '指令下发失败，请重试',
              icon: 'none',
              duration: 2000
            });
          }
        }
      }).catch(error => {
        // 发生异常时也关闭loading弹窗
        uni.hideLoading();

        console.error('开始充电指令下发失败:', error);
        // 设置connectorStatusandSent = false;
        uni.showToast({
          title: '指令下发失败，请重试',
          icon: 'none',
          duration: 2000
        });
      });
    },

    /**
     * 从设备获取真实数据更新充电状态
     */
    updateChargingDataFromRealDevice() {
      if (this.chargingTimer) {
        clearInterval(this.chargingTimer);
        this.chargingTimer = null;
      }
      this.chargingTimer = setInterval(() => {
        if (!this.isCharging) {
          clearInterval(this.chargingTimer);
          this.chargingTimer = null;
          return;
        }

        if (this.deviceLists && this.deviceLists.length > 0 && this.deviceLists[0].energyData) {
          const energyData = this.deviceLists[0].energyData;
          this.syncChargingData(energyData);
        } else if (this.isCharging) {
          // 无设备数据且处于充电中，触发网络故障弹窗
          this.showChargingErrorPopupFn("network_error");
        }

        // 定期检查是否需要自动停止充电
        // console.log("定期检查是否需要自动停止充电")
        this.autoStopCharging();
      }, 1000);
    },

    /**
     * 获取充电/放电工作状态文本
     */
    getWorkStatusText() {
      if (this.workStatus !== undefined) {
        const statusMap = {
          0: '充电参数配置中...',
          1: '充电参数配置中...',
          2: '充电参数配置中...',
          3: '充电参数配置中...',
          4: '充电中',
          5: '充电结束中...',
          6: '通讯超时（已暂停）',
          7: '充电中断（已暂停）',
          8: '充电故障（已暂停）',
          // 放电状态 (10-18)
          10: '放电参数配置中...',
          11: '放电参数配置中...',
          12: '放电参数配置中...',
          13: '放电参数配置中...',
          14: '放电中',
          15: '放电结束中...',
          16: '通讯超时（已暂停）',
          17: '放电中断（已暂停）',
          18: '放电故障（已暂停）'
        };
        return statusMap[this.workStatus] || '未连接';
      }
      return '未连接';
    },

    /**
     * 获取连接状态文本
     */
    getConnectionStatusText() {
      // 优先使用connectionStatus变量的值，保持UI状态一致性
      if (this.connectionStatus === 'connected') {
        if (this.deviceLists && this.deviceLists.length > 0 && this.deviceLists[0].energyData) {
          return this.connectorStatus == 2 ? '已连接' : '连接中...';
        }
        return '连接中...';
      }
      return '未连接';
    },


    getBatteryLevel(showDefault = false) {
      const batteryValue = this.batteryLevel;
      // 检查batteryLevel是否有效，特别处理数值0的情况
      if (batteryValue === null || batteryValue === undefined || batteryValue === '' || batteryValue === '--' || (batteryValue !== 0 && isNaN(batteryValue))) {
        return showDefault ? '--' : '';
      }
      // 保留两位小数，如果小数部分为.00则显示为整数
      const numValue = parseFloat(batteryValue);
      return numValue.toFixed(2).replace(/\.00$/, '');
    },

    /**
     * 重置流程
     */
    resetProcess() {
      uni.redirectTo({
        url: '/pages/index/index?tab=0'
      });



      // setTimeout(() => {

      // }, 4000);
      //  this.$store.commit('$uStore', { name: 'scannedPileInfo', value: {} });
      //   this.$store.dispatch('device/setUnpaidChargingRecord', this.chargingData);

      // if (this.chargingTimer) {
      //   clearInterval(this.chargingTimer);
      //   this.chargingTimer = null;
      // }

      return;

    },

    /**
     * 停止充电方法
     */
    stopCharging() {
      if (this.isStoppingCharging) return;
      this.isStoppingCharging = true;

      // 清除定时器
      if (this.chargingTimer) {
        clearInterval(this.chargingTimer);
        this.chargingTimer = null;
      }
      // 停止充电时长更新定时器
      this.stopDurationUpdateTimer();

      // 显示等待弹窗，提示正在等待设备状态更新
      // 创建一个不能人为关闭的弹窗
      uni.showLoading({
        title: '结算中...',
        mask: true // 设置mask为true，用户无法点击其他区域关闭弹窗
      });

      // 调用quickControl下发停止充电指令
      const device = this.deviceLists[0];
      quickControl(device.barCode, device.address, 0, 1, this.userInfo?.userId).then(res => {
        if (res && res.status === 200) {
          console.log('停止充电指令下发成功');

          // 等待工作状态变为5的轮询函数
          const checkWorkStatusInterval = setInterval(() => {
            // 检查设备列表和能量数据是否存在
            if (this.deviceLists && this.deviceLists.length > 0 && this.deviceLists[0].energyData) {
              const currentWorkStatus = this.workStatus;
              console.log('当前结束指令工作状态:', currentWorkStatus);

              if ([5, 6, 7, 8].includes(currentWorkStatus)) {
                clearInterval(checkWorkStatusInterval);
                this.loadChargingRecord();
              }
            }
          }, 1000); // 每1秒检查一次工作状态

          // 添加超时处理，防止一直等待
          setTimeout(() => {
            clearInterval(checkWorkStatusInterval);
            // 检查是否已经完成流程
            if (this.isStoppingCharging) {
              uni.hideLoading();
              console.log('等待工作状态超时，继续后续流程');
              this.loadChargingRecord();

            }
          }, 3000); // 3秒超时
        } else {
          console.error('停止充电指令下发失败:', res);
          uni.hideLoading();
          uni.showToast({
            title: '指令下发失败，请重试',
            icon: 'none',
            duration: 2000
          });
          this.isStoppingCharging = false;
        }
      }).catch(error => {
        console.error('停止充电指令下发失败:', error);
        uni.hideLoading();
        uni.showToast({
          title: '指令下发失败，请重试',
          icon: 'none',
          duration: 2000
        });
        this.isStoppingCharging = false;
      });
    },


    loadChargingRecord() {
      getFirstChargingRecordByUserId(this.userInfo.userId).then(chargeRes => {
        if (chargeRes && chargeRes.status === 200 && chargeRes.data) {
          console.log('获取充电记录成功:', chargeRes.data);
          // 填充充电信息到页面
          this.chargingData = {
            ...this.chargingData,
            // 将接口返回的数据映射到chargingData对象
            chargedKwh: chargeRes.data.chargedKwh || this.chargingData.power,
            // 确保即使分钟或秒为0也能正确格式化
            duration: this.formatDurationInMinutes(chargeRes.data.durationMinute || 0, chargeRes.data.durationSecond || 0) || this.chargingData.duration,
            // 保存原始分钟数，用于显示分秒格式
            durationMinute: chargeRes.data.durationMinute || 0,
            // 保存原始秒数，用于显示分秒格式
            durationSecond: chargeRes.data.durationSecond || 0,
            // cost: chargeRes.data.cost || this.chargingData.cost,
            totalCost: chargeRes.data.totalCost || this.chargingData.totalCost,
            // 保存充电记录ID，用于后续结算
            recordId: chargeRes.data.id
          };
        }

        // 重要：充电结束后调用getUserBalance获取最新余额
        getUserBalance(this.userInfo.userId).then(balanceRes => {
          if (balanceRes && balanceRes.status === 200 && balanceRes.data !== undefined) {
            console.log('获取最新余额成功:', balanceRes.data);
            // 更新store中的用户余额信息
            this.$store.commit('SET_LOGIN', {
              ...this.userInfo,
              balance: balanceRes.data.accountBalance
            });
          }
        }).catch(error => {
          console.error('获取最新余额失败:', error);

        });


        // 显示成功提示并跳转到结算页面
        uni.showToast({
          title: `${this.isDischargeMode ? '放电' : '充电'}已完成`,
          icon: 'success',
          duration: 1500,
          mask: true,
          success: () => {
            // 直接在toast成功回调中跳转到结算页面
            this.goStep(3);
            this.isCharging = false;
            this.isStoppingCharging = false;
            // setTimeout(() => {
            // this.$store.dispatch('device/setUnpaidChargingRecord', this.chargingData);
            // console.log('充电已停止this.isChargingloadChargingRecord');
            // }, 5000);
          }
        });
      }).catch(error => {
        console.error('获取充电记录失败:', error);


        // 显示提示并跳转到结算页面
        uni.showToast({
          title: '充电已停止',
          icon: 'success',
          duration: 1500,
          mask: true,
          success: () => {
            this.goStep(3);
            // 停止充电定时器
            this.clearChargingTimer();
            this.isStoppingCharging = false;
          }
        });
      });
    },

    /**
     * 显示充电故障弹窗
     * @param {String} type - 故障类型（device_error/network_error/charge_interrupt）
     * @param {String} msg - 自定义故障描述（可选）
     * @param {String} btnText - 自定义按钮文本（可选）
     */
    showChargingErrorPopupFn(type, msg = "", btnText = "") {
      // 仅在「充电中页面」（步骤2+充电状态）才允许显示
      if (this.currentStep !== 2 || !this.isCharging) return;

      // 赋值故障类型、文案、按钮文本
      this.chargingErrorType = type;
      this.chargingErrorMsg = this.getErrorDefaultMsg(type);
      this.chargingErrorBtnText = btnText || this.getErrorDefaultBtnText(type);

      uni.showToast({
        title: this.chargingErrorMsg,
        icon: 'none',
        duration: 2000
      });
      console.log('充电故障记录:', { type, msg });

      this.stopCharging();

    },


    /**
     * 根据故障类型获取默认文案
     */
    getErrorDefaultMsg(type) {
      const msgMap = {
        "device_error": "充电桩内部故障（错误码：8），已暂停充电，将按当前数据结算",
        "network_error": "通讯状态超时（错误码：6）",
        "charge_interrupt": "充电已中断（错误码：7）"
      };
      return msgMap[type] || "充电过程中出现异常，请检查设备后重试";
    },

    /**
     * 根据故障类型获取默认按钮文本
     */
    getErrorDefaultBtnText(type) {
      const btnMap = {
        "device_error": "我知道了",
        "network_error": "重试连接",
        "charge_interrupt": "确认拔枪"
      };
      return btnMap[type] || "重新充电";
    },


    formatDurationInMinutes(minutes, seconds) {
      // 确保minutes和seconds是数字类型
      let totalMinutes = Number(minutes) || 0;
      const secs = Number(seconds) || 0;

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

    // 获取微信客服二维码
    fetchWechatQrCode() {
      // 从store或本地存储获取用户ID
      const userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo') || {};
      const userId = userInfo.userId || userInfo.id || '';

      // 如果没有用户ID，使用默认值811
      const finalUserId = userId || '811';

      // 使用导入的接口函数获取二维码
      getWechatCustomerServiceQrCode(finalUserId)
        .then(res => {
          // 正确处理API返回格式: {"status":200,"msg":"...","data":"..."}
          if (res.data) {
            // 添加完整域名前缀
            this.wechatQrCodeUrl = `https://iems.neiic.com${res.data}`;
          } else {
            // 失败时使用默认二维码URL
            this.wechatQrCodeUrl = `https://iems.neiic.com/handleWechatImageFile?userId=${finalUserId}`;
          }
        })
        .catch(error => {
          console.error('获取微信客服二维码失败:', error);
          // 失败时使用默认二维码URL
          this.wechatQrCodeUrl = `/handleWechatImageFile?userId=${finalUserId}`;
        })
        .finally(() => {
          console.log('微信客服二维码URL:', this.wechatQrCodeUrl);
        });
    },

    // 跳转到充值页面
    navigateToRecharge() {
      // 获取微信客服二维码
      this.fetchWechatQrCode();
      // 显示客服弹窗
      this.showCustomerServicePopup = true;
      return;
    },

  }
};
</script>

<style lang="scss" scoped>
/* 未登录头部样式 */
.header-unlogin {
  display: flex;
  align-items: center;
  width: 100%;
  justify-content: space-between;
}

/* 风险提示弹窗整体优化 */
.risk-warning-popup {
  max-height: 85vh;
  width: 90%;
  max-width: 600rpx;
  padding: 0;
  border-radius: 10rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.15);
  border: 1rpx solid #eee;
}

.risk-warning-popup.popup-title {
  background: white;
  color: #000;
  padding: 30rpx 20rpx;
  margin: 0;
  font-size: 32rpx;
  font-weight: 600;
  text-align: center;
  border-bottom: 1rpx solid #eee;
}

/* 风险内容区域优化 */
.risk-content {
  max-height: 55vh;
  padding: 20rpx;
  background: white;
}

.risk-section {
  margin-bottom: 25rpx;
  padding: 10rpx 0;
}

.risk-title {
  font-size: 28rpx;
  font-weight: 700;
  margin-bottom: 15rpx;
  padding-bottom: 10rpx;
}

.risk-title-1 {
  color: #ff6b6b;
}

.risk-title-2 {
  color: #ff8e53;
}

.risk-title-3 {
  color: #4488FB;
}

.risk-items {
  padding: 0;
}

.risk-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 15rpx;
  padding: 5rpx 0;
}

.risk-dot {
  color: #ff6b6b;
  font-weight: bold;
  margin-right: 10rpx;
  margin-top: 5rpx;
  font-size: 24rpx;
  min-width: 16rpx;
}

.risk-text {
  font-size: 24rpx;
  color: #555;
  line-height: 1.8;
  flex: 1;
}

/* 底部操作区域优化 */
.risk-actions {
  // padding: 20rpx;
  // background-color: #f8f9fa;
  // border-top: 1rpx solid #e9ecef;
}

.risk-actions.checkbox-label {
  margin-bottom: 20rpx;
  padding: 10rpx;
  display: flex;
  align-items: center;
}

.risk-actions checkbox {
  transform: scale(1.1);
  margin-right: 10rpx;
}

.risk-actions.warning-text {
  font-size: 26rpx;
  color: #495057;
}

.risk-buttons {
  width: 100%;
}

.risk-btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  border-radius: 44rpx;
  font-size: 28rpx;
  font-weight: 500;
  letter-spacing: 2rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  border: none;
}

.risk-btn.cancel {
  background: #f5f7fa;
  color: #BBBBBB;
}

.risk-btn.confirm {
  background-color: #4488FB;
  color: #ffffff;
  border: none;
}

.risk-btn.confirm:active {
  background-color: #3a79e0;
  transform: scale(0.98);
}

.risk-btn.confirm.disabled {
  background: #e9ecef;
  color: #adb5bd;
  cursor: not-allowed;
}

.btn-icon {
  margin-right: 10rpx;
  font-size: 24rpx;
}

.btn-text {
  font-size: 28rpx;
}

/* 响应式优化 */
@media screen and (max-width: 375px) {
  .risk-warning-popup {
    width: 95%;
  }
}

/* 风险提示文字样式增强 */
.warning-text {
  font-size: 28rpx;
  color: #BBBBBB;
  line-height: 1.5;
}

.container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: linear-gradient(to bottom, #c4deff, #ffffff);
}

.charging-container {
  padding: 16px;
  margin-top: 70px;
  padding-bottom: unset;
}

/* 头部样式 */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  margin-bottom: 40px;
}

.header-left {
  display: flex;
  align-items: center;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-right: 12px;
}

.account-info {
  display: flex;
  flex-direction: column;
}

.phone {
  font-size: 18px;
  color: #000000;
  font-weight: bold;
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.balance-wrapper {
  display: flex;
  align-items: center;
  margin-top: 2px;
  justify-content: space-between;
  font-weight: bold
}

.balance-icon {
  width: 16px;
  height: 16px;
  margin-right: 4px;
}

.balance {
  font-size: 14px;
  color: #4488fb;
}

.login-btn {
  background-color: #007aff;
  color: #fff;
  border-radius: 10px;
  padding: 2px 10px;
  font-size: 14px;
  margin: unset
}

.recharge-btn {
  /* 移除原有的纯色背景 */
  /* background-color: #4488fb; */

  /* 添加从 SVG 提取的渐变背景 */
  background-image: linear-gradient(to left, rgba(196, 222, 255, 0.996), rgb(68, 136, 251));

  color: #fff;
  border-radius: 10px;
  padding: 4px 20px;
  font-size: 14px;
  width: 84px;
  margin: unset;

  /* 为确保渐变显示正常，添加以下属性 */
  border: none;
  background-size: cover;
}

/* 步骤条样式 */
.step-bar {
  position: relative;
  display: flex;
  justify-content: space-between;
  margin: 20px 0;
  padding: 0 20px;
  visibility: hidden;
}

.step-line {
  position: absolute;
  top: 15px;
  left: 52px;
  right: 52px;
  height: 3px;
  background: #bdd0e9;
  z-index: 1;
  border-radius: 2px;
  opacity: 0.3;
}

.step-line::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: gray;
  transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--progress-width, 0%);
  border-radius: 2px;
  box-shadow: 0 2px 8px rgba(255, 107, 107, 0.3);
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 2;
  cursor: pointer;
}

.step-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgb(196, 219, 255);
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 8px;
  transition: all 0.3s ease;
}

.step-circle.active {
  background: #4488FB;
  transform: scale(1.4);
}

.step-number {
  color: #fff;
  font-size: 16px;
  font-weight: bold;
  transition: all 0.3s ease;
}

.step-name {
  font-size: 18px;
  color: #4488fb;
  transition: all 0.3s ease;
  font-weight: 500;
  opacity: 0.4;
  display: flex;
  align-items: center;
  flex-direction: column;
}

.step-name-text {
  font-weight: 600;
  margin-bottom: 10rpx;
}

.step-tip {
  font-size: 24rpx;
  text-align: center;
  line-height: 1.4;
  margin: 4rpx 0;
  color: #000
}

.step-name.active {
  opacity: 1;
}

/* 步骤禁用样式 */
.step-item.disabled {
  cursor: not-allowed;
}



/* 步骤内容样式 */
.step-content {
  margin-top: 24px
}

.step-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 充电桩信息卡片样式 */
.charging-station-card {
  width: 100%;
  margin-top: 42px;
}

.station-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  // height: 40px;
  overflow: hidden;
}

.station-left,
.station-right {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  min-width: 130px;
}

.station-id {
  font-size: 18px;
  font-weight: 700;
  color: #000;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
  display: block;
  box-sizing: border-box;
  padding: 0 2px;
}

.station-location {
  font-size: 14px;
  color: #BBBBBB;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.station-divider {
  width: 1px;
  height: 40px;
  background: linear-gradient(180deg, transparent, #ddd, transparent);
  margin: 0 30px;
}

.station-price {
  font-size: 18px;
  font-weight: 700;
  color: #000000;
  margin-bottom: 4px;
}

.station-label {
  font-size: 14px;
  color: #BBBBBB;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.station-period {
  font-size: 12px;
  color: #1989fa;
  margin-top: 4px;
  padding: 2px 6px;
  background-color: #f0f9ff;
  border-radius: 4px;
}

/* 未登录提示样式 */
.login-prompt {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.login-icon {
  width: 100px;
}

/* 充电步骤样式 */
.charging-status {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30px;
  width: 100%
}

.status-icon {
  width: 100px;
  margin-bottom: 20px;
}

.charging-data {
  width: 100%;
  border-top: 1px solid #eee;
  padding-top: 20px;
  margin-top: 10px;
}

.data-item {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #f5f5f5;
  flex-direction: column;
}

.data-label {
  font-size: 12px;
  color: #bbbbbb;
}

.data-value {
  font-size: 14px;
  color: #000;
  font-weight: 500;
}

/* 电池状态显示样式 */
.battery-status {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 8rpx;
  width: 64px;
  height: 17px;
  display: block;
}

/* 剩余电量文本样式 */
.status-tips {
  font-size: 24rpx;
  color: #999;
  margin-top: 2rpx;
}

/* 连接状态样式 */
.connection-status {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 10rpx;
}

/* 状态文本样式 */
.status-text {
  font-size: 28rpx;
  color: #000;
  font-weight: 500;
  margin-bottom: 4rpx;
}

/* 状态数值样式 */
.status-desc {
  font-size: 40rpx;
  color: #4488FB;
  font-weight: 700;
  margin-bottom: 4rpx;
  display: block
}

/* 结算步骤样式 - 结算概览样式 */
.settlement-overview {
  width: 100%;
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.overview-item {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #f5f5f5;
}

.overview-item:last-child {
  border-bottom: none;
}

.overview-label {
  font-size: 14px;
  color: #666;
}

.overview-value {
  font-size: 14px;
  color: #000;
  font-weight: 500;
}

/* 按钮样式 */
.next-btn,
.operation-btn,
.pay-btn {
  width: 100%;
  height: 45px;
  border-radius: 10px;
  font-size: 16px;
  margin-top: 23px;
}

.next-btn {
  background-color: #007aff;
  color: #fff;
}

.operation-btn {
  background-color: #4cd964;
  color: #fff;
}

.operation-btn.charging {
  background: linear-gradient(to left, #C4DEFF 0%, #4488FB 100%);
}

.pay-btn {
  background: linear-gradient(to left, #C4DEFF 0%, #4488FB 100%);
  color: #fff;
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
  width: 80%;
  max-width: 300px;
  background-color: #fff;
  border-radius: 12px;
  padding: 30px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.success-icon {
  width: 60px;
  margin-bottom: 20px;
}

.popup-title {
  font-size: 18px;
  color: #000;
  font-weight: bold;
  margin-bottom: 10px;
}

.popup-desc {
  font-size: 14px;
  color: #BBBBBB;
  text-align: center;
  margin-bottom: 25px;
}

.close-btn {
  width: 100%;
  height: 40px;
  background-color: #007aff;
  color: #fff;
  border-radius: 20px;
  font-size: 16px;
}

.next-btn.scan-required {
  background: linear-gradient(270deg, #c4deff 0%, #4488fb 100%);
  opacity: 0.7;
  cursor: not-allowed;
}

/* 连接步骤样式 */
.connection-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%
}

.connection-status {
  text-align: center;
  margin-bottom: 40rpx;
  display: flex;
  flex-direction: column;
}

.status-icon {
  width: 133px;
  height: 96px;
  margin-bottom: 20rpx;
}

.car-icon {
  width: 249px;
  height: 177px;
  margin: 20rpx;
}

.status-text {
  font-size: 18px;
  font-weight: bold;
  color: #4488fb;
}

.status-desc {
  font-size: 30px;
  color: #000;
  font-weight: bold;
  height: 40px;
  width: 54.14px
}

.status-tips {
  font-size: 12px;
  color: #ccc;
}

.charging-modes {
  width: 100%;
  margin-bottom: 40rpx;
}

.mode-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #bbbbbb;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.current-price {
  font-size: 28rpx;
  color: #000;
  font-weight: normal;
}

.mode-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  height: 86px
}

.mode-item {
  width: calc(33.333% - 7px);
  margin-bottom: 10rpx;
  background: #fff;
  border-radius: 10px;
  display: flex;
  align-items: center;
  color: #000;
}

.mode-item.active {
  // border: 1px solid rgb(47,124,253);
  // color: #1890ff;
  background-color: rgb(47, 124, 253);
  color: #fff;
}

.mode-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10rpx
}

.mode-name {
  display: block;
  font-size: 28rpx;
  font-weight: bold;

}

.mode-desc {
  display: block;
  font-size: 24rpx;
  color: #BBBBBB;
  margin-top: 5rpx;
}

.mode-item.active .mode-desc {
  color: #cbdeff;
}

.risk-warning {
  width: 100%;
  margin: 20rpx;
}

.checkbox-label {
  display: flex;
  align-items: center;
}

.warning-text {
  font-size: 26rpx;
  color: #BBBBBB;
  margin-left: 10rpx;
  line-height: 1.5;
  user-select: none;
}

/* 点击反馈 */
.warning-text:active {
  opacity: 0.7;
}

/* checkbox禁用状态样式 */
.checkbox-label checkbox[disabled] {
  opacity: 0.7;
}

/* 自定义充电参数弹窗样式 */
.custom-popup {
  width: 85%;
  max-width: 400px;
  padding: 0;
}

.custom-popup .popup-title {
  padding: 20px 20px 10px 20px;
  text-align: center;
  font-size: 18px;
  font-weight: bold;
  color: #000;
}

.custom-popup .custom-input-section {
  padding: 10px 20px 20px 20px;
}

.custom-popup .custom-input-group {
  margin-bottom: 15px;
}

.custom-popup .input-label {
  display: block;
  font-size: 14px;
  color: #666;
  margin-bottom: 5px;
}

.custom-popup .custom-input {
  width: 100%;
  height: 40px;
  border: 1px solid #ddd;
  border-radius: 5px;
  padding: 0 10px;
  font-size: 14px;
  box-sizing: border-box;
}

.custom-popup .custom-hint {
  display: block;
  font-size: 12px;
  color: #999;
  margin-top: 10px;
  line-height: 1.5;
}

.popup-actions {
  display: flex;
}

.popup-btn {
  flex: 1;
  height: 44px;
  line-height: 44px;
  border: none;
  background: transparent;
  font-size: 16px;
  margin: 10px
}

.popup-btn.cancel {
  color: #666;
  border-right: 1px solid #eee;
}

.popup-btn.confirm {
  color: #4488FB;
}

.operation-btn {
  width: 100%;
  height: 88rpx;
  background-color: #4488FB;
  color: #ffffff;
  border-radius: 20rpx;
  font-size: 32rpx;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}

.operation-btn:active:not(.disabled) {
  background-color: #3a79e0;
  transform: scale(0.98);
}

/* 加载指示器样式 */
.loading-indicator {
  width: 0;
  height: 3px;
  background: linear-gradient(90deg, #fff, #fff);
  position: absolute;
  top: 0;
  left: -100%;
  transition: all 0.3s ease;
}

/* 加载动画 */
.loading-indicator.loading {
  width: 100%;
  left: 0;
  animation: loadingAnimation 1.5s infinite;
}

@keyframes loadingAnimation {
  0% {
    transform: translateX(-100%);
  }

  100% {
    transform: translateX(100%);
  }
}

.operation-btn.primary {
  background: #52c41a;
}

.operation-btn.danger {
  background: linear-gradient(to right, rgb(54, 241, 175), rgb(33, 108, 245));
}

/* 过渡效果样式 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.operation-btn.disabled {
  color: #bfbfbf !important;
  cursor: not-allowed;
  opacity: 0.7;
}

/* 充电数据显示样式 */
.charging-data {
  border-radius: 12px;
  padding: 15px;
  padding-bottom: unset;
}

.data-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10rpx;
  height: 55px
}

.data-row:last-child {
  margin-bottom: 0;
}

.data-item {
  flex: 1;
  text-align: center;
  padding: 5px;
  background: white;
  border-radius: 8px;
  margin: 0 5rpx;
}

.data-label {
  display: block;
  font-size: 12px;
  color: #bbbbbb;
  margin-bottom: 5px;
}

.data-value {
  display: block;
  font-size: 16px;
  font-weight: bold;
  color: #000;
}

.user-info {
  display: flex;
  align-items: center;
  padding: 20rpx;
  width: 100% // background-color: #E8F3FF;
    // border-radius: 12rpx;
}

.avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  margin-right: 20rpx;
  background-color: #fff;
}

.account-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.phone {
  font-size: 36rpx;
  color: #000;
  margin-bottom: 8rpx;
}

.member-badge-wrapper {
  background-color: #fff;
  padding: 4rpx 12rpx;
  border-radius: 16rpx;
  display: inline-block;
}

.member-level-text {
  font-size: 24rpx;
  color: #165DFF;
}

.member-badge {
  width: 161rpx;
  height: 41rpx;
  margin-top: 8rpx;
}

.balance-info {
  display: flex;
  align-items: center;
  margin-right: 16rpx;
}

.coin-icon {
  width: 32rpx;
  height: 32rpx;
  margin-right: 8rpx;
}

.balance {
  font-size: 36rpx;
  color: #4488fb;
  font-weight: bold;
}

.arrow-icon {
  margin-left: 8rpx;
}

/* 客服弹窗样式 */
.qrcode-container {
  margin: 20rpx 0;
  text-align: center;
}

.qrcode {
  width: 300rpx;
  height: 300rpx;
  border-radius: 10rpx;
}

.wechat-id {
  font-size: 28rpx;
  color: #000;
  margin: 20rpx 0;
  font-weight: bold;
}

/* 状态图片容器 */
.status-image-container {
  position: relative;
  height: 96px
}

/* 充电中隐藏"立即开始充电"按钮 */
.isCharging.operation-btn:not(.danger) {
  display: none !important;
}

/* 充电故障弹窗样式 */
.error-popup {
  max-width: 600rpx;
  width: 90%;
  padding: 30rpx 20rpx;
  border-radius: 12rpx;
  background: #fff;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.15);
}

.error-icon {
  width: 80rpx;
  height: 80rpx;
  margin-bottom: 20rpx;
  /* 故障图标用红色系，增强警示性 */
  filter: invert(40%) sepia(93%) saturate(7491%) hue-rotate(356deg) brightness(100%) contrast(104%);
}

.error-title {
  color: #ff4d4f;
  /* 红色标题，突出故障 */
  font-size: 32rpx;
  font-weight: 600;
  margin-bottom: 15rpx;
}

.error-desc {
  color: #666;
  font-size: 26rpx;
  line-height: 1.6;
  text-align: center;
  margin-bottom: 30rpx;
  padding: 0 10rpx;
}

.error-buttons {
  display: flex;
  gap: 20rpx;
  width: 100%;
}

.error-btn {
  flex: 1;
  height: 80rpx;
  border-radius: 40rpx;
  font-size: 28rpx;
  font-weight: 500;
  border: none;
}

/* 取消按钮：灰色，次要操作 */
.error-btn.cancel {
  background: #f5f5f5;
  color: #666;
}

/* 确认按钮：红色，主要操作（区分故障场景） */
.error-btn.confirm {
  background: #ff4d4f;
  color: #fff;
}

/* 特殊场景按钮（如"联系客服"）：蓝色 */
.error-btn.confirm.contact {
  background: #4488fb;
}

.copyright {
  font-family: 'FZLTHJW--GB1-0';
  font-size: 24rpx;
  color: #bbbbbb;
  text-align: left;
  padding: 20rpx 30rpx;
  margin-top: 20rpx;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  text-align: center;
  z-index: 10;
  background-color: #fff;
  /* 确保有背景色 */
}

/* 弹窗遮罩层 */
.dialog-overlay {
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
  overflow: visible;
  padding-top: 150px;
  /* 允许内容溢出显示 */
}

/* 弹窗容器 */
.modal-container {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  width: 85%;
  max-width: 600rpx;
  // box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: visible;
  margin-top: 40px;
}

/* 充电完成弹窗样式 */
.charge-complete-dialog {
  background-color: #ffffff;
  border-radius: 10px;
  padding: unset;
  margin: unset;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
  position: relative;
  width: 90%;
  text-align: center;
  overflow: visible;
  /* 允许内容溢出显示 */
  padding-top: 80rpx;
  /* 增加顶部内边距，为图标留出空间 */
}

.success-icon-container {
  position: absolute;
  top: -80rpx;
  left: 50%;
  transform: translateX(-50%);
  // border-radius: 50%;
  // padding: 10rpx;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 180rpx;
  height: 180rpx;
  overflow: visible;
  // background-color: #fff;
  // border: 2rpx solid #e8f5e9;
  // box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
  /* 确保图标完全显示 */
}

.success-icon-big {
  width: 100%;
  height: 100%;
}

.complete-title {
  display: block;
  text-align: center;
  font-size: 44rpx;
  font-weight: bold;
  color: #3478F6;
  margin: 20rpx 0 40rpx;
}

.info-list {
  background-color: #fff;
  border-radius: 0 0 16rpx 16rpx;
  padding: 30rpx;
  // margin-bottom: 40rpx;
  overflow: hidden;
}

.info-item {
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info-item:last-child {
  border-bottom: none;
}

.info-label {
  font-size: 32rpx;
  color: #666666;
  flex: 2;
  text-align: left;
}

.info-value {
  font-size: 32rpx;
  color: #333333;
  font-weight: 500;
  text-align: right;
  flex: 1;
}

/* 关闭按钮 */
.close-btn {
  position: absolute;
  top: 20rpx;
  right: 20rpx;
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  //background-color: #f0f0f0;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
}

.close-btn text {
  font-size: 48rpx;
  color: #666;
  font-weight: 300;
  line-height: 1;
}

.close-btn:active {
  background-color: #e0e0e0;
}

.thank-you-section {
  background-color: #4488fb;
  color: #c4e4ff;
  text-align: center;
  padding: 24rpx;
  border-radius: 0 0 10px 10px;
  // margin-top: 20rpx;
  display: flex;
  flex-direction: column;
}

.thank-you-section text {
  font-size: 28rpx;
}

/* 底部固定按钮容器样式 */
.fixed-bottom-button {
  position: fixed;
  bottom: 60rpx;
  /* 为版权信息留出空间 */
  left: 0;
  right: 0;
  padding: 20rpx 30rpx;
  // background-color: #fff;
  // box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
  z-index: 100;
  /* 适配iOS底部安全区域 */
  // padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
}

/* 统一的底部按钮样式 */
.bottom-button {
  width: 100%;
  height: 88rpx;
  border-radius: 44rpx;
  font-size: 32rpx;
  font-weight: 500;
  border: none;
  transition: all 0.3s ease;
}

/* 蓝色主按钮 */
.bottom-button.primary {
  background-color: #1890ff;
  color: #fff;
}

/* 绿色成功按钮 */
.bottom-button.success {
  background-color: #52c41a;
  color: #fff;
}

/* 红色危险按钮 */
.bottom-button.danger {
  background: linear-gradient(to right, rgb(54, 241, 175), rgb(33, 108, 245));
  color: #fff;
}

/* 禁用状态 */
.bottom-button.disabled {
  background-color: #d9d9d9;
  color: #bfbfbf;
}

/* 按钮点击效果 */
.bottom-button:active:not(.disabled) {
  transform: scale(0.98);
}

/* 自定义弹窗遮罩 */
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

/* 需求响应弹窗样式 */
.demand-response-container {
  width: 88%;
  max-width: 400px;
  padding: 0;
  border-radius: 10px;
  background: linear-gradient(to bottom, #c4deff, #ffffff);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
  overflow: hidden;
  position: relative;
  animation: slideUp 0.3s ease-out;
}

/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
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

/* 顶部图标容器 */
.popup-icon-container {
  position: absolute;
  top: -30px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 60px;
  background-color: #ffffff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.popup-icon {
  background: linear-gradient(135deg, #1989fa, #096dd9);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 标题区域 */
.demand-response-header {
  text-align: center;
  padding-top: 20px;
  padding-bottom: 16px;
  // background: linear-gradient(135deg, #e6f7ff, #f0f9ff);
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

/* 内容区域 */
.demand-response-content {
  padding: 20px 24px 20px;
}

.demand-response-text {
  font-size: 14px;
  line-height: 1.6;
  text-align: justify;
  padding: 12px 8px;
  border-radius: 8px;
  margin: 10px 0;
  transition: all 0.3s ease;
}

/* 按钮区域 */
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

/* 自定义复选框样式 */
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

/* 复选框 */
.demand-response-checkbox {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 24px 24px;
}

.checkbox-label {
  color: #909399;
  margin-left: 6px;
  font-size: 12px;
}

/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.demand-response-container {
  animation: fadeIn 0.3s ease-out;
}



/* 滑块区域样式 */
.demand-response-slider {
  margin: 20px 0;
  padding: 0 20px;
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

.slider-label {
  font-size: 17px;
  color: #333;
  margin-bottom: 20px;
  display: block;
  text-align: center;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.response-percentage {
  color: #1989fa;
  font-weight: bold;
  font-size: 22px;
  margin-left: 8px;
  text-shadow: 0 1px 2px rgba(25, 137, 250, 0.2);
}

/* 滑块容器样式 */
.slider-container {
  padding: 0 20px;
}

.slider-wrapper {
  margin: 10px 0;
  position: relative;
}

/* 自定义滑块样式 */
.custom-slider-track {
  width: 100%;
  height: 40px;
  position: relative;
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 0 10px;
  box-sizing: border-box;
}

.slider-track-background {
  width: calc(100% - 20px);
  height: 3px;
  background-color: #e8e8e8;
  border-radius: 1.5px;
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
}

.slider-track-active {
  height: 3px;
  background-color: #1989fa;
  border-radius: 1.5px;
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  transition: width 0.2s ease;
}

.slider-thumb {
  width: 20px;
  height: 20px;
  background-color: #ffffff;
  border: 2px solid #1989fa;
  border-radius: 50%;
  position: absolute;
  margin-left: -10px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  touch-action: none;
  z-index: 10;
}

/* 刻度样式 - 文字在刻度下方 */
.slider-ticks {
  display: flex;
  justify-content: space-between;
  padding: 0 10px;
  margin-top: 10px;
  position: relative;
}

.tick {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  width: 0;
  flex-grow: 1;
}

.tick-mark {
  width: 6px;
  height: 6px;
  background-color: #ccc;
  border-radius: 50%;
  margin-bottom: 6px;
  transition: all 0.2s ease;
}

.tick-mark.active {
  background-color: #1989fa;
  width: 10px;
  height: 10px;
}

.tick-value {
  font-size: 12px;
  color: #666;
  transition: all 0.2s ease;
  text-align: center;
  line-height: 1.2;
  white-space: nowrap;
}

.tick-value.active {
  color: #1989fa;
  font-weight: bold;
}

/* 数值提示气泡 */
.demand-response-slider::after {
  content: '';
  display: block;
  height: 8px;
}

/* 确认按钮样式 */
.confirm-btn {
  background: linear-gradient(135deg, #1989fa, #409eff);
  color: white;
  text-align: center;
  padding: 12px 0;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 500;
  margin: 20px 15px;
  box-shadow: 0 4px 12px rgba(25, 137, 250, 0.3);
  transition: all 0.3s ease;
}

.confirm-btn:active {
  transform: scale(0.98);
  box-shadow: 0 2px 6px rgba(25, 137, 250, 0.3);
}

/* 客服弹窗样式 */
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
  z-index: 9999;
}

.customer-service-popup {
  width: 80%;
  max-width: 500rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.2);
}

.popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx;
  border-bottom: 1rpx solid #e0e0e0;
}

.popup-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333333;
}

.popup-content {
  background-color: white;
  border-radius: 16px;
  padding: 24px;
  width: 80%;
  max-width: 320px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.popup-text {
  font-size: 28rpx;
  color: #333333;
  margin-bottom: 32rpx;
  line-height: 1.5;
}

.qrcode-image {
  width: 280rpx;
  height: 280rpx;
  margin: 0 auto 24rpx;
  border-radius: 8rpx;
}

.wechat-id {
  font-size: 28rpx;
  color: #333333;
  font-weight: 600;
  margin-bottom: 16rpx;
  display: block;
}

.popup-tip {
  font-size: 24rpx;
  color: #999999;
  line-height: 1.5;
}

.popup-footer {
  padding: 0 24rpx 24rpx;
}

.confirm-btn {
  width: 100%;
  height: 88rpx;
  background-color: #4488FB;
  color: #ffffff;
  font-size: 32rpx;
  font-weight: 500;
  border-radius: 44rpx;
  border: none;
  margin: 0;
}

.confirm-btn:active {
  background-color: #3a79e0;
  transform: scale(0.98);
}

/* 响应式调整 */
@media screen and (max-width: 375px) {
  .customer-service-popup {
    width: 90%;
  }

  .qrcode-image {
    width: 240rpx;
    height: 240rpx;
  }
}

/* 客服弹窗样式 - 覆盖原有样式 */
.popup-content {
  background-color: white !important;
  border-radius: 16px !important;
  padding: 24px !important;
  width: 80% !important;
  max-width: 320px !important;
  text-align: center !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15) !important;
}

.popup-title {
  font-size: 18px !important;
  font-weight: bold !important;
  color: #333 !important;
  display: block !important;
  margin-bottom: 12px !important;
}

.popup-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  display: block;
  margin-bottom: 20px;
}

.qrcode-container {
  margin: 20px 0;
  padding: 16px;
  background-color: #f8f8f8;
  border-radius: 12px;
}

.qrcode {
  width: 160px;
  height: 160px;
}

.wechat-id {
  font-size: 14px !important;
  color: #333 !important;
  display: block !important;
  margin: 12px 0 24px !important;
}
</style>
