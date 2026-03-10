<template>
  <view class="page-container">
    <!-- 导航栏 -->
    <view class="custom-nav">
      <view class="nav-back" @click="onBackClick">
        <uni-icons type="left" size="24" color="#ffffff"></uni-icons>
      </view>
      <view class="nav-title">扫码充电</view>

    </view>

    <!-- 主相机区域 -->
    <view class="camera-container">
      <camera class="camera-view" mode="scanCode" device-position="back" :flash="flashEnabled ? 'torch' : 'off'"
        @error="handleCameraError" @initdone="onCameraInit" :zoom="zoomLevel" :exposure="exposureLevel"
        @scancode="onScanCodeSuccess" @click="handleCameraClick">
        <!-- 扫描框 -->
        <view class="scan-frame-container">
          <view class="scan-frame" :style="{ width: frameSize + 'px', height: frameSize + 'px' }" @click="triggerFocus">
            <!-- 四角标记 -->
            <view class="corner top-left"></view>
            <view class="corner top-right"></view>
            <view class="corner bottom-left"></view>
            <view class="corner bottom-right"></view>

            <!-- 扫描线动画 -->
            <view class="scan-line" v-if="isScanning" :style="{
              transform: `translateY(${scanLinePosition}px)`,
              width: frameSize + 'px'
            }"></view>

            <!-- 对焦指示器 -->
            <view class="focus-indicator" v-if="isFocusing"></view>
          </view>
        </view>


      </camera>
    </view>

    <!-- 底部功能按钮区域 - 重新布局和美化 -->
    <view class="action-panel">
      <!-- 功能按钮组 -->
      <view class="action-buttons">
        <!-- 手电筒按钮 -->
        <view class="action-btn" @click="toggleFlash" :class="{ 'active': flashEnabled, 'disabled': !hasFlash }">
          <view class="btn-icon">
            <uni-icons :type="flashEnabled ? 'flashlight-filled' : 'flashlight'" size="28"></uni-icons>
          </view>
          <text class="btn-label">{{ flashEnabled ? '关闭手电筒' : '手电筒' }}</text>
        </view>

        <!-- 手动输入按钮 -->
        <view class="action-btn" @click="switchToManualInput">
          <view class="btn-icon">
            <uni-icons type="edit" size="28"></uni-icons>
          </view>
          <text class="btn-label">手动输入</text>
        </view>

        <!-- 相册选择按钮 -->
        <view class="action-btn" @click="chooseImageFromGallery" :class="{ 'disabled': !supportGallery }">
          <view class="btn-icon">
            <uni-icons type="image" size="28"></uni-icons>
          </view>
          <text class="btn-label">相册选择</text>
        </view>
      </view>

      <!-- 底部装饰条 -->
      <view class="bottom-decoration"></view>
    </view>

    <!-- 智能提示卡片 -->
    <!-- <view class="smart-tip" v-if="showSmartTip">
      <view class="tip-content">
        <uni-icons type="lightbulb" size="20" color="#ff9800"></uni-icons>
        <text class="tip-text">{{ currentTip }}</text>
        <view class="tip-close" @click="showSmartTip = false">
          <uni-icons type="close" size="16" color="#999"></uni-icons>
        </view>
      </view>
    </view> -->

    <!-- 扫码失败弹窗 -->
    <view class="fail-backdrop" v-if="showFailPopup">
      <view class="fail-modal">
        <view class="fail-icon">
          <uni-icons type="error" size="40" color="#f56c6c"></uni-icons>
        </view>
        <view class="fail-message">
          {{ errorType === 'occupied' ? '该充电桩正在使用中，请确认充电已完成、拔下枪头后重试' : (errorType === 'fault' ? '该充电桩目前处于异常状态，请选择其他充电桩' : '不是有效的充电桩编号') }}<br>
        </view>
        <view class="fail-buttons">
          <button class="fail-btn retry" @click="handleRetry">重新扫码</button>
          <button class="fail-btn manual" @click="handleManualInput">手动输入</button>
        </view>
      </view>
    </view>



    <!-- 手动输入弹窗 -->
    <view class="input-backdrop" v-if="showManualInput">
      <view class="input-modal">
        <view class="input-header">
          <text>输入充电桩编号</text>
          <view class="input-close" @click="showManualInput = false">
            <uni-icons type="close" size="20" color="#999"></uni-icons>
          </view>
        </view>

        <view class="input-content">
          <input type="text" v-model="pileNumber" placeholder="请输入编号（如CP12345678）" @input="validateInput"
            @blur="validateInput" maxlength="16" class="number-input" />
          <text class="input-hint"
            :class="{ 'valid': isInputValid, 'invalid': !isInputValid && pileNumber.length > 0 }">
            <!-- {{ isInputValid ? '格式正确（2位前缀+6-14位数字）' : '请输入8-16位：2位字母前缀+数字' }} -->
          </text>
        </view>

        <view class="input-actions">
          <button class="input-cancel" @click="showManualInput = false">取消</button>
          <button class="input-confirm" @click="confirmManualInput" :disabled="!isInputValid || navigationLock">
            确认
          </button>
        </view>
      </view>
    </view>

    <!-- 图片处理中弹窗 -->
    <view class="loading-backdrop" v-if="isImageProcessing">
      <view class="loading-modal">
        <uni-icons type="spinner" size="36" color="#ffffff" animation="spin"></uni-icons>
        <text class="loading-text">正在识别图片中的二维码...</text>
      </view>
    </view>
  </view>
</template>

<script>
import { mapState } from 'vuex'
import { getPileInfoByQrId, getFirstChargingRecordByUserId } from '@/api/devices.js'
export default {
  props: {
    selected: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      // 扫描状态管理 - 自动启动
      isScanning: false,
      scanLinePosition: 0,
      scanTimer: null,
      cameraInitError: false,

      // 弹窗控制
      showFailPopup: false,
      showManualInput: false,
      isImageProcessing: false,

      // 相机配置
      cameraContext: null,
      hasCameraPermission: false,
      isCameraInitialized: false,
      zoomLevel: 1.0,
      exposureLevel: 0,
      frameSize: 260,

      // 设备功能
      flashEnabled: false,
      hasFlash: true,
      supportGallery: true,

      // 交互状态
      isFocusing: false,
      navigationLock: false,
      navigationTimeout: null,

      // 提示系统
      showSmartTip: false,

      // 手动输入
      pileNumber: '',
      isInputValid: false,

      // 行业标准前缀库


      // 充电桩信息存储
      // scannedInfo: null,
      peakValleyData: [],
      errorType: ''
    };
  },

  computed: {
    ...mapState({
      userInfo: state => state.userInfo
    }),
  },

  onLoad() {
    this.cameraContext = uni.createCameraContext(this);
    this.checkPermissions();
    this.checkDeviceCapabilities();
  },

  onUnload() {
    this.stopScan();
    this.flashEnabled = false;
    if (this.navigationTimeout) clearTimeout(this.navigationTimeout);
  },

  methods: {
    // 导航操作
    onBackClick() {
      // 返回上一页
      try {
        uni.navigateBack({
          delta: 1,
          fail: (err) => {
            console.error('返回失败:', err);
            // 如果返回失败，跳转到首页
            uni.redirectTo({
              url: '/pages/index/index'
            });
          }
        });
      } catch (error) {
        console.error('返回操作异常:', error);
        // 异常时跳转到首页
         uni.redirectTo({
          url: '/pages/index/index'
        });
      }
    },

    // 权限管理
    checkPermissions() {
      uni.getSetting({
        success: (res) => {
          this.hasCameraPermission = res.authSetting['scope.camera'] || false;
          if (!this.hasCameraPermission) {
            this.requestCameraPermission();
          } else if (this.isCameraInitialized && !this.isScanning) {
            // 如果权限已存在且相机已初始化，立即启动扫描
            this.startScan();
          }
        }
      });
    },

    requestCameraPermission() {
      uni.authorize({
        scope: 'scope.camera',
        success: () => {
          this.hasCameraPermission = true;
          // 权限获取成功后，立即检查相机是否已初始化
          if (!this.isScanning) {
            if (this.isCameraInitialized) {
              // 如果相机已初始化，立即启动扫描
              this.startScan();
            } else {
              // 如果相机未初始化，等待相机初始化后启动扫描
              // 这里不需要额外的定时器，因为相机初始化后会调用 onCameraInit 方法
              // onCameraInit 方法会检查权限状态并启动扫描
            }
          }
        },
        fail: () => {
          uni.showModal({
            title: '权限不足',
            content: '扫码需要相机权限，请在设置中开启',
            confirmText: '去设置',
            success: (res) => {
              if (res.confirm) uni.openSetting();
            }
          });
        }
      });
    },

    // 相机区域点击处理 - 作为备用方案
    handleCameraClick() {
      // 当相机初始化错误且未在扫描状态时，点击屏幕重新开始
      if (this.cameraInitError && !this.isScanning) {
        // 重置错误状态
        this.cameraInitError = false;
        // 重新检查权限并尝试初始化相机
        this.checkPermissions();
        // 如果权限已获取，直接开始扫描
        if (this.hasCameraPermission && this.isCameraInitialized) {
          this.startScan();
        }
      } else if (!this.isScanning && this.isCameraInitialized) {
        // 非错误状态下，如果没有在扫描且相机已初始化，也可以通过点击开始扫描
        this.startScan();
      }
    },

    // 设备检测
    checkDeviceCapabilities() {
      uni.getSystemInfo({
        success: (res) => {
          this.hasFlash = res.hasFlash !== undefined ? res.hasFlash : true;
          if (res.model.includes('iPhone')) this.frameSize = 280;
          else if (res.model.includes('iPad')) this.frameSize = 320;
          this.supportGallery = res.platform === 'android' || res.platform === 'ios';
        }
      });
    },

    // 相机初始化 - 自动启动扫描
    onCameraInit() {
      this.isCameraInitialized = true;
      this.cameraInitError = false;

      setTimeout(() => this.triggerFocus(), 1000);

      // 相机初始化后立即检查权限并启动扫描
      if (this.hasCameraPermission && !this.isScanning) {
        this.startScan();
      } else if (!this.hasCameraPermission) {
        // 如果没有权限，尝试请求权限
        this.requestCameraPermission();
      }
    },

    // 错误处理
    handleCameraError(e) {
      console.error('相机错误:', e.detail);
      this.stopScan();
      this.cameraInitError = true;
      let errorMsg = "相机无法启动，请重试";

      if (e.detail.errMsg.includes('权限')) {
        errorMsg = "相机权限被拒绝，请重新授权";
        this.currentTip = errorMsg;
        this.showSmartTip = true;
      } else if (e.detail.errMsg.includes('摄像头')) {
        errorMsg = "未检测到可用摄像头";
      } else if (e.detail.errMsg.includes('fail')) {
        errorMsg = "相机启动失败，请确保应用有足够权限并尝试重启应用";
      }

      uni.showModal({
        title: '相机错误',
        content: errorMsg,
        showCancel: false,
        confirmText: '确定',
        success: (res) => {
          if (res.confirm && e.detail.errMsg.includes('权限')) {
            uni.openSetting();
          }
        }
      });
    },

    // 开始扫描 - 自动启动，无需手动触发
    startScan() {
      if (!this.hasCameraPermission) {
        this.requestCameraPermission();
        return;
      }
      if (!this.isCameraInitialized) {
        return;
      }

      this.navigationLock = false;
      this.isScanning = true;
      this.detectionActive = false;
      this.detectionPoints = [];
      this.scanLinePosition = 0;

      this.startScanAnimation();
      // 移除了与已删除UI元素相关的检测逻辑
    },

    startScanAnimation() {
      if (this.scanTimer) clearInterval(this.scanTimer);
      this.scanTimer = setInterval(() => {
        if (!this.isScanning) return;
        this.scanLinePosition += 2;
        if (this.scanLinePosition > this.frameSize) this.scanLinePosition = 0;
      }, 20);
    },



    // 扫码结果处理
    onScanCodeSuccess(e) {
      if (!this.isScanning || this.navigationLock || !e.detail.result) return;
      this.handleScanSuccess(e.detail.result);
    },



    stopScan() {
      this.isScanning = false;
      if (this.scanTimer) clearInterval(this.scanTimer);
    },

    // 扫码业务逻辑
    async handleScanSuccess(result) {
      if (!this.isScanning || this.navigationLock) return;
      this.navigationLock = true;
      this.stopScan();
      console.log('二维码内容:', result)


      const qrId = this.extractqrId(result);
      console.log('提取的充电桩编号:', qrId);

      try {
        const isValid = await this.verifyQrCodeWithServer(qrId);
        if (isValid) this.handleValidStation(qrId);
        else {
          this.showFailPopup = true;
          this.navigationLock = false;
        }
      } catch (error) {
        console.error('验证错误:', error);
        uni.showToast({ title: '网络错误，请重试', icon: 'error', duration: 2000 });
        this.navigationLock = false;
      }
    },


    extractqrId(result) {
      let qrId = '';
      const textContent = typeof result === 'string' ? result : JSON.stringify(result);

      // 从URL提取
      try {
        if (textContent.includes('http')) {
          const queryStart = textContent.indexOf('?');
          let queryString = '';
          if (queryStart !== -1) {
            queryString = textContent.substring(queryStart + 1);
          }

          // 尝试从查询参数中提取qrId
          const paramKeys = ['qrId', 'id', 'code', 'pile', 'qrId', 'cpId'];
          const params = {};
          if (queryString) {
            const queryParams = queryString.split('&');
            for (const param of queryParams) {
              const [key, value] = param.split('=');
              if (key && value) {
                const decodedKey = decodeURIComponent(key);
                const decodedValue = decodeURIComponent(value);
                params[decodedKey] = decodedValue;
              }
            }
          }

          // 查找有效的参数值
          for (const key of paramKeys) {
            const paramValue = params[key];
            if (paramValue && this.isValidqrId(paramValue, true)) {
              qrId = paramValue;
              break;
            }
          }

          // 从路径中提取
          if (!qrId) {
            let pathname = textContent;
            if (pathname.includes('//')) {
              pathname = pathname.split('//')[1];
              const pathStart = pathname.indexOf('/');
              if (pathStart !== -1) {
                pathname = pathname.substring(pathStart);
              } else {
                pathname = '';
              }
            }

            const pathParts = pathname.split('/').filter(part => part);
            const pathCandidate = pathParts.find(part => this.isValidqrId(part, true));
            if (pathCandidate) {
              qrId = pathCandidate;
            }
          }
        }
      } catch (e) {
        console.log('URL解析失败:', e);
      }

      // 后备方案提取qrId
      if (!qrId && textContent.includes('qrId=')) {
        try {
          const qrIdMatch = textContent.match(/qrId=([^&?]+)/i);
          if (qrIdMatch && qrIdMatch[1]) {
            const qrIdValue = decodeURIComponent(qrIdMatch[1]);
            if (this.isValidqrId(qrIdValue, true)) {
              qrId = qrIdValue;
            }
          }
        } catch (e) {
          console.log('后备方案解析失败:', e);
        }
      }

      // 从JSON提取
      if (!qrId) {
        try {
          const jsonData = typeof result === 'object' ? result : JSON.parse(textContent);
          const jsonKeys = ['id', 'code', 'pileNumber', 'qrId', 'cpId'];
          for (const key of jsonKeys) {
            if (jsonData[key] && this.isValidqrId(jsonData[key], true)) {
              qrId = jsonData[key];
              break;
            }
          }
        } catch (e) { console.log('JSON解析失败:', e); }
      }

      // 纯文本提取
      if (!qrId) {
        const cleaned = textContent.replace(/[^A-Za-z0-9]/g, '');
        if (this.isValidqrId(cleaned, true)) qrId = cleaned;
      }

      return qrId;
    },

    // 验证充电桩编号
    isValidqrId(qrId, loose = false) {
      if (!qrId || typeof qrId !== 'string') return false;

      const trimmedId = qrId.trim();
      if (trimmedId.length < 8) return false;

      return /^[A-Za-z0-9]+$/.test(trimmedId);
    },

    verifyQrCodeWithServer(qrId) {
      return new Promise((resolve) => {
        if (!this.isValidqrId(qrId)) {
          this.errorType = 'invalid';
          return resolve(false);
        }

        getPileInfoByQrId(qrId, this.userInfo.userId).then(res => {
          const result = res;
          console.log('查询充电桩信息:', result);
          // 检查是否返回"充电桩已被占用"的状态
          if ((result && result.status == 400) || (result.message && result.message.includes('当前桩正在充电'))) {
            this.errorType = 'occupied';
            resolve(false);
            console.log('充电桩已被占用:', this.errorType);
            return;
          }
          // 检查是否返回"当前桩故障"的状态
          if (result && result.status == 300) {
            this.errorType = 'fault';
            resolve(false);
            console.log('充电桩故障:', this.errorType);
            return;
          }

          const isValid = result && result.status === 200;

          if (isValid) {
            // 检查充电桩状态是否为"已被占用"
            // if (result.data && result.data.status === 'occupied') {
            //   this.errorType = 'occupied';
            //   resolve(false);
            //   return;
            // }
            this.scannedInfo = result.data;
            // resolve(true);

            // if (result.data.chargingPile) {
            //   this.scannedInfo = {
            //     chargingPile: result.data.chargingPile,
            //     pileNumber: result.data.chargingPile.pileNo || qrId,
            //     qrId: result.data.qrId
            //   };

            //   console.log('查询充电桩信息成功:', result.data, this.scannedInfo);

            //   if (result.data.consumptionElectricityPrices) {
            //     this.peakValleyData = result.data.consumptionElectricityPrices;
            //   }
            // } else {
            //   this.scannedInfo = result.data;
            //   if (!this.scannedInfo.pileNumber) {
            //     this.scannedInfo.pileNumber = qrId;
            //   }
            // }

            // if (this.peakValleyData && this.$store && typeof this.$store.commit === 'function') {
            //   try {
            //     this.$store.commit('$uStore', {
            //       name: 'peakValleyData',
            //       value: this.peakValleyData
            //     });
            //   } catch (error) {
            //     console.error('存储谷平峰数据到store失败:', error);
            //   }
            // }
          }

          resolve(isValid);
        }).catch(error => {
          console.error('查询充电桩信息失败:', error);
          this.errorType = 'invalid';
          resolve(false);
        });
      });
    },

    handleValidStation(qrId) {
      console.log('this.scannedInfo-------------------------------', this.scannedInfo)
      // const electricityPrice = this.scannedInfo?.price;

      // const stationData = {
      //   qrId,
      //   name: this.scannedInfo?.pileName,
      //   type: 'DEFAULT',
      //   price: electricityPrice,
      //   timestamp: new Date().toISOString(),
      //   chargingPile: this.scannedInfo?.chargingPile,
      //   consumptionElectricityPrices: this.peakValleyData,
      //   pileNumber: this.scannedInfo?.pileNumber || qrId,
      //   qrId: this.scannedInfo?.qrId,
      //   originalData: this.scannedInfo
      // };

      // uni.setStorageSync('currentStation', stationData);
      // uni.setStorageSync('scannedqrId', qrId);
      // const pileNumber = this.scannedInfo?.pileNumber || qrId;
      // uni.setStorageSync('scannedPile', { id: pileNumber });

      // if (this.$store && typeof this.$store.commit === 'function') {
      try {
        this.$store.commit('$uStore', {
          name: 'scannedPileInfo',
          value: this.scannedInfo
        });
        // console.log('this.$store && typeof this.$store.commit === ,9090', this.scannedPileInfo, this.scannedInfo)
        // this.$store.commit('$uStore', {
        //   name: 'pileNumber',
        //   value: pileNumber
        // });
      } catch (error) {
        console.error('存储充电桩信息到store失败:', error);
      }
      // }

      // uni.$emit('scanSuccess:charging', this.scannedInfo);
      uni.showToast({ title: `扫码成功: ${qrId}`, icon: 'none', duration: 1500 });
      uni.redirectTo({ url: `/charging/charging-detail?step=2&qrId=${qrId}` });
    },

    // 相机控制
    triggerFocus() {
      if (!this.isCameraInitialized) return;
      this.isFocusing = true;

      if (typeof this.cameraContext.focus === 'function') {
        const { windowWidth, windowHeight } = uni.getSystemInfoSync();
        this.cameraContext.focus({
          x: windowWidth / 2 / windowWidth,
          y: windowHeight / 2 / windowHeight,
          complete: () => {
            setTimeout(() => this.isFocusing = false, 800);
          }
        });
      } else {
        setTimeout(() => this.isFocusing = false, 800);
      }
    },

    // 手电筒控制
    toggleFlash() {
      if (!this.hasFlash) {
        uni.showToast({
          title: '设备不支持手电筒功能',
          icon: 'none',
          duration: 2000
        });
        return;
      }
      this.flashEnabled = !this.flashEnabled;
      if (this.isScanning) setTimeout(() => this.triggerFocus(), 300);
    },

    // 手动输入
    switchToManualInput() {
      this.stopScan();
      this.pileNumber = '';
      this.isInputValid = false;
      this.showManualInput = true;
      this.$nextTick(() => {
        this.showManualInput = true;
      });
    },

    // 输入验证
    validateInput() {
      this.isInputValid = this.isValidqrId(this.pileNumber);
      this.$forceUpdate();
    },

    // 确认手动输入
    async confirmManualInput() {
      const finalValidation = this.isValidqrId(this.pileNumber);
      if (!finalValidation || this.navigationLock) return;

      this.navigationLock = true;
      this.showManualInput = false;
      uni.showLoading({ title: '正在验证...' });

      try {
        const isValid = await this.verifyQrCodeWithServer(this.pileNumber);

        console.log('验证二维码结果:', isValid);

        if (isValid) {
          this.handleValidStation(this.pileNumber);
          uni.hideLoading();
        } else {
          uni.hideLoading();
          this.showFailPopup = true;
          this.navigationLock = false;
        }
      } catch (error) {
        console.error('验证二维码失败:', error);
        uni.hideLoading();
        uni.showToast({ title: '网络错误，请重试', icon: 'error', duration: 2000 });
        this.navigationLock = false;
      }
    },

    // 弹窗操作
    handleRetry() {
      this.showFailPopup = false;
      this.navigationLock = false;
      setTimeout(() => this.startScan(), 300);
    },

    handleManualInput() {
      this.showFailPopup = false;
      this.navigationLock = false;
      setTimeout(() => this.switchToManualInput(), 300);
    },

    // 从相册选择图片
    chooseImageFromGallery() {
      if (!this.supportGallery) {
        uni.showToast({
          title: '当前设备不支持相册选择',
          icon: 'none',
          duration: 2000
        });
        return;
      }

      // 停止相机扫描
      this.stopScan();

      // 选择图片
      uni.chooseImage({
        count: 1,
        sizeType: ['original', 'compressed'],
        sourceType: ['album'],
        success: (res) => {
          const tempFilePath = res.tempFilePaths[0];
          this.isImageProcessing = true;

          // 识别图片中的二维码（增加超时处理）
          const scanTimeout = setTimeout(() => {
            this.isImageProcessing = false;
            uni.showToast({
              title: '识别超时，请重试',
              icon: 'error',
              duration: 2000
            });
          }, 10000); // 10秒超时

          uni.scanCode({
            img: tempFilePath,
            success: (scanRes) => {
              clearTimeout(scanTimeout);
              this.isImageProcessing = false;

              if (scanRes.result) {
                this.handleScanSuccess(scanRes.result);
              } else {
                uni.showToast({
                  title: '未识别到二维码',
                  icon: 'error',
                  duration: 2000
                });
                // 3秒后自动重新开始扫描
                setTimeout(() => this.startScan(), 3000);
              }
            },
            fail: (err) => {
              clearTimeout(scanTimeout);
              this.isImageProcessing = false;
              console.error('识别图片中的二维码失败:', err);

              // 更具体的错误提示
              let errorMsg = '无法识别图片中的二维码';
              if (err.errMsg.includes('no code')) {
                errorMsg = '图片中未发现二维码';
              } else if (err.errMsg.includes('blur')) {
                errorMsg = '二维码模糊，请选择清晰图片';
              } else if (err.errMsg.includes('permission')) {
                errorMsg = '需要相册权限才能识别';
              }

              uni.showToast({
                title: errorMsg,
                icon: 'none',
                duration: 2500
              });

              // 3秒后自动重新开始扫描
              setTimeout(() => this.startScan(), 3000);
            }
          });
        },
        fail: (err) => {
          console.error('选择图片失败:', err);
          // 不是用户取消操作才显示错误
          if (!err.errMsg.includes('cancel')) {
            uni.showToast({
              title: '选择图片失败，请重试',
              icon: 'error',
              duration: 2000
            });
          }
          // 重新开始扫描
          setTimeout(() => this.startScan(), 1000);
        }
      });
    }
  }
};
</script>

<style scoped>
/* 基础容器样式 */
.page-container {
  width: 100%;
  height: 100vh;
  background-color: transparent;
  color: #ffffff;
  position: relative;
  overflow: hidden;
}

/* 导航栏 */
.custom-nav {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
  box-sizing: border-box;
  z-index: 100;
  margin-top: 20px;
}

.nav-back,
.nav-help {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(4px);
  transition: all 0.2s ease;
}

.nav-back:active,
.nav-help:active {
  background-color: rgba(0, 0, 0, 0.5);
  transform: scale(0.95);
}

.nav-title {
  font-size: 18px;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
  width: 100%;
  text-align: center;
  padding-right: 40px
}

/* 相机容器 */
.camera-container {
  width: 100%;
  height: 100%;
  position: relative;
}

.camera-view {
  width: 100%;
  height: 100%;
}

/* 扫描框容器 */
.scan-frame-container {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

/* 扫描框 */
.scan-frame {
  position: relative;
  overflow: hidden;
  pointer-events: auto;
  z-index: 10;
}

/* 角落标记 */
.corner {
  width: 28px;
  height: 28px;
  position: absolute;
  border: 6px solid #409eff;
  background-color: transparent;
  z-index: 20;
}

.top-left {
  top: -2px;
  left: -2px;
  border-right: none;
  border-bottom: none;
}

.top-right {
  top: -2px;
  right: -2px;
  border-left: none;
  border-bottom: none;
}

.bottom-left {
  bottom: -2px;
  left: -2px;
  border-right: none;
  border-top: none;
}

.bottom-right {
  bottom: -2px;
  right: -2px;
  border-left: none;
  border-top: none;
}

/* 扫描线 */
.scan-line {
  height: 3px;
  background-color: #409eff;
  box-shadow: 0 0 12px 3px rgba(64, 158, 255, 0.9);
  position: absolute;
  top: 0;
  left: 0;
  transition: transform 0.1s linear;
}

/* 对焦指示器 */
.focus-indicator {
  width: 60px;
  height: 60px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border: 2px solid #00ff00;
  border-radius: 4px;
  animation: focusPulse 1.2s infinite;
  z-index: 30;
}

@keyframes focusPulse {
  0% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }

  50% {
    opacity: 0.7;
    transform: translate(-50%, -50%) scale(1.2);
  }

  100% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}

/* 扫描状态提示 */
.scan-status {
  position: absolute;
  top: calc(50% + 150px);
  left: 0;
  right: 0;
  text-align: center;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.95);
  z-index: 10;
  padding: 8px 16px;
  border-radius: 12px;
  margin: 0 20px;
  background-color: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(4px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

.status-warning {
  color: #ff9800;
  display: block;
  margin-top: 5px;
  font-size: 14px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.7);
  transition: color 0.3s ease;
}

.status-warning:active {
  color: #ffb74d;
}

.status-info {
  color: #4fc3f7;
  display: block;
  margin-top: 5px;
  font-size: 14px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.7);
}

/* 点击区域增强 */
.scan-status .status-warning {
  cursor: pointer;
  padding: 4px 0;
}

.scan-status .status-warning:active {
  transform: scale(0.98);
  opacity: 0.9;
}

/* 扫描状态提示动画 */
.scan-status {
  animation: statusFadeIn 0.5s ease-out;
}

@keyframes statusFadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 检测点 */
.detection-point {
  position: absolute;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  box-shadow: 0 0 3px 1px currentColor;
  z-index: 15;
  animation: pointFade 1.5s forwards;
}

@keyframes pointFade {
  0% {
    opacity: 1;
    transform: scale(1);
  }

  100% {
    opacity: 0;
    transform: scale(2);
  }
}

/* 底部功能面板 - 重新设计 */
.action-panel {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px 0 30px;
  z-index: 100;
  background: linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.5));
}

/* 功能按钮组 - 水平排列三个按钮 */
.action-buttons {
  display: flex;
  justify-content: center;
  gap: 40px;
  /* 按钮间距 */
  padding: 0 20px;
}

/* 按钮样式 - 统一设计 */
.action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  opacity: 0.95;
  transition: all 0.25s ease;
  cursor: pointer;
  width: 80px;
  /* 固定宽度确保排列整齐 */
}

/* 按钮图标容器 - 重点美化 */
.btn-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  color: #ffffff;
}

/* 按钮文本 */
.btn-label {
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  transition: all 0.2s ease;
}

/* 手电筒激活状态 */
.action-btn.active .btn-icon {
  background-color: rgba(255, 215, 0, 0.3);
  /* 金色调表示激活 */
  border-color: rgba(255, 215, 0, 0.5);
  color: #ffd700;
  box-shadow: 0 0 15px rgba(255, 215, 0, 0.5);
}

.action-btn.active .btn-label {
  color: #ffd700;
}

/* 禁用状态 */
.action-btn.disabled {
  opacity: 0.5;
  pointer-events: none;
}

.action-btn.disabled .btn-icon {
  background-color: rgba(255, 255, 255, 0.08);
  box-shadow: none;
}

/* 按钮交互效果 */
.action-btn:not(.disabled):active .btn-icon {
  transform: scale(0.92);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  background-color: rgba(255, 255, 255, 0.2);
}

.action-btn:not(.disabled):active .btn-label {
  transform: scale(0.95);
}

/* 底部装饰条 */
.bottom-decoration {
  height: 5px;
  width: 80px;
  background-color: #409eff;
  border-radius: 3px;
  margin: 15px auto 0;
  box-shadow: 0 0 10px rgba(64, 158, 255, 0.6);
}

/* 智能提示卡片 */
.smart-tip {
  position: absolute;
  top: 80px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  z-index: 100;
  padding: 0 20px;
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    transform: translateY(-20px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.tip-content {
  background-color: rgba(255, 255, 255, 0.9);
  color: #333;
  padding: 10px 15px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  max-width: 280px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
}

.tip-text {
  margin: 0 10px;
  font-size: 14px;
  flex: 1;
}

.tip-close {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 扫码失败弹窗 */
.fail-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.3);
  z-index: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(4px);
}

.fail-modal {
  width: 80%;
  max-width: 300px;
  background-color: #ffffff;
  border-radius: 16px;
  padding: 25px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: zoomIn 0.3s ease;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
}

@keyframes zoomIn {
  from {
    transform: scale(0.9);
    opacity: 0;
  }

  to {
    transform: scale(1);
    opacity: 1;
  }
}

.fail-icon {
  margin-bottom: 15px;
}

.fail-message {
  color: #333333;
  font-size: 16px;
  text-align: center;
  margin-bottom: 20px;
  line-height: 1.5;
}

.fail-buttons {
  display: flex;
  width: 100%;
  gap: 10px;
}

.fail-btn {
  flex: 1;
  height: 44px;
  border-radius: 8px;
  font-size: 16px;
  border: none;
  transition: all 0.2s ease;
}

.fail-btn.retry {
  background-color: #409eff;
  color: #ffffff;
}

.fail-btn.manual {
  background-color: #67c23a;
  color: #ffffff;
}

.fail-btn:active {
  transform: scale(0.98);
  opacity: 0.9;
}

/* 帮助指南弹窗 */
.guide-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.3);
  z-index: 300;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(4px);
}

.guide-modal {
  width: 85%;
  max-width: 360px;
  background-color: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  animation: zoomIn 0.3s ease;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
}

.guide-title {
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  border-bottom: 1px solid #eee;
}

.guide-title text {
  color: #333;
  font-size: 18px;
  font-weight: 600;
}

.guide-close {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
}

.guide-content {
  padding: 20px 16px;
}

.guide-step {
  display: flex;
  margin-bottom: 20px;
}

.step-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background-color: #409eff;
  color: #ffffff;
  border-radius: 50%;
  font-size: 14px;
  margin-right: 12px;
  flex-shrink: 0;
}

.step-content {
  flex: 1;
}

.step-title {
  font-size: 16px;
  color: #333;
  font-weight: 500;
  display: block;
  margin-bottom: 5px;
}

.step-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
}

/* 手动输入弹窗 */
.input-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 300;
  backdrop-filter: blur(4px);
}

.input-modal {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #ffffff;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  padding: 20px;
  animation: slideUp 0.3s ease;
  box-shadow: 0 -5px 20px rgba(0, 0, 0, 0.1);
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }

  to {
    transform: translateY(0);
  }
}

.input-header {
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 15px;
}

.input-header text {
  color: #333;
  font-size: 18px;
  font-weight: 600;
}

.input-close {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
}

.number-input {
  width: 100%;
  height: 50px;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 0 15px;
  font-size: 16px;
  box-sizing: border-box;
  color: #000;
}

.number-input:focus {
  border-color: #409eff;
  outline: none;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

.input-hint {
  display: block;
  margin-top: 8px;
  font-size: 14px;
}

.input-hint.valid {
  color: #67c23a;
}

.input-hint.invalid {
  color: #f56c6c;
}

.input-actions {
  display: flex;
  gap: 10px;
  margin-top: 25px;
}

.input-cancel,
.input-confirm {
  flex: 1;
  height: 48px;
  border-radius: 8px;
  font-size: 16px;
  border: none;
  transition: all 0.2s ease;
}

.input-cancel {
  background-color: #f5f5f5;
  color: #666;
}

.input-confirm {
  background-color: #409eff;
  color: #ffffff;
}

.input-confirm:disabled {
  background-color: #e0e0e0;
  color: #999;
}

.input-cancel:active,
.input-confirm:active:not(:disabled) {
  transform: scale(0.98);
  opacity: 0.9;
}

/* 图片处理中弹窗 */
.loading-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  z-index: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(4px);
}

.loading-modal {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.loading-text {
  color: #ffffff;
  font-size: 16px;
  margin-top: 15px;
  text-align: center;
}

/* 响应式调整 */
@media (min-width: 375px) {
  .scan-frame {
    width: 280px;
    height: 280px;
  }
}

@media (min-width: 414px) {
  .scan-frame {
    width: 300px;
    height: 300px;
  }
}

/* 小屏幕优化 */
@media (max-width: 350px) {
  .action-buttons {
    gap: 25px;
  }

  .btn-icon {
    width: 56px;
    height: 56px;
  }

  .btn-label {
    font-size: 13px;
  }

  .action-btn {
    width: 70px;
  }
}

/* 大屏幕优化 */
@media (min-width: 420px) {
  .action-buttons {
    gap: 50px;
  }

  .btn-icon {
    width: 70px;
    height: 70px;
  }

  .btn-label {
    font-size: 15px;
  }
}
</style>