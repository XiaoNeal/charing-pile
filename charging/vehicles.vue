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

                <!-- 错误提示 -->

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

            <!-- 自定义键盘（已替换为car-plate-edit组件） -->
            <!-- <view v-if="inputFocused" class="custom-keyboard">
                <!-- 数字键盘 -->
            <!-- <view class="keyboard-row">
                    <view v-for="num in ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']" :key="num"
                        class="keyboard-key number-key" @click="handleKeyClick(num)" v-if="showNumbers">
                        <text>{{ num }}</text>
                    </view>
                </view>
            
                <view class="keyboard-row">
                    <view v-for="letter in ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'P']" :key="letter"
                        class="keyboard-key letter-key" @click="handleKeyClick(letter)" v-if="showLetters">
                        <text>{{ letter }}</text>
                    </view>
                </view>
            
                <view class="keyboard-row">
                    <view v-for="letter in ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L']" :key="letter"
                        class="keyboard-key letter-key" @click="handleKeyClick(letter)" v-if="showLetters">
                        <text>{{ letter }}</text>
                    </view>
                </view>
               
                <view class="keyboard-row">
                    <view v-for="letter in ['Z', 'X', 'C', 'V', 'B', 'N', 'M']" :key="letter"
                        class="keyboard-key letter-key" @click="handleKeyClick(letter)" v-if="showLetters">
                        <text>{{ letter }}</text>
                    </view>
                    <view class="keyboard-key delete-key" @click="handleKeyClick('delete')">
                        <uni-icons type="back" size="32rpx" color="#333"></uni-icons>
                    </view>
                </view>
               
                <view class="keyboard-row" v-if="showEnergyChars">
                    <view v-for="char in ['D', 'F']" :key="char" class="keyboard-key special-key"
                        @click="handleKeyClick(char)">
                        <text>{{ char }}</text>
                    </view>
                </view>
               
                <view class="keyboard-row" v-if="showSpecialChars">
                    <view v-for="char in ['学', '警', '港', '澳', '领']" :key="char" class="keyboard-key special-key"
                        @click="handleKeyClick(char)">
                        <text>{{ char }}</text>
                    </view>
                </view>
            </view> -->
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
                <!-- 热门品牌 -->
                <view class="popular-brands" v-if="popularBrands.length > 0">
                    <text class="section-title">热门品牌</text>
                    <view class="popular-brands-list">
                        <view class="brand-item" v-for="(brand, index) in popularBrands" :key="index"
                            @click="selectBrand(brand)">
                            {{ brand }}
                        </view>
                    </view>
                </view>
                <!-- 品牌列表 -->
                <view class="brand-container">
                    <!-- 字母索引 -->
                    <view class="letter-index">
                        <view class="letter-item" v-for="(letter, index) in letterList" :key="index"
                            @click="scrollToLetter(letter)">
                            {{ letter }}
                        </view>
                    </view>
                    <!-- 品牌列表 -->
                    <scroll-view class="brand-scroll" scroll-y="true" :scroll-top="scrollTop"
                        scroll-with-animation="true">
                        <view v-for="(group, index) in groupedBrands" :key="index" :id="'letter-' + group.letter">
                            <view class="letter-header">{{ group.letter }}</view>
                            <view class="brand-list">
                                <view class="brand-item" v-for="(brand, brandIndex) in group.brands" :key="brandIndex"
                                    @click="selectBrand(brand)">
                                    {{ brand }}
                                </view>
                            </view>
                        </view>
                    </scroll-view>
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
                        <!-- 直接使用uni-datetime-picker组件，应用date-picker样式 -->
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

        <!-- 隐藏输入框（智能键盘核心） -->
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
            plateNumber: ['', '', '', '', '', '', ''], //需要设置的默认车牌
            plate: '', //输入的车牌
            selectedProvince: '',    // 选中的省份
            carNumberInput: '',      // 车牌输入真实值（省份后部分）
            carSegments: [],         // 车牌分段展示（后7位）
            inputFocused: false,     // 输入框是否聚焦
            focusIndex: 0,           // 当前聚焦的分段索引
            carNumberError: '',      // 车牌错误提示
            maxCarLength: 8,         // 最大车牌长度（新能源）
            isDefault: false,        // 是否设为默认
            selectedUse: '',         // 选中的车辆用途
            isSaving: false,         // 保存中状态
            submitLock: false,       // 防重复提交锁

            // 车辆列表
            vehicles: [],
            // 是否显示添加车辆表单
            showAddForm: false,
            // 是否显示车辆认证界面
            showCertification: false,
            // 当前选择的车辆
            selectedVehicle: null,
            // 认证表单数据
            certificationForm: {
                plateNumber: '',
                vin: '',
                registerDate: ''
            },
            // 车牌号分段
            certCarSegments: [],      // 是否显示添加车辆表单（默认不显示，先展示车辆列表）
            loading: false,          // 加载状态
            editingVehicle: null,     // 当前正在编辑的车辆

            // 车辆用途选项
            useOptions: [
                {
                    name: "私家车",
                    value: 0,
                    icon: "/static/private-car.png"
                },
                {
                    name: "网约车",
                    value: 1,
                    icon: "/static/online-car.png"
                },
                {
                    name: "出租车",
                    value: 2,
                    icon: "/static/taxi-car.png"
                },
                {
                    name: "物流/商用车",
                    value: 3,
                    icon: "/static/logistics-car.png"
                }
            ],
            // 车辆品牌列表
            vehicleBrands: [],
            // 选中的品牌
            selectedBrand: "",
            // 是否显示品牌选择弹窗
            showBrandPicker: false,
            // 品牌搜索文本
            brandSearchText: '',
            // 车型搜索文本
            modelSearchText: '',
            // 字母索引列表
            letterList: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'],
            // 滚动位置
            scrollTop: 0,
            // 热门品牌
            popularBrands: ['比亚迪', '埃安', '特斯拉', '吉利', '理想', '东风风神', '荣威', '小鹏', '长安', '北汽新能源'],
            // 车型选择相关
            selectedSeries: '',
            selectedModel: '',
            vehicleSeries: [],
            vehicleModels: [],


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
            const isLengthValid = [6, 7].includes(this.carNumberInput.length);
            return typeof this.selectedUse === 'number' && !!this.selectedProvince && isLengthValid && this.validateCarNumber() && !!this.selectedBrand && !!this.selectedModel;
        },
        // 过滤后的品牌列表
        filteredBrands() {
            // 确保vehicleBrands是数组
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
            // 确保vehicleModels是数组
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
            const groups = {};
            // 确保filteredBrands是数组再进行forEach操作
            const brandsArray = Array.isArray(this.filteredBrands) ? this.filteredBrands : [];
            brandsArray.forEach(brand => {
                const firstChar = brand.charAt(0).toUpperCase();
                if (!groups[firstChar]) {
                    groups[firstChar] = [];
                }
                groups[firstChar].push(brand);
            });
            // 转换为数组并排序
            return Object.keys(groups)
                .sort()
                .map(letter => ({
                    letter,
                    brands: groups[letter]
                }));
        },
        // 控制显示数字键盘
        showNumbers() {
            // 第一位只能输入字母，其他位置可以输入数字
            return this.focusIndex > 0;
        },
        // 控制显示字母键盘
        showLetters() {
            // 第一位必须是字母
            // 中间位可以是字母
            // 如果是新能源车牌最后一位(D/F)，则不显示字母键盘
            return this.focusIndex < 6 || (this.focusIndex === 6 && this.carNumberInput.length < 7);
        },
        // 控制显示新能源专用字符(D/F)
        showEnergyChars() {
            // 只有在输入第7位（新能源车牌）时显示
            return this.focusIndex === 6 && this.carNumberInput.length >= 7;
        },
        // 控制显示特殊字符（学、警、港、澳、领）
        showSpecialChars() {
            // 只有在输入第2位（省份后面）时显示特殊字符
            return this.focusIndex === 1;
        }
    },
    watch: {
        // 监听输入值，拆分成分段展示 + 自动跳位
        carNumberInput: {
            immediate: true,
            handler(val) {
                this.splitCarSegments(val);
                this.validateCarNumber();
            }
        },
        // 省份选中后自动更新校验并聚焦第一个输入位
        selectedProvince() {
            this.validateCarNumber();
            if (this.selectedProvince) {
                this.focusCarInput(0);
            }
        },

        // 监听选择的车辆变化，自动填充认证表单
        selectedVehicle(newVal) {
            if (newVal) {
                this.certificationForm.plateNumber = newVal.carNumber;
                this.formatCertCarNumber(newVal.carNumber);
            }
        },
        // 监听认证表单的注册日期变化，同步更新临时日期变量
        'certificationForm.registerDate'(newVal) {
            this.tempRegisterDate = newVal;
        }
    },

    // 页面加载时
    onLoad(options) {
        // 初始化分段数组
        this.splitCarSegments('');
        // 获取车辆列表
        this.getVehiclesList();
        // 预先加载车辆品牌数据
        this.getVehicleBrandsList();
    },

    // 页面显示时
    onShow() {
        // 页面每次显示时，只有在没有车辆数据的情况下才重新获取车辆列表
        if (this.vehicles.length === 0) {
            this.getVehiclesList();
        }
    },
    methods: {
        // 返回上一页
        handleBack() {
            uni.navigateBack({ delta: 1 });
        },

        listenPlateChange(value) {
            const fullPlate = value.join('');
            this.plate = fullPlate;

            // 更新selectedProvince和carNumberInput以保持与原有逻辑兼容
            if (fullPlate) {
                this.selectedProvince = fullPlate[0]; // 省份位
                this.carNumberInput = fullPlate.substring(1); // 剩余部分
            } else {
                this.selectedProvince = '';
                this.carNumberInput = '';
            }
        },


        // 切换默认车辆
        toggleDefault() {
            // 移除振动反馈避免抖动
            // uni.vibrateShort({ type: 'light' });
            this.isDefault = !this.isDefault;
        },

        // 打开省份选择弹窗
        openProvincePicker() {
            this.$refs.provincePopup.open();
            uni.vibrateShort({ type: 'light' });
        },

        // 关闭省份选择弹窗
        closeProvincePicker() {
            this.$refs.provincePopup.close();
        },

        // 选择省份
        selectProvince(prov) {
            this.selectedProvince = prov;
            this.closeProvincePicker();
            // 选完省份自动聚焦第一个输入位
            this.focusCarInput(0);
            uni.vibrateShort({ type: 'light' });
        },

        // 打开日期选择器，初始化临时日期变量
        openDatePicker() {
            console.log('openDatePicker called');
            // 初始化临时日期为当前表单值
            this.tempRegisterDate = this.certificationForm.registerDate;
            this.showDatePicker = true;
            console.log('showDatePicker set to:', this.showDatePicker);
        },

        // 日期选择确认
        confirmDate() {
            this.certificationForm.registerDate = this.tempRegisterDate;
            this.showDatePicker = false;
        },

        // 取消日期选择，不修改表单值
        cancelDate() {
            this.showDatePicker = false;
        },

        // 聚焦指定位置的输入框（核心方法）
        focusCarInput(index = 0) {
            if (!this.selectedProvince) {
                this.openProvincePicker();
                return;
            }

            // 边界处理：最大索引为6（0-6共7位）
            const targetIndex = Math.max(0, Math.min(6, index));
            this.focusIndex = targetIndex;
            this.inputFocused = true;

            // 直接管理焦点状态，不聚焦隐藏输入框，避免唤起系统键盘
            // 自定义键盘的输入通过handleKeyClick方法直接处理
        },

        // 拆分车牌为分段展示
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

        // 智能分段验证（根据位置验证）
        validateCarSegment(value) {
            // 不进行分段验证，直接清空错误信息
            this.carNumberError = '';
            return '';
        },

        // 处理键盘按键（退格反向跳转）
        handleKeyDown(e) {
            // #ifdef H5
            // 监听退格键
            if (e.key === 'Backspace') {
                const currentLength = this.carNumberInput.length;

                // 当前输入为空且在首位，打开省份选择
                if (currentLength === 0 && this.focusIndex === 0) {
                    this.openProvincePicker();
                    e.preventDefault();
                    return;
                }

                // 有输入内容时，退格后聚焦到上一位
                if (currentLength > 0) {
                    const newIndex = Math.max(0, currentLength - 1);
                    this.focusIndex = newIndex;

                    // H5端光标定位
                    const inputRef = this.$refs.carInput;
                    const inputEl = inputRef?.$el || inputRef;
                    if (inputEl?.setSelectionRange) {
                        inputEl.setSelectionRange(newIndex, newIndex);
                    }
                }
            }
            // #endif
        },

        // 处理车牌输入（核心：自动跳位+智能验证）
        handleCarInput(e) {
            let value = e.detail.value.toUpperCase();

            // 严格过滤：仅保留字母和数字
            value = value.replace(/[^A-Z0-9]/g, '');

            // 限制长度
            if (value.length > 7) {
                value = value.slice(0, 7);
            }

            // 智能输入验证
            const error = this.validateCarSegment(value);
            if (error) {
                this.carNumberError = error;
                // 保留有效输入
                value = value.slice(0, -1);
            } else {
                this.carNumberError = '';
            }

            // 计算输入前后的长度变化
            const prevLength = this.carNumberInput.length;
            const currLength = value.length;

            // 输入新增字符：自动跳转到下一位
            if (currLength > prevLength && currLength <= 7) {
                const nextIndex = currLength; // 新长度即为下一个索引
                // 未到最后一位时自动跳转
                if (nextIndex < 7) {
                    this.focusIndex = nextIndex;
                    // 保持输入框聚焦并定位光标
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
                } else {
                    // 输满7位自动失焦
                    this.inputFocused = false;
                }
            }
            // 输入减少字符：自动跳转到前一位
            else if (currLength < prevLength) {
                this.focusIndex = currLength;
            }

            this.carNumberInput = value;
        },

        // 输入框失焦处理
        handleInputBlur() {
            this.inputFocused = false;
            this.validateCarNumber();
        },

        // 输入完成（点击完成按钮）
        handleInputConfirm() {
            this.inputFocused = false;
            this.validateCarNumber();
        },

        // 处理自定义键盘按键点击
        handleKeyClick(key) {
            if (!this.selectedProvince) {
                this.openProvincePicker();
                return;
            }

            // 移除振动反馈避免抖动
            // uni.vibrateShort({ type: 'light' });

            if (key === 'delete') {
                // 处理删除键
                if (this.carNumberInput.length > 0) {
                    const newValue = this.carNumberInput.slice(0, -1);
                    this.carNumberInput = newValue;
                    // 使用$nextTick确保DOM更新后再更新焦点位置
                    this.$nextTick(() => {
                        this.focusIndex = Math.max(0, this.carNumberInput.length);
                        this.inputFocused = true;
                    });
                }
            } else {
                // 根据当前焦点位置验证输入
                let isValid = false;

                // 第1位：省份简称已通过弹窗选择，这里从第2位开始验证
                // 第2位：只能是字母
                if (this.focusIndex === 0) {
                    const letterRegex = /^[A-Z]$/;
                    isValid = letterRegex.test(key);
                }
                // 第3-7位：字母或数字（常规车牌）
                else if (this.focusIndex >= 1 && this.focusIndex <= 5) {
                    // 常规车牌，第3-7位可以是字母或数字
                    isValid = /^[A-Z0-9]$/.test(key);
                }
                // 第8位（新能源车牌）：只能是D或F
                else if (this.focusIndex === 6 && this.carNumberInput.length >= 6) {
                    isValid = /^[DF]$/.test(key);
                }
                // 允许特殊字符
                if (!isValid) {
                    const specialChars = ['学', '警', '港', '澳', '领'];
                    isValid = specialChars.includes(key);
                }

                if (isValid) {
                    // 如果是第8位（新能源），直接替换最后一位或添加
                    if (this.focusIndex === 6 && this.carNumberInput.length >= 6) {
                        if (this.carNumberInput.length === 7) {
                            this.carNumberInput = this.carNumberInput.slice(0, -1) + key;
                        } else {
                            this.carNumberInput += key;
                        }
                    } else if (this.carNumberInput.length < 7) {
                        this.carNumberInput += key;
                    }

                    // 使用$nextTick确保DOM更新后再更新焦点位置
                    this.$nextTick(() => {
                        const currLength = this.carNumberInput.length;
                        // 根据车牌类型设置下一个焦点位置
                        if ((currLength < 7) ||
                            (currLength === 7 && /[DF]$/.test(this.carNumberInput))) {
                            this.focusIndex = currLength;
                            this.inputFocused = true;
                        } else if (currLength >= 7) {
                            // 常规车牌输满7位或新能源车牌输满8位自动失焦
                            this.inputFocused = false;
                        }
                    });

                    this.validateCarNumber();
                }
            }
        },

        // 车牌格式校验
        validateCarNumber() {
            this.carNumberError = '';
            const { selectedProvince, carNumberInput, fullCarNumber } = this;

            // 1. 未选省份
            if (!selectedProvince) {
                // this.carNumberError = "请先选择省份/地区";
                return false;
            }

            // 2. 长度校验 - 输入过程中不显示错误提示，避免影响自动跳位
            // if (fullCarNumber.length < 7) {
            //     const lackNum = 7 - fullCarNumber.length;
            //     this.carNumberError = `还需输入${lackNum}位字符`;
            //     return false;
            // }

            // 3. 格式规则校验
            const provinceRegex = /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼港澳使领馆警学]{1}/;
            const letterRegex = /[A-Z]{1}/;
            const numLetterRegex = /[A-Z0-9]{5,6}/;

            const provincePart = fullCarNumber.substring(0, 1);
            const letterPart = fullCarNumber.substring(1, 2);
            const restPart = fullCarNumber.substring(2);

            if (!provinceRegex.test(provincePart)) {
                this.carNumberError = "省份简称格式错误";
                return false;
            }
            if (!letterRegex.test(letterPart)) {
                this.carNumberError = "第二位需为大写字母";
                return false;
            }
            if (!numLetterRegex.test(restPart)) {
                this.carNumberError = "后5/6位需为字母或数字";
                return false;
            }

            // 4. 新能源车牌特殊校验
            if (carNumberInput.length === 7) {
                const energyRegex = /[DFdf]{1}$/; // 新能源车牌最后一位为D/F
                if (!energyRegex.test(carNumberInput)) {
                    this.carNumberError = "新能源车牌最后一位需为D/F";
                    return false;
                }
            }

            return true;
        },

        // 选择车辆用途
        selectUse(value) {
            if (this.selectedUse === value) return;

            this.selectedUse = value;
            // 移除振动反馈避免抖动
            // uni.vibrateShort({ type: 'light' });
            this.closeKeyboard();
        },

        // 关闭自定义键盘
        closeKeyboard() {
            this.inputFocused = false;
        },


        // 根据车辆用途获取对应的图标
        getVehicleUseIcon(vehicle) {
            console.log('carType:', vehicle.carType, vehicle);
            // 根据车辆用途返回对应的图标路径
            switch (vehicle.carType) {
                case 0:
                    return '/static/private-car.png';
                case 1:
                    return '/static/online-car.png';
                case 2:
                    return '/static/taxi-car.png';
                case 3:
                    return '/static/logistics-car.png';
                default:
                    return '/static/private-car.png';
            }
        },

        // 格式化车牌号（中间显示星号）
        formatCarNumber(carNumber) {
            if (!carNumber || carNumber.length < 3) {
                return carNumber;
            }
            // 保留前两位和最后两位，中间用星号替换
            const firstTwo = carNumber.slice(0, 2);
            const lastTwo = carNumber.slice(-2);
            const middleLength = carNumber.length - 4;
            const middleStars = '*'.repeat(middleLength);
            return firstTwo + middleStars + lastTwo;
        },

        // 切换车牌号显示状态
        toggleCarNumber(vehicle) {
            vehicle.showCarNumber = !vehicle.showCarNumber;
        },

        // 获取车辆品牌列表
        async getVehicleBrandsList() {
            try {
                const res = await getVehicleBrands();
                if (res.status === 200) {
                    // 确保vehicleBrands始终是一个数组
                    this.vehicleBrands = Array.isArray(res.data) ? res.data : [];
                } else {
                    uni.showToast({
                        title: res.msg || "获取车辆品牌列表失败",
                        icon: "none",
                        duration: 2000
                    });
                    this.vehicleBrands = [];
                }
            } catch (e) {
                console.error('获取车辆品牌列表失败:', e);
                uni.showToast({
                    title: "网络异常，请稍后再试",
                    icon: "none",
                    duration: 2000
                });
                this.vehicleBrands = [];
            }
        },

        // 打开品牌选择弹窗
        openBrandPicker() {
            // 如果品牌列表为空，先获取品牌列表并显示加载提示
            if (this.vehicleBrands.length === 0) {
                uni.showLoading({
                    title: '加载品牌列表中...'
                });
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

        // 关闭品牌选择弹窗
        closeBrandPicker() {
            this.$refs.brandPopup.close();
        },

        // 选择品牌
        selectBrand(brand) {
            this.selectedBrand = brand;
            // TODO: 获取车系列表
            // this.getVehicleSeries(brand);
            this.closeBrandPicker();
        },
        // 滚动到指定字母
        scrollToLetter(letter) {
            // 使用uni-app原生API获取元素位置
            uni.createSelectorQuery().in(this)
                .select(`#letter-${letter}`)
                .boundingClientRect()
                .exec((rects) => {
                    if (rects && rects[0]) {
                        const rect = rects[0];
                        // 设置滚动位置
                        this.scrollTop = this.scrollTop + rect.top - 100;
                    }
                });
        },
        // 获取车系列表
        async getVehicleSeries(brand) {
            try {
                // TODO: 实现获取车系的API调用
                // const res = await getVehicleSeries(brand);
                // this.vehicleSeries = res.data || [];
                // 模拟车系数据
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
        // 选择车系
        selectSeries(series) {
            this.selectedSeries = series;
            // TODO: 获取车型列表
            // this.getVehicleModels(brand, series);
        },
        // 获取车型列表
        async getVehicleModels(brand, series) {
            try {
                // TODO: 实现获取车型的API调用
                // const res = await getVehicleModels(brand, series);
                // this.vehicleModels = res.data || [];
                // 模拟车型数据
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
        // 获取车辆列表
        async getVehiclesList() {
            this.loading = true;
            try {
                // 使用导入的getUserVehicles函数
                const res = await getUserVehicles(this.userInfo.userId || 0); // 使用用户真实ID
                console.log('获取车辆列表响应:', res);
                if (res.status === 200) {
                    // 适配接口返回格式
                    this.vehicles = res.data.map(item => ({
                        id: item.id,
                        carNumber: item.plateNumber,
                        plateNumber: item.plateNumber, // 保留原始车牌号字段，用于接口调用
                        showCarNumber: false, // 默认隐藏部分车牌号
                        brandName: item.brandName,
                        modelName: item.modelName,
                        carType: item.carType,
                        batteryCapacity: item.batteryCapacity,
                        vin: item.vin,
                        vehicleUse: item.vehicleUse || '', // 车辆用途
                        isDefault: item.isDefault || false, // 使用接口返回的默认状态
                        userId: item.userId || 2, // 保留用户ID字段，用于接口调用
                        createTime: item.createTime,
                        updateTime: item.updateTime
                    })).sort((a, b) => {
                        // 按创建时间升序排序，后添加的排在后面
                        if (a.createTime && b.createTime) {
                            return new Date(a.createTime) - new Date(b.createTime);
                        }
                        // 如果没有创建时间，按ID升序排序
                        return a.id - b.id;
                    }) || [];
                } else if (res.status === 500) {
                    // 没有配置汽车信息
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

        // 重置表单
        resetForm() {
            this.plateNumber = ['', '', '', '', '', '', '', '']; // 重置车牌号数组
            this.selectedProvince = '';
            this.carNumberInput = '';
            this.carSegments = [];
            this.isDefault = false;
            this.selectedUse = '';
            this.carNumberError = '';
            this.inputFocused = false;
            this.focusIndex = 0;
            this.editingVehicle = null;
            this.selectedBrand = ''; // 重置车辆品牌选择
            this.selectedModel = ''; // 重置车辆型号输入
        },

        // 提交保存
        async handleSave() {
            if (this.submitLock || this.isSaving) return;

            // 最终校验
            if (!this.validateCarNumber()) {
                // 移除振动反馈避免抖动
                // uni.vibrateShort({ type: 'medium' });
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
                // 构造参数
                const vehicleParams = {
                    userId: this.userInfo.userId || 0, // 用户ID
                    plateNumber: this.fullCarNumber, // 车牌号
                    brandName: this.selectedBrand, // 车品牌名
                    modelName: this.selectedModel, // 车辆型号
                    carType: this.selectedUse, // 车辆用途，0-私家车，1-网约车，2-出租车，3-物流/商用车
                    batteryCapacity: 0, // 电池度数，暂时为0
                    vin: "", // 车辆识别码，暂时为空
                    isDefault: this.isDefault ? 1 : 0 // 是否设为默认车辆，1为默认，0为非默认
                };

                let res;
                let successMsg;
                let params;

                if (this.editingVehicle) {
                    // 编辑操作 - 使用同一个InsertUserVehicles接口，需要包含车辆ID
                    params = [{
                        ...vehicleParams,
                        id: this.editingVehicle.id // 车辆ID
                    }];
                    successMsg = "车辆信息更新成功";
                } else {
                    // 添加操作
                    params = [vehicleParams];
                    successMsg = "车辆绑定成功";
                }

                // 调用接口
                res = await bindVehicle(params);

                if (res.status === 200) {
                    uni.showToast({
                        title: successMsg,
                        icon: "success",
                        duration: 2000
                    });
                    // 更新成功后，重新获取车辆列表
                    this.getVehiclesList();
                    // 清空表单
                    this.resetForm();
                    // 隐藏表单，显示车辆列表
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

        // 验证车辆
        verifyVehicle(vehicle) {
            this.selectedVehicle = vehicle;
            this.showCertification = true;
            // 初始化认证表单数据
            this.certificationForm = {
                plateNumber: vehicle.plateNumber,
                vin: vehicle.vin || '',
                registerDate: ''
            };
            // 格式化车牌号分段显示
            this.formatCertCarNumber(vehicle.plateNumber);
        },

        // 格式化认证表单的车牌号分段显示
        formatCertCarNumber(plateNumber) {
            if (!plateNumber) {
                this.certCarSegments = Array(7).fill('');
                return;
            }

            // 去掉省份后的部分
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

        // 格式化认证车牌号
        // formatCertCarNumber(carNumber) {
        //     if (!carNumber) return '';

        //     this.certificationForm.plateNumber = carNumber;
        //     const segments = carNumber.slice(1).split('');
        //     this.certCarSegments = segments;
        // },

        // 删除车辆
        async deleteVehicle(vehicle) {
            uni.showModal({
                title: "确认删除",
                content: `确定要删除车辆${vehicle.carNumber}吗？`,
                success: async (res) => {
                    if (res.confirm) {
                        try {
                            // 构造删除请求参数
                            const params = [
                                {
                                    id: vehicle.id // 车辆ID
                                }
                            ];

                            // 调用删除车辆接口
                            const res = await deleteVehicleApi(params);

                            if (res.status === 200) {
                                uni.showToast({
                                    title: res.msg || "删除成功",
                                    icon: "success",
                                    duration: 2000
                                });

                                // 删除成功后，重新获取车辆列表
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

        // 显示车辆选项
        showVehicleOptions(vehicle) {
            // 这里可以实现显示车辆更多选项的逻辑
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

        // 滚动到表单区域
        scrollToForm() {
            // 滚动到表单区域
            uni.createSelectorQuery().in(this).select('.cert-form').boundingClientRect(rect => {
                if (rect) {
                    uni.pageScrollTo({
                        scrollTop: rect.top + 100,
                        duration: 300
                    });
                }
            }).exec();
        },

        // 提交车辆认证
        async submitCertification() {
            // 表单验证
            if (!this.certificationForm.vin) {
                uni.showToast({
                    title: '请填写车辆VIN码',
                    icon: 'none',
                    duration: 2000
                });
                return;
            }

            // VIN码长度验证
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

                // 构造请求数据
                const vehicleData = {
                    id: this.selectedVehicle.id, // 车辆信息ID（修改时需要）
                    userId: this.selectedVehicle.userId || 2, // 用户ID
                    plateNumber: this.selectedVehicle.plateNumber, // 车牌号
                    brandName: this.selectedVehicle.brandName || '', // 车品牌名
                    modelName: this.selectedVehicle.modelName || '', // 车辆型号
                    carType: this.selectedVehicle.carType || 0, // 新能源类型
                    batteryCapacity: this.selectedVehicle.batteryCapacity || 0, // 电池度数
                    vin: this.certificationForm.vin, // 车辆识别码
                    isDefault: this.selectedVehicle.isDefault ? 1 : 0, // 是否设为默认
                    // 注册日期可选，如填写则添加到请求数据中
                    ...(this.certificationForm.registerDate && { registerDate: this.certificationForm.registerDate })
                };

                // 调用绑定车辆接口
                const res = await bindVehicle([vehicleData]);

                if (res.status === 200) {
                    uni.showToast({
                        title: res.msg || '认证成功',
                        icon: 'success',
                        duration: 2000
                    });

                    // 更新本地车辆数据
                    const vehicleIndex = this.vehicles.findIndex(v => v.id === this.selectedVehicle.id);
                    if (vehicleIndex !== -1) {
                        this.vehicles[vehicleIndex].vin = this.certificationForm.vin;
                    }

                    // 关闭认证界面
                    setTimeout(() => {
                        this.showCertification = false;
                        // 重新获取车辆列表，确保数据最新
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

        // 设为默认车辆
        async setDefaultVehicle(vehicle) {
            // 构造请求数据，传递所有必要的参数
            const data = [{
                id: vehicle.id, // 车辆信息ID
                userId: vehicle.userId || 2, // 用户ID
                plateNumber: vehicle.plateNumber, // 车牌号
                brandName: vehicle.brandName, // 车品牌名
                modelName: vehicle.modelName, // 车辆型号
                carType: vehicle.carType, // 新能源类型 0-纯电 1-插混/增程
                batteryCapacity: vehicle.batteryCapacity, // 电池度数
                vin: vehicle.vin, // 车辆识别码
                isDefault: 1 // 设为默认车辆，1为默认，0为非默认
            }];

            try {
                // 调用InsertUserVehicles接口（通过bindVehicle函数）
                const res = await bindVehicle(data);

                if (res.status === 200) {
                    uni.showToast({
                        title: res.msg || "设为默认车辆成功",
                        icon: "success",
                        duration: 2000
                    });

                    // 更新本地车辆列表，将当前车辆设为默认，其他车辆设为非默认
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

        // 编辑车辆信息
        editVehicle(vehicle) {
            this.editingVehicle = vehicle;
            // 填充表单数据
            if (vehicle && vehicle.plateNumber) {
                const fullPlate = vehicle.plateNumber;
                
                // 将车牌号转换为数组格式，用于car-plate-edit组件
                const plateArray = fullPlate.split('');
                // 确保数组长度为8（新能源车牌），不足则补空字符串
                while (plateArray.length < 8) {
                    plateArray.push('');
                }
                this.plateNumber = plateArray;
                
                // 更新selectedProvince和carNumberInput以保持与原有逻辑兼容
                this.selectedProvince = fullPlate[0]; // 省份位
                this.carNumberInput = fullPlate.substring(1); // 剩余部分
                
                // 设置车辆用途
                this.selectedUse = typeof vehicle.carType === 'number' ? vehicle.carType : '';
                // 设置是否为默认车辆，将数字转换为布尔值（1为默认，0为非默认）
                this.isDefault = vehicle.isDefault === 1 || false;
                // 设置车辆品牌
                this.selectedBrand = vehicle.brandName || '';
                // 设置车辆型号
                this.selectedModel = vehicle.modelName || '';
                // 显示编辑表单
                this.showAddForm = true;
            }
        },

        // 上传行驶证图片
        uploadLicense() {
            // 调用系统相机/相册选择图片
            uni.chooseImage({
                count: 1,
                sizeType: ['compressed'],
                sourceType: ['camera', 'album'],
                success: (res) => {
                    const tempFilePaths = res.tempFilePaths;

                    // 模拟行驶证识别（实际项目中会调用OCR接口）
                    uni.showLoading({
                        title: '识别行驶证信息...'
                    });

                    // 模拟识别延迟
                    setTimeout(() => {
                        uni.hideLoading();

                        // 模拟识别结果（实际项目中从OCR接口获取）
                        const ocrResult = {
                            plateNumber: '京A12345',
                            vin: 'LBVFP19038S000001',
                            registerDate: '2023-01-01'
                        };

                        // 填充到表单
                        this.certificationForm.plateNumber = ocrResult.plateNumber;
                        this.certificationForm.vin = ocrResult.vin;
                        this.certificationForm.registerDate = ocrResult.registerDate;

                        // 更新车牌号分段显示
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
        },





        // 上传行驶证图片
        uploadLicense() {
            // 调用系统相机/相册选择图片
            uni.chooseImage({
                count: 1,
                sizeType: ['compressed'],
                sourceType: ['camera', 'album'],
                success: (res) => {
                    const tempFilePaths = res.tempFilePaths;

                    // 模拟行驶证识别（实际项目中会调用OCR接口）
                    uni.showLoading({
                        title: '识别行驶证信息...'
                    });

                    // 模拟识别延迟
                    setTimeout(() => {
                        uni.hideLoading();

                        // 模拟识别结果（实际项目中从OCR接口获取）
                        const ocrResult = {
                            plateNumber: '京A12345',
                            vin: 'LBVFP19038S000001',
                            registerDate: '2023-01-01'
                        };

                        // 填充到表单
                        this.certificationForm.plateNumber = ocrResult.plateNumber;
                        this.certificationForm.vin = ocrResult.vin;
                        this.certificationForm.registerDate = ocrResult.registerDate;

                        // 更新车牌号分段显示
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
        },

        // 滚动到表单区域
        scrollToForm() {
            // 找到表单元素并滚动到视图
            uni.createSelectorQuery().select('.cert-form').boundingClientRect((rect) => {
                if (rect) {
                    uni.pageScrollTo({
                        scrollTop: rect.top + uni.pageScrollGetScrollTop(),
                        duration: 300
                    });
                }
            }).exec();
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
    // 使用padding-top代替margin-top，避免高度溢出
    padding-top: var(--status-bar-height, 20px);
    padding-top: calc(var(--status-bar-height, 20px) + 44px);

    // 适配小程序/APP安全区域
    padding-bottom: constant(safe-area-inset-bottom);
    padding-bottom: env(safe-area-inset-bottom);
}

.main-content {
    padding: 30rpx 0;
    // 当内容超出时，只在main-content区域内滚动
    overflow-y: auto;
    // 设置最小高度，确保内容能够完整显示
    min-height: calc(100vh - 400rpx);
    margin-top:20px
}

// 卡片容器样式（统一模块风格）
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
    }

    .custom-switch.active {
        background-color: #ff7d00;
    }

    .custom-switch .switch-handle {
        width: 32rpx;
        height: 32rpx;
        background-color: #fff;
        border-radius: 50%;
        position: absolute;
        top: 4rpx;
        left: 4rpx;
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

        // 车牌背景板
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

                    // 光标样式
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

        // 输入引导提示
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

    // 错误提示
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

/* 自定义键盘 */
.custom-keyboard {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: #f8f8f8;
    border-top: 1px solid #e5e5e5;
    padding: 20rpx;
    box-shadow: 0 -2rpx 12rpx rgba(0, 0, 0, 0.08);
    z-index: 1000;
    border-radius: 16rpx 16rpx 0 0;

    // 适配安全区域
    padding-bottom: constant(safe-area-inset-bottom);
    padding-bottom: env(safe-area-inset-bottom);

    .keyboard-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 16rpx;
    }

    .keyboard-row:last-child {
        margin-bottom: constant(safe-area-inset-bottom);
        margin-bottom: env(safe-area-inset-bottom);
    }

    .keyboard-key {
        flex: 1;
        height: 96rpx;
        margin: 0 8rpx;
        background: #fff;
        border-radius: 12rpx;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 32rpx;
        font-weight: 500;
        color: #333;
        cursor: pointer;
    }

    /* 移除:active状态背景色变化避免抖动 */
    .keyboard-key:active {}

    .keyboard-key text {
        user-select: none;
    }

    .number-key {
        background: #fff;
    }

    .letter-key {
        background: #fff;
    }

    .special-key {
        background: #fff;
        font-size: 28rpx;
    }

    .delete-key {
        background: #fff;

        uni-icons {

            /* 移除:active状态背景色变化避免抖动 */
            &:active {}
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

        /* 移除:active状态背景色变化避免抖动 */
        &:active {}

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
        // text-align: center;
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

        /* 移除hover效果避免抖动 */
        &.save-btn-hover {}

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

/* 省份选择弹窗 */
.province-picker {
    padding: 20rpx 30rpx;
    width: 100%;
    box-sizing: border-box;
    border-radius: 16rpx 16rpx 0 0;
    max-height: 80vh;
    overflow-y: auto;

    // 适配安全区域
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

            /* 移除:active状态背景色变化避免抖动 */
            &:active {}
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
                // transform: translateY(-2rpx);
            }

            &:active {
                background: $light-orange;
                border-color: $primary-color;
                color: $primary-color;
                // transform: scale(0.96);
            }
        }
    }
}

/* 品牌选择弹窗 */
.brand-picker {
    padding: 0;
    width: 100%;
    box-sizing: border-box;
    border-radius: 16rpx 16rpx 0 0;
    max-height: 85vh;
    overflow: hidden;
    background-color: #fff;

    // 适配安全区域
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

            /* 移除:active状态背景色变化避免抖动 */
            &:active {}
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

        .letter-index {
            width: 56rpx;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 20rpx 0;
            background-color: #f8f8f8;

            .letter-item {
                font-size: 20rpx;
                color: #666;
                margin-bottom: 12rpx;
                cursor: pointer;
                width: 40rpx;
                height: 40rpx;
                line-height: 40rpx;
                text-align: center;
                border-radius: 50%;

                &:hover,
                &:active {
                    background-color: $gray;
                    color: $primary-color;
                }
            }
        }

        .brand-scroll {
            flex: 1;
            overflow-y: auto;
            padding: 0 30rpx;
        }
    }

    .letter-header {
        font-size: 28rpx;
        font-weight: 600;
        color: $text-main;
        margin: 20rpx 0 12rpx 0;
        padding-left: 10rpx;
    }

    .brand-list {
        display: flex;
        flex-wrap: wrap;
        gap: 16rpx;
        justify-content: space-between;
        margin-bottom: 20rpx;

        .brand-item {
            flex: 0 0 calc(33.333% - 11rpx);
            min-width: calc(33.333% - 11rpx);
            max-width: calc(33.333% - 11rpx);
            height: 88rpx;
            line-height: 88rpx;
            text-align: center;
            background: #fff;
            border-radius: $radius-md;
            font-size: 28rpx;
            color: $text-main;
            border: 1px solid $gray;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            transition: all 0.2s ease;

            &:active {
                background: $light-orange;
                border-color: $primary-color;
                color: $primary-color;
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

/* 车辆主容器 */
.vehicle-main {
    display: flex;
    align-items: center;
    gap: 20rpx;
}

/* 车辆图片 */
.vehicle-image {
    width: 200rpx;
    height: 200rpx;
    flex-shrink: 0;
    object-fit: contain;
    background-color: #fafafa;
    border-radius: 12rpx;
    padding: 20rpx;
}

/* 车辆内容容器 */
.vehicle-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16rpx;
    min-width: 0;
}

/* 车辆头部 */
.vehicle-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
}

/* 头部左侧 */
.header-left {
    display: flex;
    align-items: center;
    gap: 12rpx;
    flex: 1;
    flex-wrap: wrap;
}

/* 车牌号 */
.vehicle-number {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

/* 头部右侧 */
.header-right {
    display: flex;
    align-items: center;
    gap: 8rpx;
}

/* 默认标签 */
.default-tag {
    font-size: 20rpx;
    color: #fff;
    background-color: #ff9500;
    padding: 2rpx 10rpx;
    border-radius: 10rpx;
    white-space: nowrap;
}

/* 查看按钮 */
.eye-btn {
    font-size: 28rpx;
    cursor: pointer;
    transition: all 0.2s ease;
    line-height: 1;
}

.eye-btn:active {
    transform: scale(1.2);
}

/* 车辆详细信息 */
.vehicle-detail {
    display: flex;
    flex-direction: column;
    gap: 4rpx;
}

/* 详情项 */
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

/* 车辆操作区 */
.vehicle-actions {
    display: flex;
    align-items: center;
    gap: 8rpx;
    margin-top: 4rpx;
    flex-wrap: wrap;
}

/* 操作按钮 */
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

/* 认证按钮 */
.verify-btn {
    color: #fff;
    background-color: #ff9500;
    box-shadow: 0 1rpx 4rpx rgba(255, 149, 0, 0.15);
}

.verify-btn:active {
    background-color: #ff7d00;
}

/* 小尺寸按钮 */
.action-btn.small {
    padding: 4rpx 12rpx;
    font-size: 18rpx;
    min-width: 80rpx;
    border-radius: 12rpx;
}

/* 删除按钮 */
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

/* 日期选择器样式 */
.date-input {
    position: relative;
    overflow: hidden;
}

.date-text {
    color: #333;
    font-size: 28rpx;
}

.date-placeholder {
    color: #999;
    font-size: 28rpx;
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
    margin-top: 76px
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

.form-label::after {
    content: attr(data-required);
    color: #ff4d4f;
    margin-left: 6rpx;
}

.form-label[for]:hover {
    color: #ff7d00;
    cursor: pointer;
}

/* 必填项标记 */
.required-mark {
    color: #ff4d4f;
    margin-left: 6rpx;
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

/* 输入框错误状态 */
.form-input.error {
    border-color: #ff4d4f;
    background-color: #fff1f0;
}

.form-input.error:focus {
    box-shadow: 0 0 0 4rpx rgba(255, 77, 79, 0.1);
}

/* 日期选择器样式优化 */
.date-picker-wrap {
    width: 100%;
}

.date-input {
    position: relative;
    height: 80rpx;
    padding-right: 50rpx;
    background-color: #fafafa;
    border: 1rpx solid #ddd;
    border-radius: 6rpx;
    padding: 0 20rpx;
    font-size: 28rpx;
    color: #333;
    box-sizing: border-box;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.date-input:focus {
    border-color: #ff7d00;
    background-color: #fff;
    box-shadow: 0 0 0 2rpx rgba(255, 125, 0, 0.1);
}

.date-arrow {
    position: absolute;
    right: 20rpx;
    top: 50%;
    transform: translateY(-50%);
    color: #999;
    z-index: 1;
}

/* 日期选择器样式 */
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

/* 日期选择器弹窗样式 */
.popup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx 30rpx;
    background-color: #fff;
    border-bottom: 1rpx solid #eee;
    font-size: 28rpx;

    .popup-cancel,
    .popup-confirm {
        color: #666;
        font-size: 28rpx;
        padding: 10rpx 20rpx;
    }

    .popup-confirm {
        color: #ff7d00;
        font-weight: 500;
    }

    .popup-title {
        font-size: 32rpx;
        color: #333;
        font-weight: 500;
    }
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

/* 动画定义 */
// @keyframes cursor-blink {
//     0%, 100% {
//         opacity: 1;
//     }
//     50% {
//         opacity: 0;
//     }
// }

// @keyframes spin {
//     0% {
//         transform: rotate(0deg);
//     }
//     100% {
//         transform: rotate(360deg);
//     }
// }

// @keyframes check-fade {
//     0% {
//         opacity: 0;
//         transform: translateY(-50%) scale(0.8);
//     }
//     100% {
//         opacity: 1;
//         transform: translateY(-50%) scale(1);
//     }
// }

/* 响应式适配 */
@media (max-width: 750rpx) {
    .car-bind-page {
        padding: 0 20rpx;
    }

    .card-container {
        padding: 24rpx;
    }

    .keyboard-key {
        height: 88rpx;
        margin: 0 6rpx;
    }

    .use-item {
        padding: 24rpx 20rpx;
    }
}
</style>