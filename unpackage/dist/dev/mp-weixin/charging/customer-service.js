require('./common/vendor.js');(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["charging/customer-service"],{

/***/ 500:
/*!**********************************************************************!*\
  !*** D:/charine-pile/main.js?{"page":"charging%2Fcustomer-service"} ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 26);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _customerService = _interopRequireDefault(__webpack_require__(/*! ./charging/customer-service.vue */ 501));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_customerService.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 501:
/*!*****************************************************!*\
  !*** D:/charine-pile/charging/customer-service.vue ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _customer_service_vue_vue_type_template_id_790547f4_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./customer-service.vue?vue&type=template&id=790547f4&scoped=true& */ 502);
/* harmony import */ var _customer_service_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./customer-service.vue?vue&type=script&lang=js& */ 504);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _customer_service_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _customer_service_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _customer_service_vue_vue_type_style_index_0_id_790547f4_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./customer-service.vue?vue&type=style&index=0&id=790547f4&scoped=true&lang=css& */ 507);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 133);

var renderjs





/* normalize component */

var component = Object(_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _customer_service_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _customer_service_vue_vue_type_template_id_790547f4_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _customer_service_vue_vue_type_template_id_790547f4_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "790547f4",
  null,
  false,
  _customer_service_vue_vue_type_template_id_790547f4_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "charging/customer-service.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 502:
/*!************************************************************************************************!*\
  !*** D:/charine-pile/charging/customer-service.vue?vue&type=template&id=790547f4&scoped=true& ***!
  \************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_template_id_790547f4_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./customer-service.vue?vue&type=template&id=790547f4&scoped=true& */ 503);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_template_id_790547f4_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_template_id_790547f4_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_template_id_790547f4_scoped_true___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_template_id_790547f4_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 503:
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/charine-pile/charging/customer-service.vue?vue&type=template&id=790547f4&scoped=true& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  var g0 = _vm.chatHistory.length
  var l1 = _vm.__map(_vm.formattedChatHistory, function (group, groupIdx) {
    var $orig = _vm.__get_orig(group)
    var l0 = _vm.__map(group.messages, function (msg, msgIdx) {
      var $orig = _vm.__get_orig(msg)
      var m0 = msg.type === "kf" ? _vm.formatMsgContent(msg.content) : null
      var g1 =
        msg.type === "kf"
          ? msg.suggestedQuestions && msg.suggestedQuestions.length
          : null
      return {
        $orig: $orig,
        m0: m0,
        g1: g1,
      }
    })
    return {
      $orig: $orig,
      l0: l0,
    }
  })
  var g2 = _vm.chatHistory.length > 0 || _vm.isSending
  var g3 = !_vm.inputValue.trim() || _vm.isSending || !_vm.sessionId
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        g0: g0,
        l1: l1,
        g2: g2,
        g3: g3,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 504:
/*!******************************************************************************!*\
  !*** D:/charine-pile/charging/customer-service.vue?vue&type=script&lang=js& ***!
  \******************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./customer-service.vue?vue&type=script&lang=js& */ 505);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 505:
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/charine-pile/charging/customer-service.vue?vue&type=script&lang=js& ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 30));
var _typeof2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/typeof */ 13));
var _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ 32));
var _defineProperty2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/defineProperty */ 11));
var _common = __webpack_require__(/*! @/utils/common */ 506);
var _charging = __webpack_require__(/*! @/api/charging */ 465);
var _user = __webpack_require__(/*! @/api/user */ 87);
var _devices = __webpack_require__(/*! @/api/devices */ 71);
var _vuex = __webpack_require__(/*! vuex */ 74);
function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }
function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { (0, _defineProperty2.default)(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }
var customNavBar = function customNavBar() {
  __webpack_require__.e(/*! require.ensure | charging/components/custom-nav-bar */ "charging/components/custom-nav-bar").then((function () {
    return resolve(__webpack_require__(/*! @/charging/components/custom-nav-bar.vue */ 710));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
// 默认用户ID（实际项目从登录态获取）
var DEFAULT_USER_ID = '1';
var _default = {
  components: {
    customNavBar: customNavBar
  },
  data: function data() {
    return {
      // 接口相关
      sessionId: '',
      // 从欢迎接口获取
      apiError: false,
      apiErrorMsg: '',
      isInitializing: false,
      // 防止重复初始化

      // 聊天数据
      chatHistory: [],
      // 原始消息列表
      formattedChatHistory: [],
      // 按时间分组后的消息
      inputValue: '',
      isSending: false,
      // 布局相关
      inputHeight: 36,
      // 输入框默认高度（rpx）
      inputAreaHeight: 0,
      // 输入区域总高度
      showBackTop: false,
      scrollTop: 0,
      // 滚动位置
      scrollTopTimestamp: 0,
      // 用于确保每次滚动都触发

      // 快捷按钮
      quickBtns: ['充电枪拔不出来', '充电速度慢', '无法启动充电', '计费异常', '停车费减免规则', '充电异常订单申诉', '小程序扫不了码', '如何预约充电']
    };
  },
  onLoad: function onLoad() {
    // 初始化：获取输入区域高度+加载历史记录+调用欢迎接口
    this.calcInputAreaHeight = (0, _common.debounce)(this.calcInputAreaHeight, 100);
    this.calcInputAreaHeight();
    this.loadChatHistory(); // 加载历史对话记录
    this.initChatSession(); // 初始化对话会话
  },
  onShow: function onShow() {
    this.calcInputAreaHeight();
    // 会话过期重新初始化
    if (!this.sessionId && !this.apiError) {
      this.initChatSession();
    }
  },
  watch: {
    // 监听聊天记录变化，自动按时间分组并保存到本地
    chatHistory: function chatHistory(newVal) {
      this.formatChatByTime(newVal);
      this.saveChatHistory(newVal); // 保存聊天记录到本地
      // 滚动到底部
      this.scrollToBottom();
    }
  },
  // 生命周期钩子：组件挂载后执行
  mounted: function mounted() {
    console.log('组件挂载，userInfo:', this.userInfo);
    // 初始化会话
    this.initChatSession();
  },
  computed: _objectSpread({}, (0, _vuex.mapState)(['userInfo'])),
  methods: {
    /**
     * 加载本地存储的聊天历史记录
     */
    loadChatHistory: function loadChatHistory() {
      var _this = this;
      try {
        var savedHistory = uni.getStorageSync('customerServiceChatHistory');
        if (savedHistory && savedHistory.length > 0) {
          this.chatHistory = savedHistory;
          console.log('加载历史对话记录成功:', savedHistory.length, '条消息');
          // 延迟滚动到底部，确保 DOM 渲染完成
          setTimeout(function () {
            _this.scrollToBottom();
          }, 300);
        }
      } catch (error) {
        console.error('加载聊天历史记录失败:', error);
      }
    },
    /**
     * 保存聊天历史记录到本地存储
     */
    saveChatHistory: function saveChatHistory(history) {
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
    initChatSession: function initChatSession() {
      var _this2 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee() {
        var res, _error$response, _error$response$data;
        return _regenerator.default.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                if (!(_this2.isInitializing || _this2.sessionId)) {
                  _context.next = 2;
                  break;
                }
                return _context.abrupt("return");
              case 2:
                if (!(!_this2.userInfo || !_this2.userInfo.userId)) {
                  _context.next = 5;
                  break;
                }
                console.log('userInfo或userId为空，等待获取后再初始化会话');
                return _context.abrupt("return");
              case 5:
                _context.prev = 5;
                _this2.isInitializing = true;
                _this2.apiError = false;
                _context.next = 10;
                return (0, _charging.getChatbotWelcome)(_this2.userInfo.userId);
              case 10:
                res = _context.sent;
                console.log('欢迎接口返回:', res);
                if (!(res.answer && res.sessionId)) {
                  _context.next = 17;
                  break;
                }
                _this2.sessionId = res.sessionId;

                // 只有在没有历史记录的情况下才添加欢迎消息
                if (_this2.chatHistory.length === 0) {
                  _this2.chatHistory.push({
                    id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                    type: 'kf',
                    tag: '欢迎语',
                    content: res.answer,
                    suggestedQuestions: res.suggestedQuestions || [],
                    time: new Date().getTime()
                  });
                }
                _context.next = 18;
                break;
              case 17:
                throw new Error('获取会话失败，请重试');
              case 18:
                _context.next = 25;
                break;
              case 20:
                _context.prev = 20;
                _context.t0 = _context["catch"](5);
                _this2.apiError = true;
                _this2.apiErrorMsg = ((_error$response = _context.t0.response) === null || _error$response === void 0 ? void 0 : (_error$response$data = _error$response.data) === null || _error$response$data === void 0 ? void 0 : _error$response$data.message) || '网络异常，无法连接客服';
                console.error('欢迎接口调用失败：', _context.t0);
              case 25:
                _context.prev = 25;
                _this2.isInitializing = false;
                return _context.finish(25);
              case 28:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, null, [[5, 20, 25, 28]]);
      }))();
    },
    /**
     * 发送消息
     */
    sendMsg: function sendMsg() {
      var _this3 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee2() {
        var question, res, _error$response2, _error$response2$data;
        return _regenerator.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                question = (_this3.inputValue || '').trim();
                if (!(!question || _this3.isSending || !_this3.sessionId || !_this3.userInfo || !_this3.userInfo.userId)) {
                  _context2.next = 3;
                  break;
                }
                return _context2.abrupt("return");
              case 3:
                // 添加用户消息到本地
                _this3.chatHistory.push({
                  id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                  type: 'user',
                  content: question,
                  time: new Date().getTime()
                });
                _this3.inputValue = '';
                _this3.inputHeight = 36;
                _this3.isSending = true;
                _context2.prev = 7;
                _context2.next = 10;
                return (0, _charging.askChatbot)(_this3.sessionId, _this3.userInfo.userId, question);
              case 10:
                res = _context2.sent;
                _this3.isSending = false;

                // 添加客服回复到本地
                if (!res.answer) {
                  _context2.next = 16;
                  break;
                }
                _this3.chatHistory.push({
                  id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                  type: 'kf',
                  tag: _this3.getKfTag(res.questionType),
                  content: res.answer || '暂无相关解答，可尝试其他问题',
                  suggestedQuestions: res.suggestedQuestions || [],
                  time: new Date().getTime()
                });
                _context2.next = 17;
                break;
              case 16:
                throw new Error('客服回复失败，请稍后再试');
              case 17:
                _context2.next = 24;
                break;
              case 19:
                _context2.prev = 19;
                _context2.t0 = _context2["catch"](7);
                _this3.isSending = false;
                _this3.chatHistory.push({
                  id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                  type: 'kf',
                  tag: '错误提示',
                  content: "\u274C ".concat(((_error$response2 = _context2.t0.response) === null || _error$response2 === void 0 ? void 0 : (_error$response2$data = _error$response2.data) === null || _error$response2$data === void 0 ? void 0 : _error$response2$data.message) || '网络异常，请重试'),
                  time: new Date().getTime()
                });
                console.error('对话接口调用失败：', _context2.t0);
              case 24:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, null, [[7, 19]]);
      }))();
    },
    /**
     * 格式化消息内容
     */
    formatMsgContent: function formatMsgContent(content) {
      if (!content) return '';
      // 处理换行、表情符号和列表序号
      return content.replace(/\n/g, '<br/>').replace(/(\⚡|📱|🔋|💡)/g, '<span class="msg-emoji">$1</span>').replace(/(\d+\.)/g, '<span class="list-num">$1</span>');
    },
    /**
     * 按时间分组消息
     */
    formatChatByTime: function formatChatByTime(msgs) {
      if (!msgs.length) {
        this.formattedChatHistory = [];
        return;
      }
      var groups = {};
      var today = new Date();
      today.setHours(0, 0, 0, 0);
      msgs.forEach(function (msg) {
        var msgDate = new Date(msg.time);
        var msgDay = new Date(msgDate);
        msgDay.setHours(0, 0, 0, 0);

        // 判断是否是今天
        var isToday = msgDay.getTime() === today.getTime();

        // 格式化时间
        var timeKey;
        if (isToday) {
          // 今天只显示时间，按每10分钟分组
          var minuteGroup = Math.floor(msgDate.getMinutes() / 10) * 10;
          timeKey = "".concat(msgDate.getHours().toString().padStart(2, '0'), ":").concat(minuteGroup.toString().padStart(2, '0'));
        } else {
          // 非今天显示日期和时间
          var month = (msgDate.getMonth() + 1).toString().padStart(2, '0');
          var day = msgDate.getDate().toString().padStart(2, '0');
          var _minuteGroup = Math.floor(msgDate.getMinutes() / 10) * 10;
          timeKey = "".concat(month, "-").concat(day, " ").concat(msgDate.getHours().toString().padStart(2, '0'), ":").concat(_minuteGroup.toString().padStart(2, '0'));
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
      Object.keys(groups).forEach(function (key) {
        groups[key].messages.sort(function (a, b) {
          return a.time - b.time;
        });
      });

      // 转换为数组并按时间排序（旧消息在前，新消息在后）
      this.formattedChatHistory = Object.values(groups).sort(function (a, b) {
        // 使用iOS支持的日期格式：将-替换为/，或使用其他兼容格式
        var timeA = new Date('1970/01/01 ' + a.time);
        var timeB = new Date('1970/01/01 ' + b.time);
        return timeA - timeB;
      });
    },
    /**
     * 动态调整输入框高度
     */
    adjustInputHeight: function adjustInputHeight() {
      var _this4 = this;
      var query = uni.createSelectorQuery().in(this);
      query.select('.input-text').boundingClientRect(function (rect) {
        if (rect) {
          var minHeight = 36;
          var maxHeight = 120;
          _this4.inputHeight = Math.min(Math.max(rect.scrollHeight, minHeight), maxHeight);
        }
      }).exec();
    },
    /**
     * 计算输入区域高度
     */
    calcInputAreaHeight: function calcInputAreaHeight() {
      var _this5 = this;
      var query = uni.createSelectorQuery().in(this);
      query.select('.input-area').boundingClientRect(function (rect) {
        if (rect) {
          _this5.inputAreaHeight = rect.height;
        }
      }).exec();
    },
    /**
     * 快捷发送消息
     */
    sendQuickMsg: function sendQuickMsg(text) {
      this.inputValue = text || '';
      this.sendMsg();
    },
    /**
     * 根据问题类型获取客服消息标签
     */
    getKfTag: function getKfTag(questionType) {
      var tagMap = {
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
    scrollToBottom: function scrollToBottom() {
      var _this6 = this;
      this.$nextTick(function () {
        setTimeout(function () {
          _this6.scrollTopTimestamp = Date.now();
          _this6.scrollTop = 99999 + _this6.scrollTopTimestamp;
        }, 100);
      });
    },
    /**
     * 辅助方法
     */
    navBack: function navBack() {
      uni.navigateBack({
        delta: 1
      });
    },
    handleScroll: function handleScroll(e) {
      this.showBackTop = e.detail.scrollTop > 800;
    },
    onInputFocus: function onInputFocus() {
      var _this7 = this;
      setTimeout(function () {
        return _this7.scrollToBottom();
      }, 300);
    },
    onInputBlur: function onInputBlur() {
      if (!this.inputValue.trim()) this.inputHeight = 36;
    },
    retryInit: function retryInit() {
      this.initChatSession();
    },
    // 处理右侧按钮点击事件
    handleRightBtnClick: function handleRightBtnClick(index) {
      if (index === 0) {
        this.clearChat();
      }
    },
    clearChat: function clearChat() {
      var _this8 = this;
      uni.showModal({
        title: '提示',
        content: '确定清空所有对话记录吗？',
        confirmText: '清空',
        success: function success(res) {
          if (res.confirm) {
            _this8.chatHistory = [];
            _this8.sessionId = '';
            _this8.initChatSession();
          }
        }
      });
    },
    showPlusMenu: function showPlusMenu() {
      var _this9 = this;
      uni.showActionSheet({
        itemList: ['当前充电记录', '历史充电记录'],
        success: function () {
          var _success = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee3(res) {
            var chargeRes, actualRecord, recordText, askRes, _chargeRes, _actualRecord, _recordText, _askRes;
            return _regenerator.default.wrap(function _callee3$(_context3) {
              while (1) {
                switch (_context3.prev = _context3.next) {
                  case 0:
                    if (!(res.tapIndex === 0)) {
                      _context3.next = 43;
                      break;
                    }
                    _context3.prev = 1;
                    uni.showLoading({
                      title: '加载中...'
                    });
                    // 确保userInfo和userId存在
                    if (!(!_this9.userInfo || !_this9.userInfo.userId)) {
                      _context3.next = 6;
                      break;
                    }
                    console.log('userInfo或userId为空，无法获取充电记录');
                    return _context3.abrupt("return");
                  case 6:
                    _context3.next = 8;
                    return (0, _devices.getNowChargingRecordByUserId)(_this9.userInfo.userId);
                  case 8:
                    chargeRes = _context3.sent;
                    uni.hideLoading();
                    if (!(chargeRes && chargeRes.status === 200)) {
                      _context3.next = 33;
                      break;
                    }
                    console.log('完整API响应:', chargeRes);
                    console.log('chargeRes.data类型:', (0, _typeof2.default)(chargeRes.data));
                    console.log('chargeRes.data:', chargeRes.data);

                    // 直接使用chargeRes.data作为实际记录
                    actualRecord = chargeRes.data; // 检查actualRecord是否有效
                    if (!(!actualRecord || (0, _typeof2.default)(actualRecord) === 'object' && Object.keys(actualRecord).length === 0)) {
                      _context3.next = 19;
                      break;
                    }
                    console.log('实际记录为空或无效:', actualRecord);
                    uni.showToast({
                      title: '暂无充电记录',
                      icon: 'none'
                    });
                    return _context3.abrupt("return");
                  case 19:
                    recordText = "\u5F53\u524D\u5145\u7535\u8BB0\u5F55\uFF1A\n\u5145\u7535\u6869\uFF1A".concat(actualRecord.pileName || '未知', "\n\u5F00\u59CB\u65F6\u95F4\uFF1A").concat(actualRecord.startTime || '未知', "\n\u5145\u7535\u65F6\u957F\uFF1A").concat(actualRecord.durationMinute || 0, "\u5206").concat(actualRecord.durationSecond || 0, "\u79D2\n\u5145\u7535\u7535\u91CF\uFF1A").concat(actualRecord.chargedKwh || 0, "kWh\n\u6D88\u8D39\u91D1\u989D\uFF1A").concat(actualRecord.totalCost || 0, "\u5E01");
                    _this9.chatHistory.push({
                      id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                      type: 'user',
                      content: recordText,
                      time: new Date().getTime()
                    });
                    _this9.isSending = true;
                    _context3.next = 24;
                    return (0, _charging.askChatbot)(_this9.sessionId, _this9.userInfo.userId, recordText);
                  case 24:
                    askRes = _context3.sent;
                    _this9.isSending = false;
                    if (!askRes.answer) {
                      _context3.next = 30;
                      break;
                    }
                    _this9.chatHistory.push({
                      id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                      type: 'kf',
                      tag: _this9.getKfTag(askRes.questionType),
                      content: askRes.answer || '暂无相关解答，可尝试其他问题',
                      suggestedQuestions: askRes.suggestedQuestions || [],
                      time: new Date().getTime()
                    });
                    _context3.next = 31;
                    break;
                  case 30:
                    throw new Error('客服回复失败，请稍后再试');
                  case 31:
                    _context3.next = 34;
                    break;
                  case 33:
                    uni.showToast({
                      title: '暂无充电记录',
                      icon: 'none'
                    });
                  case 34:
                    _context3.next = 41;
                    break;
                  case 36:
                    _context3.prev = 36;
                    _context3.t0 = _context3["catch"](1);
                    uni.hideLoading();
                    uni.showToast({
                      title: _context3.t0.message || '加载失败',
                      icon: 'none'
                    });
                    console.error('获取当前充电记录失败：', _context3.t0);
                  case 41:
                    _context3.next = 84;
                    break;
                  case 43:
                    if (!(res.tapIndex === 1)) {
                      _context3.next = 84;
                      break;
                    }
                    _context3.prev = 44;
                    uni.showLoading({
                      title: '加载中...'
                    });
                    // 确保userInfo和userId存在
                    if (!(!_this9.userInfo || !_this9.userInfo.userId)) {
                      _context3.next = 49;
                      break;
                    }
                    console.log('userInfo或userId为空，无法获取充电记录');
                    return _context3.abrupt("return");
                  case 49:
                    _context3.next = 51;
                    return (0, _devices.getFirstChargingRecordByUserId)(_this9.userInfo.userId);
                  case 51:
                    _chargeRes = _context3.sent;
                    uni.hideLoading();
                    if (!(_chargeRes && _chargeRes.status === 200)) {
                      _context3.next = 76;
                      break;
                    }
                    console.log('完整API响应:', _chargeRes);
                    console.log('chargeRes.data类型:', (0, _typeof2.default)(_chargeRes.data));
                    console.log('chargeRes.data:', _chargeRes.data);

                    // 直接使用chargeRes.data作为实际记录
                    _actualRecord = _chargeRes.data; // 检查actualRecord是否有效
                    if (!(!_actualRecord || (0, _typeof2.default)(_actualRecord) === 'object' && Object.keys(_actualRecord).length === 0)) {
                      _context3.next = 62;
                      break;
                    }
                    console.log('实际记录为空或无效:', _actualRecord);
                    uni.showToast({
                      title: '暂无历史记录',
                      icon: 'none'
                    });
                    return _context3.abrupt("return");
                  case 62:
                    _recordText = "\u5386\u53F2\u5145\u7535\u8BB0\u5F55\uFF1A\n\u5145\u7535\u6869\uFF1A".concat(_actualRecord.pileName || '未知', "\n\u5F00\u59CB\u65F6\u95F4\uFF1A").concat(_actualRecord.startTime || '未知', "\n\u7ED3\u675F\u65F6\u95F4\uFF1A").concat(_actualRecord.endTime || '未知', "\n\u5145\u7535\u65F6\u957F\uFF1A").concat(_actualRecord.durationMinute || 0, "\u5206").concat(_actualRecord.durationSecond || 0, "\u79D2\n\u5145\u7535\u7535\u91CF\uFF1A").concat(_actualRecord.chargedKwh || 0, "kWh\n\u6D88\u8D39\u91D1\u989D\uFF1A").concat(_actualRecord.totalCost || 0, "\u5E01");
                    _this9.chatHistory.push({
                      id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                      type: 'user',
                      content: _recordText,
                      time: new Date().getTime()
                    });
                    _this9.isSending = true;
                    _context3.next = 67;
                    return (0, _charging.askChatbot)(_this9.sessionId, _this9.userInfo.userId, _recordText);
                  case 67:
                    _askRes = _context3.sent;
                    _this9.isSending = false;
                    if (!_askRes.answer) {
                      _context3.next = 73;
                      break;
                    }
                    _this9.chatHistory.push({
                      id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                      type: 'kf',
                      tag: _this9.getKfTag(_askRes.questionType),
                      content: _askRes.answer || '暂无相关解答，可尝试其他问题',
                      suggestedQuestions: _askRes.suggestedQuestions || [],
                      time: new Date().getTime()
                    });
                    _context3.next = 74;
                    break;
                  case 73:
                    throw new Error('客服回复失败，请稍后再试');
                  case 74:
                    _context3.next = 77;
                    break;
                  case 76:
                    uni.showToast({
                      title: '暂无历史记录',
                      icon: 'none'
                    });
                  case 77:
                    _context3.next = 84;
                    break;
                  case 79:
                    _context3.prev = 79;
                    _context3.t1 = _context3["catch"](44);
                    uni.hideLoading();
                    uni.showToast({
                      title: _context3.t1.message || '加载失败',
                      icon: 'none'
                    });
                    console.error('获取历史充电记录失败：', _context3.t1);
                  case 84:
                  case "end":
                    return _context3.stop();
                }
              }
            }, _callee3, null, [[1, 36], [44, 79]]);
          }));
          function success(_x) {
            return _success.apply(this, arguments);
          }
          return success;
        }()
      });
    },
    previewImage: function previewImage(url) {
      uni.previewImage({
        urls: [url],
        current: url
      });
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ }),

/***/ 507:
/*!**************************************************************************************************************!*\
  !*** D:/charine-pile/charging/customer-service.vue?vue&type=style&index=0&id=790547f4&scoped=true&lang=css& ***!
  \**************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_style_index_0_id_790547f4_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./customer-service.vue?vue&type=style&index=0&id=790547f4&scoped=true&lang=css& */ 508);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_style_index_0_id_790547f4_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_style_index_0_id_790547f4_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_style_index_0_id_790547f4_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_style_index_0_id_790547f4_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_customer_service_vue_vue_type_style_index_0_id_790547f4_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 508:
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/charine-pile/charging/customer-service.vue?vue&type=style&index=0&id=790547f4&scoped=true&lang=css& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[500,"common/runtime","common/vendor","charging/common/vendor"]]]);
//# sourceMappingURL=../../.sourcemap/mp-weixin/charging/customer-service.js.map