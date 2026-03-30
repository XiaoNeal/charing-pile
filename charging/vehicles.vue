<template>
    <view class="car-bind-page">
        <!-- 自定义导航栏 -->
        <custom-nav-bar title="我的车辆" :showBack="true" :showHome="true" :bgColor="'#ffffff'" titleAlign="center"
            textColor="#000" :titleSize="18" @back="handleBack" borderBottom></custom-nav-bar>

        <!-- 主内容区 -->
        <view class="main-content" @click.stop="closeKeyboard">
            <!-- 车辆列表 -->
            <view v-if="!showAddForm" class="vehicles-list">
                <!-- 有车辆数据时显示车辆列表 -->
                <view v-if="vehicles.length > 0">
                    <view v-for="vehicle in vehicles" :key="vehicle.id" class="vehicle-item card-container">
                        <!-- 操作按钮组 - 右下角 -->
                        <div class="action-buttons-group">
                            <button class="action-btn edit-btn" @click="editVehicle(vehicle)">编辑</button>
                            <button class="action-btn delete-btn" @click="deleteVehicle(vehicle)">删除</button>
                        </div>

                        <div class="vehicle-main">
                            <!-- 车辆图片 -->
                            <image class="vehicle-image" :src="getVehicleUseIcon(vehicle)"
                                mode="aspectFit"></image>

                            <!-- 车辆信息 -->
                            <div class="vehicle-content">
                                <!-- 车辆头部信息 -->
                                <div class="vehicle-header">
                                    <div class="header-left">
                                        <text class="vehicle-number">{{ vehicle.showCarNumber ? vehicle.carNumber :
                                            formatCarNumber(vehicle.carNumber) }}</text>
                                        <button class="action-btn verify-btn small"
                                            @click="verifyVehicle(vehicle)">立即认证</button>
                                    </div>
                                    <div class="header-right">
                                        <text v-if="vehicle.isDefault === 1" class="default-tag">默认</text>
                                        <text class="eye-btn" @click="toggleCarNumber(vehicle)">{{ vehicle.showCarNumber
                                            ? '👁️‍🗨️' : '👁️' }}</text>
                                    </div>
                                </div>

                                <!-- 车辆详细信息 -->
                                <div class="vehicle-detail">
                                    <text class="detail-item">{{ vehicle.brandName || '未知品牌' }} {{ vehicle.modelName ||
                                        '未知型号' }}</text>
                                </div>
                            </div>
                        </div>
                    </view>
                </view>

                <!-- 没有车辆数据时显示空状态 -->
                <view v-else class="no-vehicles">
                    <image src="/static/private-car.png" class="no-vehicle-img" mode="widthFix"></image>
                    <text class="no-vehicle-text">您还没有绑定车辆</text>
                    <text class="no-vehicle-subtext">绑定车辆后可以享受更多服务</text>
                </view>

                <!-- 添加车辆按钮 -->
                <view class="add-vehicle-btn" @click="showAddForm = true">
                    <text>+ 添加车辆</text>
                </view>
            </view>

            <!-- 车牌号码区域 -->
            <view v-if="showAddForm" class="car-number-section card-container">
                <car-plate-edit @listenPlateChange="listenPlateChange" :plateType="3"
                    :defaultPlate='plateNumber'></car-plate-edit>
                <view class="section-header">
                    <text class="label">车牌号码</text>
                    <text class="required">*</text>
                    <view class="default-switch" @tap.stop="toggleDefault">
                        <view class="custom-switch" :class="{ 'active': isDefault }">
                            <view class="switch-handle"></view>
                        </view>
                        <text class="switch-text">设为默认车辆</text>
                    </view>
                </view>
                <text class="tip" v-if="fullCarNumber">
                    {{ carTypeTip }}（{{ fullCarNumber.length }}/{{ maxCarLength }}）
                </text>
            </view>

            <!-- 车辆用途区域 -->
            <view v-if="showAddForm" class="car-use-section card-container">
                <view class="section-header">
                    <text class="label">车辆用途</text>
                    <text class="tip-sm">为您提供更精准服务和优惠信息</text>
                </view>
                <view class="use-grid">
                    <view class="use-item" v-for="(item, index) in useOptions" :key="index"
                        @click="selectUse(item.value)" :class="{ active: selectedUse === item.value }">
                        <view class="use-icon-wrap" :class="{ active: selectedUse === item.value }">
                            <image :src="item.icon" class="use-icon" mode="widthFix"></image>
                        </view>
                        <text class="use-name">{{ item.name }}</text>
                        <uni-icons type="checkmark" size="24rpx" color="#ff7d00" class="use-check"
                            v-if="selectedUse === item.value"></uni-icons>
                    </view>
                </view>
            </view>

            <!-- 车辆品牌选择区域 -->
            <view v-if="showAddForm" class="car-brand-section card-container">
                <view class="section-header">
                    <text class="label">车辆品牌</text>
                    <text class="required">*</text>
                    <text class="tip-sm">请选择您的车辆品牌</text>
                </view>
                <view class="brand-input-wrap" @click="openBrandPicker" hover-class="brand-input-wrap-active">
                    <text class="brand-input">{{ selectedBrand || '请选择品牌' }}</text>
                    <uni-icons type="arrow-right" size="24rpx" color="#999"></uni-icons>
                </view>
            </view>

            <!-- 车辆型号选择区域 -->
            <view v-if="showAddForm && selectedBrand" class="car-model-section card-container">
                <view class="section-header">
                    <text class="label">车辆型号</text>
                    <text class="required">*</text>
                    <text class="tip-sm">请输入您的车辆型号</text>
                </view>
                <input type="text" class="model-input" v-model="selectedModel" placeholder="请输入车辆型号" />
            </view>
        </view>

        <!-- 保存按钮 -->
        <view v-if="showAddForm" class="btn-wrap">
            <button class="save-btn" @click="handleSave" :disabled="!canSave || isSaving" hover-class="save-btn-hover">
                <text v-if="isSaving" class="btn-text">
                    <uni-icons type="spinner-cycle" size="24rpx" color="#fff" class="loading-icon"></uni-icons>
                    保存中...
                </text>
                <text v-else class="btn-text">{{ editingVehicle ? '保存' : '完成' }}</text>
            </button>
        </view>

        <!-- 省份选择弹窗 -->
        <uni-popup ref="provincePopup" type="bottom" :mask-click="true" background-color="#f8f8f8">
            <view class="province-picker">
                <view class="picker-header">
                    <text class="picker-title">选择省份/地区</text>
                    <uni-icons type="closeempty" size="32rpx" color="#666" class="picker-close"
                        @click="closeProvincePicker"></uni-icons>
                </view>
                <view class="province-grid">
                    <view class="province-btn" v-for="(prov, idx) in provinceList" :key="idx"
                        @click="selectProvince(prov)" :class="{ active: selectedProvince === prov }">
                        {{ prov }}
                    </view>
                </view>
            </view>
        </uni-popup>

        <!-- 品牌选择弹窗 -->
        <uni-popup ref="brandPopup" type="bottom" :mask-click="true" background-color="#f8f8f8">
            <view class="brand-picker">
                <view class="picker-header">
                    <view class="picker-steps">
                        <text class="step-item active">选品牌</text>
                        <text class="step-item">选车系</text>
                        <text class="step-item">选车型</text>
                    </view>
                    <uni-icons type="closeempty" size="32rpx" color="#666" class="picker-close"
                        @click="closeBrandPicker"></uni-icons>
                </view>
                <!-- 搜索框 -->
                <view class="search-box">
                    <uni-icons type="search" size="24rpx" color="#999"></uni-icons>
                    <input type="text" class="search-input" placeholder="搜索品牌" v-model="brandSearchText" />
                </view>
                <!-- 品牌列表 -->
                <view class="brand-container">
                    <!-- 品牌列表 -->
                    <scroll-view
                        class="brand-scroll"
                        scroll-y="true"
                        :scroll-into-view="scrollIntoView"
                        scroll-with-animation="true"
                        :scroll-top="scrollTop">
                        <view v-for="(group, index) in groupedBrands" :key="index" :id="'letter-' + group.letter">
                            <view class="letter-header">{{ group.letter }}</view>
                            <view class="brand-list">
                                <view class="brand-item" v-for="(brand, brandIndex) in group.brands" :key="brandIndex"
                                    @click="selectBrand(brand)">
                                    <view class="brand-logo">{{ brand.charAt(0) }}</view>
                                    <text class="brand-name">{{ brand }}</text>
                                </view>
                            </view>
                        </view>
                    </scroll-view>
                    <!-- 字母索引 -->
                    <view class="letter-index" @touchstart.prevent="onLetterTouchStart" @touchmove.prevent="onLetterTouchMove" @touchend.prevent="onLetterTouchEnd">
                        <view
                            class="letter-item"
                            v-for="(letter, index) in letterList"
                            :key="index"
                            :data-letter="letter"
                            :class="{ active: currentLetter === letter }">
                            {{ letter }}
                        </view>
                    </view>
                </view>
                <view class="no-result" v-if="filteredBrands.length === 0 && brandSearchText">
                    <text>没有匹配的品牌</text>
                </view>
            </view>
        </uni-popup>

        <!-- 车辆认证界面 -->
        <view v-if="showCertification" class="certification-container">
            <view class="certification-header">
                <text class="certification-title">车辆认证</text>
                <text class="close-btn" @click="showCertification = false">✕</text>
            </view>

            <scroll-view class="certification-content" scroll-y="true">
                <!-- 行驶证拍照区域 -->
                <view class="license-upload card-container">
                    <view class="license-frame">
                        <text class="license-text">中华人民共和国机动车行驶证</text>
                        <text class="license-subtext">Vehicle License of the People's Republic of China</text>
                        <view class="photo-area" @click="uploadLicense">
                            <view class="camera-icon">📷</view>
                            <text class="photo-text">拍摄上传行驶证自动填写</text>
                        </view>
                        <view class="license-info">
                            <text class="info-item">车辆号码</text>
                            <text class="info-item">所有人</text>
                            <text class="info-item">住所</text>
                            <text class="info-item">使用性质</text>
                            <text class="info-item">品牌型号</text>
                            <text class="info-item">注册日期</text>
                        </view>
                    </view>
                    <text class="manual-input-text" @click="scrollToForm">行驶证不在身边？手动输入</text>
                </view>

                <!-- 车辆信息输入区域 -->
                <view class="cert-form card-container">
                    <!-- 车牌号输入 -->
                    <view class="form-item">
                        <text class="form-label">车辆号码*</text>
                        <view class="plate-input">
                            <text class="province-input">{{ certificationForm.plateNumber.charAt(0) || '' }}</text>
                            <text class="plate-separator">•</text>
                            <text v-for="(segment, index) in certCarSegments" :key="index" class="plate-segment">
                                {{ segment }}
                            </text>
                        </view>
                    </view>

                    <!-- VIN码输入 -->
                    <view class="form-item">
                        <text class="form-label">车辆VIN码*</text>
                        <input v-model="certificationForm.vin" class="form-input" placeholder="请填写VIN码"
                            maxlength="17" />
                    </view>

                    <!-- 注册日期选择 -->
                    <view class="form-item">
                        <text class="form-label">注册日期*</text>
                        <uni-datetime-picker
                            type="date"
                            v-model="certificationForm.registerDate"
                            :start="'1900-01-01'"
                            :end="new Date().toISOString().split('T')[0]"
                            class="date-picker"
                        ></uni-datetime-picker>
                    </view>
                </view>

                <!-- 提示信息 -->
                <view class="cert-tip">
                    <text>请核对以上信息准确无误</text>
                </view>

                <!-- 提交按钮 -->
                <button class="submit-btn" @click="submitCertification">提交认证</button>

                <!-- 授权声明 -->
                <text class="auth-text">您授权上述信息用于车辆安全防护，并参加优惠活动</text>
            </scroll-view>
        </view>

        <!-- 隐藏输入框 -->
        <input ref="carInput" v-model="carNumberInput" type="text" class="hidden-input" maxlength="7"
            @input="handleCarInput" @blur="handleInputBlur" @confirm="handleInputConfirm" @keydown="handleKeyDown" />
    </view>
</template>

<script>
import customNavBar from '@/charging/components/custom-nav-bar.vue'
import uniIcons from '@/uni_modules/uni-icons/components/uni-icons/uni-icons.vue'
import uniPopup from '@/uni_modules/uni-popup/components/uni-popup/uni-popup.vue'
import uniDateTimePicker from '@/uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker.vue'
import { getUserVehicles, bindVehicle, deleteVehicle as deleteVehicleApi, getVehicleBrands } from '@/api/charging';
import { mapState } from 'vuex'
import carPlateEdit from '@/charging/components/car-plate-edit.vue'

export default {
    components: {
        customNavBar,
        uniIcons,
        uniPopup,
        uniDateTimePicker,
        carPlateEdit
    },
    data() {
        return {
            // 省份列表
            provinceList: [
                '京', '津', '渝', '沪', '冀', '晋', '辽', '吉', '黑', '苏',
                '浙', '皖', '闽', '赣', '鲁', '豫', '鄂', '湘', '粤', '琼',
                '川', '贵', '云', '陕', '甘', '青', '蒙', '桂', '宁', '新',
                '藏', '使', '领', '警', '学', '港', '澳'
            ],
            plateNumber: ['', '', '', '', '', '', '', ''],
            plate: '',
            selectedProvince: '',
            carNumberInput: '',
            carSegments: [],
            inputFocused: false,
            focusIndex: 0,
            carNumberError: '',
            maxCarLength: 8,
            isDefault: false,
            selectedUse: '',
            isSaving: false,
            submitLock: false,

            // 车辆列表相关
            vehicles: [],
            showAddForm: false,
            showCertification: false,
            selectedVehicle: null,
            certificationForm: {
                plateNumber: '',
                vin: '',
                registerDate: ''
            },
            certCarSegments: [],
            loading: false,
            editingVehicle: null,

            // 车辆用途选项
            useOptions: [
                { name: "私家车", value: 0, icon: "/static/private-car.png" },
                { name: "网约车", value: 1, icon: "/static/online-car.png" },
                { name: "出租车", value: 2, icon: "/static/taxi-car.png" },
                { name: "物流/商用车", value: 3, icon: "/static/logistics-car.png" }
            ],

            // 车辆品牌相关
            vehicleBrands: [],
            selectedBrand: "",
            showBrandPicker: false,
            brandSearchText: '',
            modelSearchText: '',
            letterList: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'],
            scrollTop: 0,
            scrollIntoView: '', // 新增：用于scroll-into-view
            currentLetter: '', // 新增：当前触摸的字母
            popularBrands: ['比亚迪', '埃安', '特斯拉', '吉利', '理想', '东风风神', '荣威', '小鹏', '长安', '北汽新能源'],
            selectedSeries: '',
            selectedModel: '',
            vehicleSeries: [],
            vehicleModels: [],
            brandsByLetter: {},
        };
    },
    computed: {
        ...mapState(['userInfo']),

        // 完整车牌号
        fullCarNumber() {
            return `${this.selectedProvince || ''}${this.carNumberInput || ''}`;
        },

        // 车牌类型提示
        carTypeTip() {
            return this.carNumberInput.length <= 6 ? '普通车牌（7位）' : '新能源车牌（8位）';
        },

        // 是否可提交
        canSave() {
            return typeof this.selectedUse === 'number' &&
                   !!this.selectedProvince &&
                   this.validateCarNumber() &&
                   !!this.selectedBrand &&
                   !!this.selectedModel;
        },

        // 过滤后的品牌列表
        filteredBrands() {
            const brands = Array.isArray(this.vehicleBrands) ? this.vehicleBrands : [];
            if (!this.brandSearchText) {
                return brands;
            }
            return brands.filter(brand =>
                brand.toLowerCase().includes(this.brandSearchText.toLowerCase())
            );
        },

        // 过滤后的车型列表
        filteredModels() {
            const models = Array.isArray(this.vehicleModels) ? this.vehicleModels : [];
            if (!this.modelSearchText) {
                return models;
            }
            return models.filter(model =>
                model.toLowerCase().includes(this.modelSearchText.toLowerCase())
            );
        },

        // 按字母分组的品牌
        groupedBrands() {
            // 如果有搜索文本，基于过滤后的品牌重新分组
            if (this.brandSearchText) {
                return this.groupBrandsByLetter(this.filteredBrands);
            }

            // 否则使用API返回的按字母分组数据
            if (this.brandsByLetter && Object.keys(this.brandsByLetter).length > 0) {
                return Object.keys(this.brandsByLetter)
                    .sort()
                    .map(letter => ({
                        letter,
                        brands: this.brandsByLetter[letter]
                    }));
            }

            // 回退逻辑：如果没有分组数据，使用过滤后的品牌重新分组
            return this.groupBrandsByLetter(this.filteredBrands);
        },

        // 控制显示数字键盘
        showNumbers() {
            return this.focusIndex > 0;
        },

        // 控制显示字母键盘
        showLetters() {
            return this.focusIndex < 6 || (this.focusIndex === 6 && this.carNumberInput.length < 7);
        },

        // 控制显示新能源专用字符(D/F)
        showEnergyChars() {
            return this.focusIndex === 6 && this.carNumberInput.length >= 7;
        },

        // 控制显示特殊字符
        showSpecialChars() {
            return this.focusIndex === 1;
        }
    },
    watch: {
        carNumberInput: {
            immediate: true,
            handler(val) {
                this.splitCarSegments(val);
                this.validateCarNumber();
            }
        },

        selectedProvince() {
            this.validateCarNumber();
            if (this.selectedProvince) {
                this.focusCarInput(0);
            }
        },

        selectedVehicle(newVal) {
            if (newVal) {
                this.certificationForm.plateNumber = newVal.carNumber;
                this.formatCertCarNumber(newVal.carNumber);
            }
        },

        'certificationForm.registerDate'(newVal) {
            this.tempRegisterDate = newVal;
        }
    },

    onLoad(options) {
        this.splitCarSegments('');
        this.getVehiclesList();
        this.getVehicleBrandsList();
    },

    onShow() {
        if (this.vehicles.length === 0) {
            this.getVehiclesList();
        }
    },

    methods: {
        // ========== 辅助方法 ==========
        // 将品牌按字母分组
        groupBrandsByLetter(brands) {
            const groups = {};
            const brandsArray = Array.isArray(brands) ? brands : [];
            brandsArray.forEach(brand => {
                const firstChar = brand.charAt(0).toUpperCase();
                if (!groups[firstChar]) {
                    groups[firstChar] = [];
                }
                groups[firstChar].push(brand);
            });
            return Object.keys(groups)
                .sort()
                .map(letter => ({
                    letter,
                    brands: groups[letter]
                }));
        },

        // ========== 导航方法 ==========
        handleBack() {
            uni.navigateBack({ delta: 1 });
        },

        // ========== 车牌输入相关 ==========
        listenPlateChange(value) {
            const fullPlate = value.join('');
            this.plate = fullPlate;

            if (fullPlate) {
                this.selectedProvince = fullPlate[0];
                this.carNumberInput = fullPlate.substring(1);
            } else {
                this.selectedProvince = '';
                this.carNumberInput = '';
            }
        },

        toggleDefault() {
            this.isDefault = !this.isDefault;
        },

        // ========== 省份选择相关 ==========
        openProvincePicker() {
            this.$refs.provincePopup.open();
            uni.vibrateShort({ type: 'light' });
        },

        closeProvincePicker() {
            this.$refs.provincePopup.close();
        },

        selectProvince(prov) {
            this.selectedProvince = prov;
            this.closeProvincePicker();
            this.focusCarInput(0);
            uni.vibrateShort({ type: 'light' });
        },

        // ========== 车牌输入核心方法 ==========
        focusCarInput(index = 0) {
            if (!this.selectedProvince) {
                this.openProvincePicker();
                return;
            }

            const targetIndex = Math.max(0, Math.min(6, index));
            this.focusIndex = targetIndex;
            this.inputFocused = true;
        },

        splitCarSegments(val) {
            const segments = Array(7).fill('');
            if (val) {
                val.split('').forEach((char, index) => {
                    if (index < 7) {
                        segments[index] = char;
                    }
                });
            }
            this.carSegments = segments;
        },

        validateCarSegment(value) {
            this.carNumberError = '';
            return '';
        },

        handleKeyDown(e) {
            // #ifdef H5
            if (e.key === 'Backspace') {
                const currentLength = this.carNumberInput.length;

                if (currentLength === 0 && this.focusIndex === 0) {
                    this.openProvincePicker();
                    e.preventDefault();
                    return;
                }

                if (currentLength > 0) {
                    const newIndex = Math.max(0, currentLength - 1);
                    this.focusIndex = newIndex;

                    const inputRef = this.$refs.carInput;
                    const inputEl = inputRef?.$el || inputRef;
                    if (inputEl?.setSelectionRange) {
                        inputEl.setSelectionRange(newIndex, newIndex);
                    }
                }
            }
            // #endif
        },

        handleCarInput(e) {
            let value = e.detail.value.toUpperCase();

            const error = this.validateCarSegment(value);
            if (error) {
                this.carNumberError = error;
                value = value.slice(0, -1);
            } else {
                this.carNumberError = '';
            }

            const prevLength = this.carNumberInput.length;
            const currLength = value.length;

            if (currLength > prevLength) {
                const nextIndex = currLength;
                this.focusIndex = nextIndex;
                this.$nextTick(() => {
                    const inputRef = this.$refs.carInput;
                    if (inputRef) {
                        // #ifdef H5
                        const inputEl = inputRef.$el || inputRef;
                        if (inputEl.setSelectionRange) {
                            inputEl.setSelectionRange(nextIndex, nextIndex);
                        }
                        // #endif
                    }
                });
            } else if (currLength < prevLength) {
                this.focusIndex = currLength;
            }

            this.carNumberInput = value;
        },

        handleInputBlur() {
            this.inputFocused = false;
            this.validateCarNumber();
        },

        handleInputConfirm() {
            this.inputFocused = false;
            this.validateCarNumber();
        },

        handleKeyClick(key) {
            if (!this.selectedProvince) {
                this.openProvincePicker();
                return;
            }

            if (key === 'delete') {
                if (this.carNumberInput.length > 0) {
                    const newValue = this.carNumberInput.slice(0, -1);
                    this.carNumberInput = newValue;
                    this.$nextTick(() => {
                        this.focusIndex = Math.max(0, this.carNumberInput.length);
                        this.inputFocused = true;
                    });
                }
            } else {
                this.carNumberInput += key;
                this.$nextTick(() => {
                    const currLength = this.carNumberInput.length;
                    this.focusIndex = currLength;
                    this.inputFocused = true;
                });
                this.validateCarNumber();
            }
        },

        validateCarNumber() {
            this.carNumberError = '';
            const { selectedProvince } = this;
            if (!selectedProvince) {
                return false;
            }
            return true;
        },

        // ========== 车辆用途选择 ==========
        selectUse(value) {
            if (this.selectedUse === value) return;
            this.selectedUse = value;
            this.closeKeyboard();
        },

        closeKeyboard() {
            this.inputFocused = false;
        },

        // ========== 车辆列表相关 ==========
        getVehicleUseIcon(vehicle) {
            const iconMap = {
                0: '/static/private-car.png',
                1: '/static/online-car.png',
                2: '/static/taxi-car.png',
                3: '/static/logistics-car.png'
            };
            return iconMap[vehicle.carType] || '/static/private-car.png';
        },

        formatCarNumber(carNumber) {
            if (!carNumber || carNumber.length < 3) {
                return carNumber;
            }
            const firstTwo = carNumber.slice(0, 2);
            const lastTwo = carNumber.slice(-2);
            const middleLength = carNumber.length - 4;
            const middleStars = '*'.repeat(middleLength);
            return firstTwo + middleStars + lastTwo;
        },

        toggleCarNumber(vehicle) {
            vehicle.showCarNumber = !vehicle.showCarNumber;
        },

        // ========== 品牌选择相关（优化后） ==========
        async getVehicleBrandsList() {
            try {
                const res = await getVehicleBrands();
                if (res.status === 200 && res.data) {
                    this.brandsByLetter = res.data;
                    const brandsSet = new Set();
                    for (const letter in res.data) {
                        if (Array.isArray(res.data[letter])) {
                            res.data[letter].forEach(brand => brandsSet.add(brand));
                        }
                    }
                    this.vehicleBrands = Array.from(brandsSet);
                } else {
                    uni.showToast({
                        title: res.msg || "获取车辆品牌列表失败",
                        icon: "none",
                        duration: 2000
                    });
                    this.vehicleBrands = [];
                    this.brandsByLetter = {};
                }
            } catch (e) {
                console.error('获取车辆品牌列表失败:', e);
                uni.showToast({
                    title: "网络异常，请稍后再试",
                    icon: "none",
                    duration: 2000
                });
                this.vehicleBrands = [];
                this.brandsByLetter = {};
            }
        },

        openBrandPicker() {
            if (this.vehicleBrands.length === 0) {
                uni.showLoading({ title: '加载品牌列表中...' });
                this.getVehicleBrandsList().then(() => {
                    uni.hideLoading();
                    this.$refs.brandPopup.open();
                }).catch(() => {
                    uni.hideLoading();
                });
            } else {
                this.$refs.brandPopup.open();
            }
        },

        closeBrandPicker() {
            this.$refs.brandPopup.close();
        },

        selectBrand(brand) {
            this.selectedBrand = brand;
            this.closeBrandPicker();
        },

        // 优化后的字母索引滚动方法
        scrollToLetter(letter) {
            // 检查该字母下是否有品牌
            const hasBrands = this.groupedBrands.some(group => group.letter === letter && group.brands.length > 0);
            if (!hasBrands) {
                return;
            }

            // 使用 scroll-into-view 属性进行精准跳转
            this.scrollIntoView = 'letter-' + letter;
            this.currentLetter = letter;

            // 清除高亮状态
            setTimeout(() => {
                this.currentLetter = '';
            }, 500);
        },

        // 触摸开始
        onLetterTouchStart(e) {
            const letter = e.target.dataset.letter;
            if (letter) {
                this.currentLetter = letter;
                this.scrollToLetter(letter);
            }
        },

        // 触摸移动
        onLetterTouchMove(e) {
            // 获取触摸点位置
            const touch = e.touches[0];
            const element = document.elementFromPoint(touch.clientX, touch.clientY);

            if (element && element.dataset.letter) {
                const letter = element.dataset.letter;
                if (letter !== this.currentLetter) {
                    this.currentLetter = letter;
                    this.scrollToLetter(letter);
                }
            }
        },

        // 触摸结束
        onLetterTouchEnd() {
            setTimeout(() => {
                this.currentLetter = '';
            }, 300);
        },

        // ========== 车系车型相关 ==========
        async getVehicleSeries(brand) {
            try {
                this.vehicleSeries = ['系列1', '系列2', '系列3', '系列4', '系列5'];
            } catch (e) {
                console.error('获取车系列表失败:', e);
                uni.showToast({
                    title: "获取车系失败",
                    icon: "none",
                    duration: 2000
                });
            }
        },

        selectSeries(series) {
            this.selectedSeries = series;
        },

        async getVehicleModels(brand, series) {
            try {
                this.vehicleModels = ['车型1', '车型2', '车型3', '车型4', '车型5'];
            } catch (e) {
                console.error('获取车型列表失败:', e);
                uni.showToast({
                    title: "获取车型失败",
                    icon: "none",
                    duration: 2000
                });
            }
        },

        // ========== 车辆数据获取 ==========
        async getVehiclesList() {
            this.loading = true;
            try {
                const res = await getUserVehicles(this.userInfo.userId || 0);
                if (res.status === 200) {
                    this.vehicles = res.data.map(item => ({
                        id: item.id,
                        carNumber: item.plateNumber,
                        plateNumber: item.plateNumber,
                        showCarNumber: false,
                        brandName: item.brandName,
                        modelName: item.modelName,
                        carType: item.carType,
                        batteryCapacity: item.batteryCapacity,
                        vin: item.vin,
                        vehicleUse: item.vehicleUse || '',
                        isDefault: item.isDefault || false,
                        userId: item.userId || 2,
                        createTime: item.createTime,
                        updateTime: item.updateTime
                    })).sort((a, b) => {
                        if (a.createTime && b.createTime) {
                            return new Date(a.createTime) - new Date(b.createTime);
                        }
                        return a.id - b.id;
                    }) || [];
                } else if (res.status === 500) {
                    this.vehicles = [];
                } else {
                    uni.showToast({
                        title: res.msg || "获取车辆列表失败",
                        icon: "none",
                        duration: 2000
                    });
                    this.vehicles = [];
                }
            } catch (e) {
                console.error('获取车辆列表失败:', e);
                uni.showToast({
                    title: "网络异常，请稍后再试",
                    icon: "none",
                    duration: 2000
                });
                this.vehicles = [];
            } finally {
                this.loading = false;
            }
        },

        // ========== 表单操作 ==========
        resetForm() {
            this.plateNumber = ['', '', '', '', '', '', '', ''];
            this.selectedProvince = '';
            this.carNumberInput = '';
            this.carSegments = [];
            this.isDefault = false;
            this.selectedUse = '';
            this.carNumberError = '';
            this.inputFocused = false;
            this.focusIndex = 0;
            this.editingVehicle = null;
            this.selectedBrand = '';
            this.selectedModel = '';
        },

        async handleSave() {
            if (this.submitLock || this.isSaving) return;

            if (!this.validateCarNumber()) {
                return;
            }
            if (typeof this.selectedUse !== 'number') {
                uni.showToast({
                    title: "请选择车辆用途",
                    icon: "none",
                    duration: 2000,
                    image: "/static/icons/error.png"
                });
                return;
            }
            if (!this.selectedBrand) {
                uni.showToast({
                    title: "请选择车辆品牌",
                    icon: "none",
                    duration: 2000,
                    image: "/static/icons/error.png"
                });
                return;
            }
            if (!this.selectedModel) {
                uni.showToast({
                    title: "请选择车辆型号",
                    icon: "none",
                    duration: 2000,
                    image: "/static/icons/error.png"
                });
                return;
            }

            this.submitLock = true;
            this.isSaving = true;

            try {
                const vehicleParams = {
                    userId: this.userInfo.userId || 0,
                    plateNumber: this.fullCarNumber,
                    brandName: this.selectedBrand,
                    modelName: this.selectedModel,
                    carType: this.selectedUse,
                    batteryCapacity: 0,
                    vin: "",
                    isDefault: this.isDefault ? 1 : 0
                };

                let res;
                let successMsg;
                let params;

                if (this.editingVehicle) {
                    params = [{
                        ...vehicleParams,
                        id: this.editingVehicle.id
                    }];
                    successMsg = "车辆信息更新成功";
                } else {
                    params = [vehicleParams];
                    successMsg = "车辆绑定成功";
                }

                res = await bindVehicle(params);

                if (res.status === 200) {
                    uni.showToast({
                        title: successMsg,
                        icon: "success",
                        duration: 2000
                    });
                    this.getVehiclesList();
                    this.resetForm();
                    this.showAddForm = false;
                } else {
                    uni.showToast({
                        title: res.data.msg || (this.editingVehicle ? "更新失败" : "绑定失败"),
                        icon: "none",
                        duration: 2000,
                        image: "/static/icons/error.png"
                    });
                }
            } catch (e) {
                console.error('绑定失败:', e);
                uni.showToast({
                    title: "网络异常，请稍后再试",
                    icon: "none",
                    duration: 2000,
                    image: "/static/icons/error.png"
                });
            } finally {
                this.isSaving = false;
                this.submitLock = false;
            }
        },

        // ========== 车辆认证相关 ==========
        verifyVehicle(vehicle) {
            this.selectedVehicle = vehicle;
            this.showCertification = true;
            this.certificationForm = {
                plateNumber: vehicle.plateNumber,
                vin: vehicle.vin || '',
                registerDate: ''
            };
            this.formatCertCarNumber(vehicle.plateNumber);
        },

        formatCertCarNumber(plateNumber) {
            if (!plateNumber) {
                this.certCarSegments = Array(7).fill('');
                return;
            }

            const numberPart = plateNumber.substring(1);
            const segments = Array(7).fill('');

            if (numberPart) {
                numberPart.split('').forEach((char, index) => {
                    if (index < 7) {
                        segments[index] = char;
                    }
                });
            }

            this.certCarSegments = segments;
        },

        async deleteVehicle(vehicle) {
            uni.showModal({
                title: "确认删除",
                content: `确定要删除车辆${vehicle.carNumber}吗？`,
                success: async (res) => {
                    if (res.confirm) {
                        try {
                            const params = [{ id: vehicle.id }];
                            const res = await deleteVehicleApi(params);

                            if (res.status === 200) {
                                uni.showToast({
                                    title: res.msg || "删除成功",
                                    icon: "success",
                                    duration: 2000
                                });
                                this.getVehiclesList();
                            } else {
                                uni.showToast({
                                    title: res.msg || "删除失败",
                                    icon: "none",
                                    duration: 2000,
                                    image: "/static/icons/error.png"
                                });
                            }
                        } catch (error) {
                            console.error('删除车辆失败:', error);
                            uni.showToast({
                                title: "网络异常，请稍后再试",
                                icon: "none",
                                duration: 2000,
                                image: "/static/icons/error.png"
                            });
                        }
                    }
                }
            });
        },

        showVehicleOptions(vehicle) {
            uni.showActionSheet({
                itemList: ['设为默认', '修改信息', '删除车辆'],
                success: (res) => {
                    switch (res.tapIndex) {
                        case 0:
                            this.setDefaultVehicle(vehicle);
                            break;
                        case 1:
                            this.editVehicle(vehicle);
                            break;
                        case 2:
                            this.deleteVehicle(vehicle);
                            break;
                    }
                }
            });
        },

        scrollToForm() {
            uni.createSelectorQuery().in(this).select('.cert-form').boundingClientRect(rect => {
                if (rect) {
                    uni.pageScrollTo({
                        scrollTop: rect.top + 100,
                        duration: 300
                    });
                }
            }).exec();
        },

        async submitCertification() {
            if (!this.certificationForm.vin) {
                uni.showToast({
                    title: '请填写车辆VIN码',
                    icon: 'none',
                    duration: 2000
                });
                return;
            }

            if (this.certificationForm.vin.length !== 17) {
                uni.showToast({
                    title: 'VIN码必须为17位',
                    icon: 'none',
                    duration: 2000
                });
                return;
            }

            try {
                this.isSaving = true;

                const vehicleData = {
                    id: this.selectedVehicle.id,
                    userId: this.selectedVehicle.userId || 2,
                    plateNumber: this.selectedVehicle.plateNumber,
                    brandName: this.selectedVehicle.brandName || '',
                    modelName: this.selectedVehicle.modelName || '',
                    carType: this.selectedVehicle.carType || 0,
                    batteryCapacity: this.selectedVehicle.batteryCapacity || 0,
                    vin: this.certificationForm.vin,
                    isDefault: this.selectedVehicle.isDefault ? 1 : 0,
                    ...(this.certificationForm.registerDate && { registerDate: this.certificationForm.registerDate })
                };

                const res = await bindVehicle([vehicleData]);

                if (res.status === 200) {
                    uni.showToast({
                        title: res.msg || '认证成功',
                        icon: 'success',
                        duration: 2000
                    });

                    const vehicleIndex = this.vehicles.findIndex(v => v.id === this.selectedVehicle.id);
                    if (vehicleIndex !== -1) {
                        this.vehicles[vehicleIndex].vin = this.certificationForm.vin;
                    }

                    setTimeout(() => {
                        this.showCertification = false;
                        this.getVehiclesList();
                    }, 1000);
                } else {
                    uni.showToast({
                        title: res.msg || '认证失败',
                        icon: 'none',
                        duration: 2000
                    });
                }
            } catch (error) {
                console.error('车辆认证失败:', error);
                uni.showToast({
                    title: '网络异常，请稍后重试',
                    icon: 'none',
                    duration: 2000
                });
            } finally {
                this.isSaving = false;
            }
        },

        async setDefaultVehicle(vehicle) {
            const data = [{
                id: vehicle.id,
                userId: vehicle.userId || 2,
                plateNumber: vehicle.plateNumber,
                brandName: vehicle.brandName,
                modelName: vehicle.modelName,
                carType: vehicle.carType,
                batteryCapacity: vehicle.batteryCapacity,
                vin: vehicle.vin,
                isDefault: 1
            }];

            try {
                const res = await bindVehicle(data);

                if (res.status === 200) {
                    uni.showToast({
                        title: res.msg || "设为默认车辆成功",
                        icon: "success",
                        duration: 2000
                    });

                    this.vehicles.forEach(v => {
                        v.isDefault = v.id === vehicle.id ? 1 : 0;
                    });
                } else {
                    uni.showToast({
                        title: res.msg || "设为默认车辆失败",
                        icon: "none",
                        duration: 2000
                    });
                }
            } catch (error) {
                console.error("设为默认车辆失败:", error);
                uni.showToast({
                    title: "网络异常，设为默认车辆失败",
                    icon: "none",
                    duration: 2000
                });
            }
        },

        editVehicle(vehicle) {
            this.editingVehicle = vehicle;
            if (vehicle && vehicle.plateNumber) {
                const fullPlate = vehicle.plateNumber;

                const plateArray = fullPlate.split('');
                while (plateArray.length < 8) {
                    plateArray.push('');
                }
                this.plateNumber = plateArray;

                this.selectedProvince = fullPlate[0];
                this.carNumberInput = fullPlate.substring(1);

                this.selectedUse = typeof vehicle.carType === 'number' ? vehicle.carType : '';
                this.isDefault = vehicle.isDefault === 1 || false;
                this.selectedBrand = vehicle.brandName || '';
                this.selectedModel = vehicle.modelName || '';
                this.showAddForm = true;
            }
        },

        uploadLicense() {
            uni.chooseImage({
                count: 1,
                sizeType: ['compressed'],
                sourceType: ['camera', 'album'],
                success: (res) => {
                    const tempFilePaths = res.tempFilePaths;

                    uni.showLoading({
                        title: '识别行驶证信息...'
                    });

                    setTimeout(() => {
                        uni.hideLoading();

                        const ocrResult = {
                            plateNumber: '京A12345',
                            vin: 'LBVFP19038S000001',
                            registerDate: '2023-01-01'
                        };

                        this.certificationForm.plateNumber = ocrResult.plateNumber;
                        this.certificationForm.vin = ocrResult.vin;
                        this.certificationForm.registerDate = ocrResult.registerDate;

                        this.formatCertCarNumber(ocrResult.plateNumber);

                        uni.showToast({
                            title: '识别成功',
                            icon: 'success'
                        });
                    }, 1500);
                },
                fail: (err) => {
                    console.log('选择图片失败', err);
                }
            });
        }
    }
};
</script>

<style scoped lang="scss">
// 全局样式变量
$primary-color: #ff7d00;
$primary-gradient: linear-gradient(90deg, #ff7d00, #ff9500);
$light-orange: #fff8f2;
$gray-light: #f8f8f8;
$gray: #e5e5e5;
$gray-dark: #999;
$text-main: #333;
$text-secondary: #666;
$text-placeholder: #999;
$error-color: #ff4d4f;
$radius-sm: 6rpx;
$radius-md: 12rpx;
$radius-lg: 44rpx;
$shadow-sm: 0 2rpx 8rpx rgba(255, 125, 0, 0.1);
$shadow-md: 0 4rpx 16rpx rgba(255, 125, 0, 0.15);
$shadow-card: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);

// 基础重置
* {
    box-sizing: border-box;
}

.car-bind-page {
    background: #f5f5f5;
    min-height: 100vh;
    padding: 0 30rpx;
    box-sizing: border-box;
    padding-top: var(--status-bar-height, 20px);
    padding-top: calc(var(--status-bar-height, 20px) + 44px);
    padding-bottom: constant(safe-area-inset-bottom);
    padding-bottom: env(safe-area-inset-bottom);
}

.main-content {
    padding: 30rpx 0;
    overflow-y: auto;
    min-height: calc(100vh - 400rpx);
    margin-top: 20px;
}

// 卡片容器样式
.card-container {
    background: #ffffff;
    border-radius: $radius-md;
    padding: 30rpx;
    box-shadow: $shadow-card;
    margin-bottom: 24rpx;

    &:last-child {
        margin-bottom: 0;
    }
}

/* 通用Section样式 */
.section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 20rpx 0;

    .label {
        font-size: 32rpx;
        font-weight: 600;
        color: $text-main;
        line-height: 1.2;
    }

    .required {
        color: $primary-color;
        margin-left: 6rpx;
    }

    .tip-sm {
        font-size: 24rpx;
        color: $gray-dark;
        line-height: 1.2;
    }
}

.default-switch {
    display: flex;
    align-items: center;
    padding: 8rpx 12rpx;
    background: $gray-light;
    border-radius: $radius-sm;

    .custom-switch {
        width: 80rpx;
        height: 40rpx;
        background-color: #e5e5e5;
        border-radius: 20rpx;
        position: relative;
        cursor: pointer;

        &.active {
            background-color: #ff7d00;
        }

        .switch-handle {
            width: 32rpx;
            height: 32rpx;
            background-color: #fff;
            border-radius: 50%;
            position: absolute;
            top: 4rpx;
            left: 4rpx;
        }
    }

    .custom-switch.active .switch-handle {
        left: 44rpx;
    }

    .switch-text {
        font-size: 28rpx;
        color: $text-secondary;
        margin-left: 8rpx;
        line-height: 1;
    }
}

.tip {
    font-size: 24rpx;
    color: $gray-dark;
    margin-bottom: 20rpx;
    display: block;
    line-height: 1.4;
}

/* 车牌输入区域 */
.car-number-section {
    .plate-container {
        position: relative;
        margin-bottom: 20rpx;

        .plate-bg {
            display: flex;
            align-items: center;
            background: $gray-light;
            border-radius: $radius-md;
            padding: 16rpx;
            box-shadow: inset 0 1rpx 3rpx rgba(0, 0, 0, 0.03);

            .plate-item {
                height: 88rpx;
                border-radius: $radius-sm;
                display: flex;
                justify-content: center;
                align-items: center;
                margin-right: 10rpx;
                background: #fff;
                position: relative;
                box-shadow: 0 1rpx 2rpx rgba(0, 0, 0, 0.03);

                &:last-child {
                    margin-right: 0;
                }

                &.province-item {
                    width: 96rpx;
                    flex-direction: column;
                    padding: 8rpx;

                    .plate-text {
                        font-size: 28rpx;
                        margin-bottom: 4rpx;
                        font-weight: 500;
                    }

                    .province-icon {
                        font-size: 18rpx;
                        opacity: 0.7;
                    }
                }

                &.char-item {
                    width: 64rpx;

                    &.filled {
                        border: 1px solid $primary-color;
                        box-shadow: $shadow-sm;
                    }

                    &.error {
                        border: 1px solid $error-color;
                    }

                    &.focused {
                        border: 2px solid $primary-color;
                        box-shadow: 0 0 12rpx rgba(255, 125, 0, 0.2);
                    }

                    &.energy {
                        &::after {
                            content: '新能源';
                            position: absolute;
                            top: -10rpx;
                            right: -10rpx;
                            width: 40rpx;
                            height: 24rpx;
                            background: $primary-color;
                            border-radius: 4rpx;
                            color: #fff;
                            font-size: 16rpx;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            box-shadow: 0 2rpx 4rpx rgba(255, 125, 0, 0.2);
                        }
                    }

                    .plate-text {
                        font-size: 32rpx;
                        font-weight: 500;
                        z-index: 1;
                        letter-spacing: 2rpx;
                    }

                    .cursor {
                        width: 2rpx;
                        height: 40rpx;
                        background: $primary-color;
                        margin-left: 4rpx;
                        z-index: 2;
                    }
                }

                &.filled {
                    border-color: $primary-color;
                    background: #fff;
                }

                &.error {
                    border-color: $error-color;
                }
            }

            .plate-divider {
                width: 2rpx;
                height: 56rpx;
                background: $gray;
                margin: 0 12rpx;
                border-radius: 1rpx;
                opacity: 0.6;
            }
        }

        .plate-tip {
            position: absolute;
            bottom: -28rpx;
            left: 0;
            font-size: 22rpx;
            color: $primary-color;
            display: flex;
            align-items: center;
            background: rgba(255, 125, 0, 0.05);
            padding: 6rpx 12rpx;
            border-radius: $radius-sm;

            uni-icons {
                margin-right: 6rpx;
            }
        }
    }

    .error-wrap {
        display: flex;
        align-items: center;
        padding: 12rpx 16rpx;
        background: rgba(255, 77, 79, 0.05);
        border-radius: $radius-sm;
        margin-top: 16rpx;
        border-left: 3rpx solid $error-color;

        .error-icon {
            margin-right: 8rpx;
            flex-shrink: 0;
        }

        .error-text {
            font-size: 24rpx;
            color: $error-color;
            line-height: 1.4;
        }
    }
}

/* 车辆用途区域 */
.car-use-section {
    .use-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20rpx;
        margin-top: 20rpx;
    }

    .use-item {
        display: flex;
        align-items: center;
        padding: 28rpx 24rpx;
        background: $gray-light;
        border-radius: $radius-md;
        border: 1px solid transparent;
        position: relative;

        &.active {
            border-color: $primary-color;
            background: $light-orange;
        }

        .use-icon-wrap {
            width: 72rpx;
            height: 72rpx;
            border-radius: 50%;
            background: #fff;
            display: flex;
            justify-content: center;
            align-items: center;
            margin-right: 16rpx;

            &.active {
                background: $light-orange;
                box-shadow: 0 0 12rpx rgba(255, 125, 0, 0.15);
            }

            .use-icon {
                width: 42rpx;
                height: 42rpx;
            }
        }

        .use-name {
            font-size: 28rpx;
            color: $text-main;
            flex: 1;
            font-weight: 500;
        }

        .use-check {
            position: absolute;
            right: 20rpx;
            top: 50%;
            transform: translateY(-50%);
        }
    }
}

/* 车辆品牌选择区域 */
.car-brand-section {
    .brand-input-wrap {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 28rpx 24rpx;
        background: $gray-light;
        border-radius: $radius-md;
        border: 1px solid transparent;
        cursor: pointer;
        transition: all 0.2s ease;

        &.brand-input-wrap-active {
            border-color: $primary-color;
            background: $light-orange;
            box-shadow: 0 0 12rpx rgba(255, 125, 0, 0.15);
        }

        .brand-input {
            font-size: 28rpx;
            color: $text-main;
            font-weight: 500;

            &:empty::before {
                content: attr(placeholder);
                color: $text-placeholder;
                font-weight: normal;
            }
        }

        uni-icons {
            color: #999;
            transition: color 0.2s ease;
        }

        &.brand-input-wrap-active uni-icons {
            color: $primary-color;
        }
    }
}

/* 车辆型号输入区域 */
.car-model-section {
    .model-input {
        width: 100%;
        height: 80rpx;
        padding: 0 24rpx;
        background: $gray-light;
        border-radius: $radius-md;
        border: 1px solid transparent;
        font-size: 28rpx;
        color: $text-main;
        font-weight: 500;
        transition: all 0.2s ease;
        box-sizing: border-box;
        outline: none;
        line-height: 80rpx;

        &:focus {
            border-color: $primary-color;
            background: $light-orange;
            box-shadow: 0 0 12rpx rgba(255, 125, 0, 0.15);
            outline: none;
        }

        &::placeholder {
            color: $text-placeholder;
            font-weight: normal;
        }
    }
}

/* 按钮容器 */
.btn-wrap {
    padding: 30rpx 30rpx 40rpx;

    .save-btn {
        width: 100%;
        height: 88rpx;
        line-height: 88rpx;
        background: $primary-gradient;
        color: #ffffff;
        border-radius: $radius-lg;
        font-size: 32rpx;
        border: none;
        box-shadow: $shadow-md;
        position: relative;
        overflow: hidden;

        &[disabled] {
            background: #e0e0e0;
            box-shadow: none;
            opacity: 0.7;
        }

        .btn-text {
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 500;
        }

        .loading-icon {
            margin-right: 10rpx;
            animation: spin 1s linear infinite;
        }
    }
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

/* 省份选择弹窗 */
.province-picker {
    padding: 20rpx 30rpx;
    width: 100%;
    box-sizing: border-box;
    border-radius: 16rpx 16rpx 0 0;
    max-height: 80vh;
    overflow-y: auto;
    padding-bottom: constant(safe-area-inset-bottom);
    padding-bottom: env(safe-area-inset-bottom);

    .picker-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 24rpx;
        padding-bottom: 18rpx;
        border-bottom: 1px solid $gray;

        .picker-title {
            font-size: 32rpx;
            font-weight: 600;
            color: $text-main;
        }

        .picker-close {
            cursor: pointer;
        }
    }

    .province-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 16rpx;
        justify-content: flex-start;

        .province-btn {
            width: 72rpx;
            height: 72rpx;
            line-height: 72rpx;
            text-align: center;
            background: #fff;
            border-radius: $radius-sm;
            font-size: 28rpx;
            color: $text-main;
            border: 1px solid $gray;

            &.active {
                background: $light-orange;
                border-color: $primary-color;
                color: $primary-color;
                font-weight: 600;
                box-shadow: $shadow-sm;
            }

            &:active {
                background: $light-orange;
                border-color: $primary-color;
                color: $primary-color;
            }
        }
    }
}

/* 品牌选择弹窗 - 优化后 */
.brand-picker {
    padding: 0;
    width: 100%;
    box-sizing: border-box;
    border-radius: 16rpx 16rpx 0 0;
    max-height: 85vh;
    overflow: hidden;
    background-color: #fff;
    padding-bottom: constant(safe-area-inset-bottom);
    padding-bottom: env(safe-area-inset-bottom);

    .picker-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20rpx 30rpx;
        border-bottom: 1px solid $gray;

        .picker-steps {
            display: flex;
            align-items: center;
            gap: 40rpx;
        }

        .step-item {
            font-size: 28rpx;
            color: #999;
            position: relative;

            &::after {
                content: '';
                position: absolute;
                top: 50%;
                right: -24rpx;
                transform: translateY(-50%);
                width: 16rpx;
                height: 16rpx;
                background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><path d="M696.704 105.472l194.816 194.816-610.304 610.304-194.816-194.816z" fill="%23999999"/></svg>');
                background-size: contain;
                background-repeat: no-repeat;
            }

            &:last-child::after {
                display: none;
            }

            &.active {
                color: $primary-color;
                font-weight: 600;
            }
        }

        .picker-close {
            cursor: pointer;
        }
    }

    .search-box {
        display: flex;
        align-items: center;
        gap: 16rpx;
        padding: 20rpx 30rpx;
        background-color: #f8f8f8;

        .search-input {
            flex: 1;
            height: 64rpx;
            line-height: 64rpx;
            font-size: 28rpx;
            background-color: #fff;
            border-radius: 32rpx;
            padding: 0 20rpx;
            border: 1px solid $gray;
        }
    }

    .popular-brands {
        padding: 20rpx 30rpx;
        border-bottom: 1px solid $gray;

        .section-title {
            font-size: 28rpx;
            font-weight: 600;
            color: $text-main;
            margin-bottom: 20rpx;
            display: block;
        }

        .popular-brands-list {
            display: flex;
            flex-wrap: wrap;
            gap: 20rpx;
        }
    }

    .brand-container {
        display: flex;
        height: calc(85vh - 240rpx);

        .brand-scroll {
            flex: 1;
            overflow-y: auto;
            padding: 0 20rpx;
        }

        .letter-index {
            width: 40rpx;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 5rpx 0;
            background-color: #f8f8f8;
            overflow-y: auto;
            max-height: 100%;

            &::-webkit-scrollbar {
                display: none;
            }

            .letter-item {
                font-size: 14rpx;
                color: #666;
                margin-bottom: 4rpx;
                cursor: pointer;
                width: 28rpx;
                height: 28rpx;
                line-height: 28rpx;
                text-align: center;
                transition: all 0.2s ease;

                &:hover,
                &:active,
                &.active {
                    color: $primary-color;
                    font-weight: bold;
                    background-color: $light-orange;
                    border-radius: 50%;
                }
            }
        }
    }

    .letter-header {
        font-size: 24rpx;
        font-weight: 600;
        color: $text-main;
        margin: 20rpx 0 10rpx 0;
        padding-left: 10rpx;
        position: sticky;
        top: 0;
        background-color: #fff;
        z-index: 10;
    }

    .brand-list {
        margin-bottom: 20rpx;

        .brand-item {
            display: flex;
            align-items: center;
            padding: 16rpx;
            background: #fff;
            border-radius: $radius-md;
            margin-bottom: 10rpx;
            transition: all 0.2s ease;

            &:active {
                background: $light-orange;
            }

            .brand-logo {
                width: 48rpx;
                height: 48rpx;
                border-radius: 8rpx;
                background: $primary-color;
                color: #fff;
                font-size: 20rpx;
                font-weight: bold;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-right: 16rpx;
            }

            .brand-name {
                font-size: 24rpx;
                color: $text-main;
                flex: 1;
            }
        }
    }

    .no-result {
        text-align: center;
        padding: 80rpx 0;
        color: #999;
        font-size: 28rpx;
    }
}

/* 隐藏的输入框 */
.hidden-input {
    position: absolute;
    width: 0;
    height: 0;
    opacity: 0;
    z-index: -1;
    border: none;
    outline: none;
}

/* 车辆列表样式 */
.vehicles-list {
    padding: 20rpx;
    box-sizing: border-box;
}

/* 空状态样式 */
.no-vehicles {
    text-align: center;
    padding: 100rpx 20rpx;
    color: #999;
}

.no-vehicle-img {
    width: 180rpx;
    height: 180rpx;
    opacity: 0.5;
    margin-bottom: 30rpx;
}

.no-vehicle-text {
    display: block;
    font-size: 30rpx;
    margin-bottom: 10rpx;
    color: #333;
}

.no-vehicle-subtext {
    font-size: 26rpx;
    color: #999;
}

.vehicle-item {
    position: relative;
    padding: 20rpx;
    margin-bottom: 16rpx;
    background-color: #fff;
    border-radius: 12rpx;
    box-shadow: 0 1rpx 8rpx rgba(0, 0, 0, 0.05);
    transition: all 0.2s ease;
    overflow: hidden;
}

.vehicle-item:active {
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

.vehicle-main {
    display: flex;
    align-items: center;
    gap: 20rpx;
}

.vehicle-image {
    width: 200rpx;
    height: 200rpx;
    flex-shrink: 0;
    object-fit: contain;
    background-color: #fafafa;
    border-radius: 12rpx;
    padding: 20rpx;
}

.vehicle-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16rpx;
    min-width: 0;
}

.vehicle-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
}

.header-left {
    display: flex;
    align-items: center;
    gap: 12rpx;
    flex: 1;
    flex-wrap: wrap;
}

.vehicle-number {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.header-right {
    display: flex;
    align-items: center;
    gap: 8rpx;
}

.default-tag {
    font-size: 20rpx;
    color: #fff;
    background-color: #ff9500;
    padding: 2rpx 10rpx;
    border-radius: 10rpx;
    white-space: nowrap;
}

.eye-btn {
    font-size: 28rpx;
    cursor: pointer;
    transition: all 0.2s ease;
    line-height: 1;
}

.eye-btn:active {
    transform: scale(1.2);
}

.vehicle-detail {
    display: flex;
    flex-direction: column;
    gap: 4rpx;
}

.detail-item {
    font-size: 24rpx;
    color: #666;
    line-height: 36rpx;
    overflow: visible;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    text-overflow: ellipsis;
    min-height: 72rpx;
}

.vehicle-actions {
    display: flex;
    align-items: center;
    gap: 8rpx;
    margin-top: 4rpx;
    flex-wrap: wrap;
}

.action-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8rpx 20rpx;
    border-radius: 16rpx;
    font-size: 22rpx;
    font-weight: 500;
    transition: all 0.2s ease;
    border: none;
    outline: none;
    cursor: pointer;
    min-width: 100rpx;
}

.action-btn:active {
    transform: scale(0.96);
}

.verify-btn {
    color: #fff;
    background-color: #ff9500;
    box-shadow: 0 1rpx 4rpx rgba(255, 149, 0, 0.15);
}

.verify-btn:active {
    background-color: #ff7d00;
}

.action-btn.small {
    padding: 4rpx 12rpx;
    font-size: 18rpx;
    min-width: 80rpx;
    border-radius: 12rpx;
}

.action-buttons-group {
    position: absolute;
    bottom: 20rpx;
    right: 20rpx;
    display: flex;
    gap: 8rpx;
}

.edit-btn {
    color: #4488fb;
    background-color: #f0f6ff;
    border: 1rpx solid #d9e8ff;
    font-size: 20rpx;
    padding: 6rpx 16rpx;
    min-width: 80rpx;
}

.edit-btn:active {
    background-color: #d9e8ff;
    border-color: #b3d4ff;
}

.delete-btn {
    color: #666;
    background-color: #f5f5f5;
    border: 1rpx solid #e8e8e8;
    font-size: 20rpx;
    padding: 6rpx 16rpx;
    min-width: 80rpx;
}

.delete-btn:active {
    background-color: #e8e8e8;
    border-color: #d9d9d9;
}

.add-vehicle-btn {
    position: fixed;
    bottom: 30rpx;
    left: 50%;
    transform: translateX(-50%);
    width: 600rpx;
    height: 80rpx;
    background-color: #4488fb;
    color: #fff;
    font-size: 32rpx;
    text-align: center;
    line-height: 80rpx;
    border-radius: 40rpx;
    box-shadow: 0 4rpx 16rpx rgba(255, 125, 0, 0.4);
    z-index: 100;
}

/* 车辆认证界面样式 */
.certification-container {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #fff;
    z-index: 1000;
    display: flex;
    flex-direction: column;
}

.certification-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx 30rpx;
    border-bottom: 1rpx solid #f0f0f0;
    margin-top: 76px;
}

.certification-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
}

.close-btn {
    font-size: 36rpx;
    color: #999;
    cursor: pointer;
}

.certification-content {
    flex: 1;
    padding: 30rpx;
    overflow-y: auto;
}

.license-upload {
    margin-bottom: 40rpx;
}

.license-frame {
    border: 2rpx dashed #ff9500;
    border-radius: 12rpx;
    padding: 30rpx;
    text-align: center;
    margin-bottom: 20rpx;
}

.license-text {
    display: block;
    font-size: 28rpx;
    color: #666;
    margin-bottom: 10rpx;
}

.license-subtext {
    display: block;
    font-size: 20rpx;
    color: #999;
    margin-bottom: 40rpx;
}

.photo-area {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 30rpx;
}

.camera-icon {
    font-size: 80rpx;
    margin-bottom: 10rpx;
}

.photo-text {
    font-size: 24rpx;
    color: #ff9500;
}

.license-info {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20rpx;
}

.info-item {
    font-size: 22rpx;
    color: #999;
    text-align: left;
}

.manual-input-text {
    display: block;
    text-align: center;
    font-size: 24rpx;
    color: #ff9500;
    text-decoration: underline;
    cursor: pointer;
}

.cert-form {
    margin-bottom: 30rpx;
    background-color: #fff;
    padding: 30rpx;
    border-radius: 12rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.form-item {
    margin-bottom: 40rpx;
    display: flex;
    flex-direction: column;
    transition: all 0.3s ease;
}

.form-item:last-child {
    margin-bottom: 0;
}

.form-label {
    display: block;
    font-size: 28rpx;
    color: #333;
    margin-bottom: 15rpx;
    font-weight: 500;
    display: flex;
    align-items: center;
}

.plate-input {
    display: flex;
    align-items: center;
    justify-content: center;
}

.province-input {
    width: 80rpx;
    height: 80rpx;
    border: 1rpx solid #ddd;
    border-radius: 6rpx;
    text-align: center;
    line-height: 80rpx;
    font-size: 32rpx;
    font-weight: bold;
    margin-right: 10rpx;
}

.plate-separator {
    font-size: 36rpx;
    color: #666;
    margin: 0 10rpx;
}

.plate-segment {
    width: 60rpx;
    height: 80rpx;
    border: 1rpx solid #ddd;
    border-radius: 6rpx;
    text-align: center;
    line-height: 80rpx;
    font-size: 28rpx;
    margin-right: 10rpx;
}

.plate-segment:last-child {
    margin-right: 0;
}

.form-input {
    width: 100%;
    height: 80rpx;
    border: 1rpx solid #ddd;
    border-radius: 6rpx;
    padding: 0 20rpx;
    font-size: 28rpx;
    color: #333;
    box-sizing: border-box;
    background-color: #fafafa;
    transition: all 0.3s ease;
    outline: none;
    cursor: pointer;
}

.form-input:hover:not(:disabled) {
    border-color: #ff9500;
    background-color: #fff;
}

.form-input:focus {
    border-color: #ff7d00;
    background-color: #fff;
    box-shadow: 0 0 0 4rpx rgba(255, 125, 0, 0.1);
    transform: translateY(-1rpx);
}

.form-input:disabled {
    background-color: #f5f5f5;
    color: #999;
    cursor: not-allowed;
    border-color: #e8e8e8;
}

.form-input::placeholder {
    color: #999;
    font-size: 26rpx;
}

.form-input.error {
    border-color: #ff4d4f;
    background-color: #fff1f0;
}

.form-input.error:focus {
    box-shadow: 0 0 0 4rpx rgba(255, 77, 79, 0.1);
}

.date-picker {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 80rpx;
    padding: 0 20rpx;
    background-color: #fafafa;
    border: 1rpx solid #ddd;
    border-radius: 6rpx;
    box-sizing: border-box;
    cursor: pointer;
}

.date-text {
    font-size: 28rpx;
    color: #333;
}

.date-picker:active {
    background-color: #f0f0f0;
}

.cert-tip {
    background-color: #fff8f2;
    padding: 20rpx;
    border-radius: 8rpx;
    margin-bottom: 30rpx;
    text-align: center;
}

.cert-tip text {
    font-size: 24rpx;
    color: #ff9500;
}

.submit-btn {
    width: 100%;
    height: 88rpx;
    background-color: #ff9500;
    color: #fff;
    font-size: 32rpx;
    font-weight: 500;
    border-radius: 44rpx;
    border: none;
    margin-bottom: 20rpx;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4rpx 12rpx rgba(255, 149, 0, 0.3);
}

.submit-btn:hover:not(:disabled) {
    background-color: #ff7d00;
    box-shadow: 0 6rpx 16rpx rgba(255, 149, 0, 0.4);
    transform: translateY(-2rpx);
}

.submit-btn:active:not(:disabled) {
    background-color: #ff6a00;
    transform: translateY(2rpx);
    box-shadow: 0 2rpx 6rpx rgba(255, 149, 0, 0.2);
}

.submit-btn:disabled {
    background-color: #d9d9d9;
    color: #999;
    box-shadow: none;
    cursor: not-allowed;
    transform: none;
}

.auth-text {
    display: block;
    text-align: center;
    font-size: 22rpx;
    color: #999;
    line-height: 1.5;
}

/* 响应式适配 */
@media (max-width: 750rpx) {
    .car-bind-page {
        padding: 0 20rpx;
    }

    .card-container {
        padding: 24rpx;
    }

    .use-item {
        padding: 24rpx 20rpx;
    }
}
</style>