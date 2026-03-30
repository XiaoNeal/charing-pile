require('./common/vendor.js');(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["charging/charging-detail"],{

/***/ 459:
/*!*********************************************************************!*\
  !*** D:/charine-pile/main.js?{"page":"charging%2Fcharging-detail"} ***!
  \*********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 26);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _chargingDetail = _interopRequireDefault(__webpack_require__(/*! ./charging/charging-detail.vue */ 460));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_chargingDetail.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 460:
/*!****************************************************!*\
  !*** D:/charine-pile/charging/charging-detail.vue ***!
  \****************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _charging_detail_vue_vue_type_template_id_63a9bd9d_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./charging-detail.vue?vue&type=template&id=63a9bd9d&scoped=true& */ 461);
/* harmony import */ var _charging_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./charging-detail.vue?vue&type=script&lang=js& */ 463);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _charging_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _charging_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _charging_detail_vue_vue_type_style_index_0_id_63a9bd9d_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./charging-detail.vue?vue&type=style&index=0&id=63a9bd9d&lang=scss&scoped=true& */ 466);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 133);

var renderjs





/* normalize component */

var component = Object(_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _charging_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _charging_detail_vue_vue_type_template_id_63a9bd9d_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _charging_detail_vue_vue_type_template_id_63a9bd9d_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "63a9bd9d",
  null,
  false,
  _charging_detail_vue_vue_type_template_id_63a9bd9d_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "charging/charging-detail.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 461:
/*!***********************************************************************************************!*\
  !*** D:/charine-pile/charging/charging-detail.vue?vue&type=template&id=63a9bd9d&scoped=true& ***!
  \***********************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_template_id_63a9bd9d_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./charging-detail.vue?vue&type=template&id=63a9bd9d&scoped=true& */ 462);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_template_id_63a9bd9d_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_template_id_63a9bd9d_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_template_id_63a9bd9d_scoped_true___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_template_id_63a9bd9d_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 462:
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/charine-pile/charging/charging-detail.vue?vue&type=template&id=63a9bd9d&scoped=true& ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
try {
  components = {
    uniIcons: function () {
      return Promise.all(/*! import() | uni_modules/uni-icons/components/uni-icons/uni-icons */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uni-icons/components/uni-icons/uni-icons")]).then(__webpack_require__.bind(null, /*! @/uni_modules/uni-icons/components/uni-icons/uni-icons.vue */ 702))
    },
  }
} catch (e) {
  if (
    e.message.indexOf("Cannot find module") !== -1 &&
    e.message.indexOf(".vue") !== -1
  ) {
    console.error(e.message)
    console.error("1. 排查组件名称拼写是否正确")
    console.error(
      "2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"
    )
    console.error(
      "3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件"
    )
  } else {
    throw e
  }
}
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  var m0 = _vm.isLogin ? _vm.formatPhone(_vm.userInfo.mobile_phone) : null
  var m1 =
    _vm.currentStep === 2 && _vm.connectionStatus === "insert-gun"
      ? _vm.currentPrice && !isNaN(_vm.currentPrice)
      : null
  var g0 =
    _vm.currentStep === 2 && _vm.connectionStatus === "insert-gun" && m1
      ? Number(_vm.currentPrice).toFixed(2)
      : null
  var m2 =
    _vm.currentStep === 2 &&
    _vm.connectionStatus === "insert-gun" &&
    _vm.currentStep === 2 &&
    _vm.connectionStatus === "insert-gun"
      ? _vm.getConnectorStatusText()
      : null
  var m3 =
    _vm.currentStep === 2 &&
    !(_vm.connectionStatus === "insert-gun") &&
    _vm.connectionStatus === "connected" &&
    (_vm.workStatus === 0 || (_vm.workStatus >= 10 && _vm.workStatus <= 13)) &&
    !_vm.isCharging
      ? _vm.getConnectionStatusText()
      : null
  var m4 =
    _vm.currentStep === 2 &&
    !(_vm.connectionStatus === "insert-gun") &&
    _vm.connectionStatus === "connected" &&
    (_vm.workStatus === 0 || (_vm.workStatus >= 10 && _vm.workStatus <= 13)) &&
    !_vm.isCharging
      ? _vm.getBatteryLevel(true)
      : null
  var m5 =
    _vm.currentStep === 2 &&
    !(_vm.connectionStatus === "insert-gun") &&
    _vm.connectionStatus === "connected" &&
    (_vm.workStatus === 0 || (_vm.workStatus >= 10 && _vm.workStatus <= 13)) &&
    !_vm.isCharging
      ? _vm.currentPrice && !isNaN(_vm.currentPrice)
      : null
  var g1 =
    _vm.currentStep === 2 &&
    !(_vm.connectionStatus === "insert-gun") &&
    _vm.connectionStatus === "connected" &&
    (_vm.workStatus === 0 || (_vm.workStatus >= 10 && _vm.workStatus <= 13)) &&
    !_vm.isCharging &&
    m5
      ? Number(_vm.currentPrice).toFixed(2)
      : null
  var m6 =
    _vm.currentStep === 2 &&
    _vm.connectionStatus === "connected" &&
    _vm.isCharging
      ? _vm.getWorkStatusText()
      : null
  var m7 =
    _vm.currentStep === 2 &&
    _vm.connectionStatus === "connected" &&
    _vm.isCharging
      ? _vm.getBatteryLevel(true)
      : null
  var g2 =
    _vm.currentStep === 2 &&
    _vm.connectionStatus === "connected" &&
    _vm.isCharging &&
    ((_vm.workStatus >= 4 && _vm.workStatus <= 8) ||
      (_vm.workStatus >= 14 && _vm.workStatus <= 18))
      ? _vm.chargingData.powerValue.toFixed(2)
      : null
  var m8 =
    _vm.currentStep === 3
      ? _vm.formatDurationInMinutes(
          _vm.chargingData.durationMinute,
          _vm.chargingData.durationSecond
        )
      : null
  var g3 = new Date().getFullYear()
  if (!_vm._isMounted) {
    _vm.e0 = function ($event) {
      _vm.showCustomPopup = false
    }
    _vm.e1 = function ($event) {
      _vm.showCustomerServicePopup = false
    }
  }
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        m0: m0,
        m1: m1,
        g0: g0,
        m2: m2,
        m3: m3,
        m4: m4,
        m5: m5,
        g1: g1,
        m6: m6,
        m7: m7,
        g2: g2,
        m8: m8,
        g3: g3,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 463:
/*!*****************************************************************************!*\
  !*** D:/charine-pile/charging/charging-detail.vue?vue&type=script&lang=js& ***!
  \*****************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./charging-detail.vue?vue&type=script&lang=js& */ 464);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 464:
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/charine-pile/charging/charging-detail.vue?vue&type=script&lang=js& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni, wx) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
var _typeof = __webpack_require__(/*! @babel/runtime/helpers/typeof */ 13);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 30));
var _slicedToArray2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/slicedToArray */ 5));
var _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ 32));
var _defineProperty2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/defineProperty */ 11));
var _realtimeDataProvider = __webpack_require__(/*! @/service/socket/realtime-data-provider.js */ 93);
var _devices = __webpack_require__(/*! @/api/devices.js */ 71);
var _user = __webpack_require__(/*! @/api/user.js */ 87);
var _charging = __webpack_require__(/*! @/api/charging.js */ 465);
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }
function _getRequireWildcardCache(nodeInterop) { if (typeof WeakMap !== "function") return null; var cacheBabelInterop = new WeakMap(); var cacheNodeInterop = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(nodeInterop) { return nodeInterop ? cacheNodeInterop : cacheBabelInterop; })(nodeInterop); }
function _interopRequireWildcard(obj, nodeInterop) { if (!nodeInterop && obj && obj.__esModule) { return obj; } if (obj === null || _typeof(obj) !== "object" && typeof obj !== "function") { return { default: obj }; } var cache = _getRequireWildcardCache(nodeInterop); if (cache && cache.has(obj)) { return cache.get(obj); } var newObj = {}; var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var key in obj) { if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) { var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null; if (desc && (desc.get || desc.set)) { Object.defineProperty(newObj, key, desc); } else { newObj[key] = obj[key]; } } } newObj.default = obj; if (cache) { cache.set(obj, newObj); } return newObj; }
function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }
function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { (0, _defineProperty2.default)(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }
var CustomNavBar = function CustomNavBar() {
  __webpack_require__.e(/*! require.ensure | charging/components/custom-nav-bar */ "charging/components/custom-nav-bar").then((function () {
    return resolve(__webpack_require__(/*! ./components/custom-nav-bar.vue */ 710));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
// 页面配置常量
var PAGE_CONFIG = {
  navBarTitle: '直流柔性智能桩',
  navBarBgColor: '#fff',
  navBarTextColor: '#000',
  SCAN_PAGE_PATH: '/charging/scan',
  LOGIN_PAGE_PATH: '/pages/login/login'
};
var RISK_WARNING_CONTENT = [{
  title: "⚠️ 充电桩使用风险提示",
  items: ["1. 充电前确认车辆与充电桩连接稳固", "2. 充电过程中请勿拔插充电枪", "3. 雷雨天气请暂停充电操作", "4. 使用符合标准的充电设备", "5. 发现异常（冒烟、异味等）立即停止使用", "6. 禁止改装或拆卸充电设备", "7. 按实际用电量计费（含电费和服务费）", "8. 异常中断按实际充电量收费", "9. 最终费用以实际结算为准", "10. 操作不当造成损失由用户自行承担"]
}];
var _default = {
  components: {
    CustomNavBar: CustomNavBar
    // uniPopup
  },

  props: {
    selected: {
      type: Number,
      default: 0
    }
  },
  emits: ['update:selected'],
  data: function data() {
    return _objectSpread(_objectSpread({}, PAGE_CONFIG), {}, {
      // 自定义滑块相关
      sliderActiveWidth: 0,
      sliderThumbPosition: 0,
      isDragging: false,
      // 服务实例
      realTimeService: new _realtimeDataProvider.RealtimeDataProviderService(),
      // 步骤相关
      steps: [{
        step: 1,
        name: "扫码"
      }, {
        step: 2,
        name: "充电"
      }, {
        step: 3,
        name: "结算"
      }],
      currentStep: 1,
      isScanned: false,
      chargingqrId: '',
      statistics: _objectSpread({}, uni.getStorageSync('chargingStatistics') || {
        totalCharged: '--',
        chargeCount: '--',
        totalCost: '--'
      }),
      // 充电枪状态追踪
      connectorStatus: 0,
      // 0: 未连接, 2: 已连接,
      connectorStatusCheckTimer: null,
      // 充电枪状态检查定时器
      connectorStatusCheckTimerExpired: false,
      // 标记3秒检查期是否已过

      // 风险提示相关
      showRiskWarningPopup: false,
      riskWarningContent: RISK_WARNING_CONTENT,
      hasReadRiskWarning: false,
      // 充电连接状态
      connectionStatus: 'insert-gun',
      // insert-gun, connected
      selectedMode: 'full',
      // 默认选中"充满"模式

      // 充电相关
      isCharging: false,
      isDischargeMode: false,
      // 是否为放电模式
      chargingData: {
        power: 0,
        duration: "00:00:00",
        cost: 0,
        voltage: 0,
        current: 0,
        powerValue: 0,
        totalCost: 0,
        // 总费用（含服务费）
        chargedKwh: 0,
        // 已充电kwh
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
      batteryLevel: '--',
      // 车辆剩余电量

      // 弹窗相关
      showSuccessPopup: false,
      showCustomPopup: false,
      // 新增：控制自定义充电参数弹窗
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
      userControlSuggestionId: null,
      // 存储从WebSocket接收的用户控制建议ID
      isControl: 0,
      // 需求响应状态，1表示需求响应中
      demandResponseLevel: 0,
      // 需求响应程度，0%表示拒绝，其他表示接受并包含百分比

      // 充电枪连接状态超时检查定时器
      connectorStatusTimeoutTimer: null,
      lastUsedPower: 0,
      // 记录最近使用的功率值

      // 充电状态监测变量
      lastWorkStatus: null,
      // 上一次的工作状态
      workStatusStableCount: 0,
      // 相同状态持续的次数
      workStatusCheckTimer: null,
      // 状态检查定时器
      maxStableStatusTime: 60000,
      // 最大稳定状态时间（毫秒），设为1分钟
      // 上次显示充电订单通知的时间，用于防止重复提示
      lastChargingNotificationTime: null,
      // 开始指令下发标志位
      isStartCommandSent: false,
      workStatus: 0,
      // 客服弹窗相关
      showCustomerServicePopup: false,
      wechatQrCodeUrl: '',
      initConnectorStatus: false
    });
  },
  watch: {
    // 监听scannedPileInfo变化，更新当前电价
    'scannedPileInfo.consumptionElectricityPrices': {
      handler: function handler(newVal) {
        if (newVal && newVal.length > 0) {
          // console.log("scannedPileInfo.consumptionElectricityPrices", newVal)
          this.updateCurrentPriceByTime();
        }
      },
      deep: true
    },
    // 深度监听设备数据变化（核心：数据驱动UI）
    deviceLists: {
      handler: function handler(newDeviceLists) {
        var _this$scannedPileInfo;
        // 无论 connectorStatus 是什么，都尝试获取它的值
        var currentConnectorStatus = 0;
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
        if (!((_this$scannedPileInfo = this.scannedPileInfo) !== null && _this$scannedPileInfo !== void 0 && _this$scannedPileInfo.qrId)) {
          console.log(this.scannedPileInfo, newDeviceLists, '未获取到充电桩信息，只处理connectorStatus更新');
          return;
        }
        if (!newDeviceLists || newDeviceLists.length === 0) return;
        var energyData = newDeviceLists[0].energyData;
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
        var chargeAmount = energyData.dcChargeAmount !== '--' ? parseFloat(energyData.dcChargeAmount) : 0;
        // 处理充电功率
        var powerValue = energyData.dcPower !== '--' ? parseFloat(energyData.dcPower) : 0;
        this.workStatus = energyData.workStatus !== '--' ? energyData.workStatus : 0;
        // console.log("workStatus", this.workStatus)

        this.chargingData = _objectSpread(_objectSpread({}, this.chargingData), {}, {
          power: chargeAmount,
          voltage: energyData.dcVoltage !== '--' ? parseFloat(energyData.dcVoltage) : 0,
          current: energyData.dcCurrent !== '--' ? parseFloat(energyData.dcCurrent) : 0,
          powerValue: powerValue,
          // 充电时长由定时器自动更新，不再在这里计算
          cost: chargeAmount * this.currentPrice,
          totalCost: chargeAmount * this.currentPrice
        });
        // 基于设备上报数据同步页面状态
        this.syncPageStatusByEnergyData(energyData);
        this.loadingConnectorStatus(energyData.connectorStatus);
      },
      deep: true,
      immediate: true
    },
    // 监听充电时长变化，自动计算电量和费用
    'customMoney': {
      handler: function handler(newMoney) {
        var _this$scannedPileInfo2, _this$scannedPileInfo3, _this$chargingData;
        // 防止在输入过程中重复计算
        if (!newMoney || newMoney <= 0) {
          // 如果费用为0或负数，重置电量和时长
          this.customAmount = 0;
          this.customMinutes = 0;
          return;
        }

        // 获取当前电价
        var price = this.currentPrice && !isNaN(this.currentPrice) ? Number(this.currentPrice) : 0;

        // 确保价格有效，避免除零错误
        if (price <= 0) {
          console.log('电价无效，无法计算电量和时长');
          return;
        }

        // 获取充电功率 - 优先使用充电桩的额定功率，与系统中其他地方保持一致
        var chargingPower = ((_this$scannedPileInfo2 = this.scannedPileInfo) === null || _this$scannedPileInfo2 === void 0 ? void 0 : (_this$scannedPileInfo3 = _this$scannedPileInfo2.chargingPile) === null || _this$scannedPileInfo3 === void 0 ? void 0 : _this$scannedPileInfo3.ratedPower) || ((_this$chargingData = this.chargingData) === null || _this$chargingData === void 0 ? void 0 : _this$chargingData.powerValue) || 30; // 单位：kW

        // 考虑充电效率（实际充电可能有能量损耗）
        var chargingEfficiency = 0.95;

        // 根据费用计算充电电量（单位：kWh） = 费用 / 电价
        var calculatedAmount = (newMoney / price).toFixed(2);

        // 根据电量和功率计算时长（单位：分钟）
        var calculatedMinutes = Math.ceil(parseFloat(calculatedAmount) / chargingPower / chargingEfficiency * 60);

        // 更新电量和时长
        this.customAmount = parseFloat(calculatedAmount);
        this.customMinutes = calculatedMinutes;

        // 添加调试日志
        console.log('充电参数计算 - 功率:', newMoney, price, chargingPower, this.scannedPileInfo, this.chargingData, 'kW, 费用:', newMoney, '币, 电量:', calculatedAmount, 'kWh, 时长:', calculatedMinutes, '分钟');
      }
    },
    // 监听isCharging状态变化，控制充电桩控制WebSocket连接
    'isCharging': {
      handler: function handler(newStatus) {
        // console.log('充电状态已更新:', newStatus ? '正在充电' : '未充电', this.currentStep, this.isCharging);
        // 调用RealtimeDataProviderService的方法控制WebSocket连接
        this.realTimeService.checkAndCreateSocketConnection(newStatus);
      },
      immediate: true // 立即执行，确保初始状态正确
    }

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
    isLogin: function isLogin() {
      var _this$userInfo;
      return !!((_this$userInfo = this.userInfo) !== null && _this$userInfo !== void 0 && _this$userInfo.isLogin);
    },
    // 获取会员等级对应的图片路径
    memberLevelImage: function memberLevelImage() {
      var _this$statistics;
      var totalCharged = ((_this$statistics = this.statistics) === null || _this$statistics === void 0 ? void 0 : _this$statistics.totalCharged) || 0;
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
    displayCost: function displayCost() {
      if (this.workStatus == 4 || this.workStatus == 14) {
        var _this$selectedMode, _this$currentChargePa;
        var currentCost = parseFloat(this.chargingData.cost) || 0;
        if ((_this$selectedMode = this.selectedMode) !== null && _this$selectedMode !== void 0 && _this$selectedMode.includes('coins') || this.selectedMode === 'custom' && (_this$currentChargePa = this.currentChargeParams) !== null && _this$currentChargePa !== void 0 && _this$currentChargePa.chargeMoney) {
          var _this$selectedMode2, _this$currentChargePa2;
          var targetMoney = 0;
          if ((_this$selectedMode2 = this.selectedMode) !== null && _this$selectedMode2 !== void 0 && _this$selectedMode2.includes('coins')) {
            targetMoney = parseInt(this.selectedMode.replace('coins', ''));
          } else if ((_this$currentChargePa2 = this.currentChargeParams) !== null && _this$currentChargePa2 !== void 0 && _this$currentChargePa2.chargeMoney) {
            var _this$currentChargePa3;
            targetMoney = ((_this$currentChargePa3 = this.currentChargeParams) === null || _this$currentChargePa3 === void 0 ? void 0 : _this$currentChargePa3.chargeMoney) || this.customMoney;
          } else {
            // 如果currentChargeParams为null或没有chargeMoney，使用customMoney
            targetMoney = this.customMoney || 0;
          }
          // 如果当前费用达到或超过目标金额，显示目标金额
          if (currentCost >= targetMoney) {
            return targetMoney.toFixed(2);
          } else {
            // 否则显示实际费用，但不超过余额
            return Math.min(currentCost, this.userInfo.balance || 0).toFixed(2);
          }
        } else {
          return Math.min(this.chargingData.cost || 0, this.userInfo.balance || 0).toFixed(2);
        }
      } else {
        return '0';
      }
    },
    // 显示总费用（结算时）
    displayTotalCost: function displayTotalCost() {
      if (this.chargingData.totalCost <= 0) {
        return '0.00';
      } else {
        var _this$selectedMode3, _this$currentChargePa4;
        // 计算实际费用
        var actualCost = Math.min(this.chargingData.totalCost || 0, this.userInfo.balance || 0);

        // 检查是否为金额模式
        if ((_this$selectedMode3 = this.selectedMode) !== null && _this$selectedMode3 !== void 0 && _this$selectedMode3.includes('coins') || this.selectedMode === 'custom' && (_this$currentChargePa4 = this.currentChargeParams) !== null && _this$currentChargePa4 !== void 0 && _this$currentChargePa4.chargeMoney) {
          var _this$selectedMode4, _this$currentChargePa5;
          // 获取设定金额
          var targetMoney = 0;
          if ((_this$selectedMode4 = this.selectedMode) !== null && _this$selectedMode4 !== void 0 && _this$selectedMode4.includes('coins')) {
            targetMoney = parseInt(this.selectedMode.replace('coins', ''));
          } else if ((_this$currentChargePa5 = this.currentChargeParams) !== null && _this$currentChargePa5 !== void 0 && _this$currentChargePa5.chargeMoney) {
            var _this$currentChargePa6;
            targetMoney = ((_this$currentChargePa6 = this.currentChargeParams) === null || _this$currentChargePa6 === void 0 ? void 0 : _this$currentChargePa6.chargeMoney) || this.customMoney;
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
    }
  },
  mounted: function mounted() {
    // 预加载网络图片（本地静态资源无需预加载）
    var networkImages = ['https://iems.neiic.com/wechatImage/images/car-charing.gif'];

    // 在小程序环境中使用wx.getImageInfo预加载网络图片

    networkImages.forEach(function (src) {
      wx.getImageInfo({
        src: src,
        success: function success(res) {
          console.log('图片预加载成功:', src);
        },
        fail: function fail(err) {
          console.error('图片预加载失败:', src, err);
        }
      });
    });

    // 在Web环境中使用Image构造函数预加载图片
  },
  onLoad: function onLoad(options) {
    var _this = this;
    console.log('charging-detail onLoad options---------------:', options);

    // 登录状态检查
    if (!this.isLogin) {
      return;
    }
    // 加载用户信息和统计数据
    this.loadUserInfo();

    // 检查是否是放电模式
    var query = options.query || options;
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
      this.initchargingPileInfo(options);
    }

    // 添加应用显示事件监听
    this.addAppShowListener();

    // 监听来自socket的需求响应弹窗事件
    uni.$off('showDemandResponsePopup');
    uni.$on('showDemandResponsePopup', function (data) {
      // 检查充电桩编号是否匹配当前扫描的充电桩
      var isPileNoMatch = _this.scannedPileInfo && _this.scannedPileInfo.chargingPile && data.pileNo && _this.scannedPileInfo.chargingPile.pileNo === data.pileNo;
      console.log('接收到需求响应弹窗事件:', data, isPileNoMatch);

      // 保存从WebSocket接收的userControlSuggestionId
      if (data.userControlSuggestionId) {
        _this.userControlSuggestionId = data.userControlSuggestionId;
        console.log('保存用户控制建议ID:', _this.userControlSuggestionId);
      }
      // 更新需求响应状态
      _this.isControl = data.isControl;
      console.log(_this.isDemandResponseVisible, data.isControl == 1, !isPileNoMatch, _this.currentStep, !_this.isCharging);
      // 只有当弹窗未显示、有控制需求、充电桩编号匹配且在充电中页面时才显示弹窗
      if (_this.isDemandResponseVisible || data.isControl == 1 || !isPileNoMatch || _this.currentStep !== 2 || !_this.isCharging) return;
      // 显示需求响应弹窗
      _this.isDemandResponseVisible = true;
    });

    // 监听充电桩状态通知事件
    uni.$off('chargingStatusNotification');
    uni.$on('chargingStatusNotification', function (data) {
      var _this$scannedPileInfo4, _this$scannedPileInfo5, _this$userInfo2, _this$userInfo4, _this$userInfo5;
      // 验证充电桩编号是否匹配
      var isPileNoMatch = ((_this$scannedPileInfo4 = _this.scannedPileInfo) === null || _this$scannedPileInfo4 === void 0 ? void 0 : (_this$scannedPileInfo5 = _this$scannedPileInfo4.chargingPile) === null || _this$scannedPileInfo5 === void 0 ? void 0 : _this$scannedPileInfo5.pileNo) && data.pileNo && _this.scannedPileInfo.chargingPile.pileNo === data.pileNo;
      // 如果是充电中状态(isCharging=1)、充电桩编号匹配且用户ID不匹配，提示并退出
      if (_this.currentStep == 2 && isPileNoMatch && !_this.isCharging && data.isCharging == 1 && data.userId && data.userId != ((_this$userInfo2 = _this.userInfo) === null || _this$userInfo2 === void 0 ? void 0 : _this$userInfo2.userId)) {
        var _this$userInfo3;
        console.log('检测到其他用户使用当前充电桩', data.userId, (_this$userInfo3 = _this.userInfo) === null || _this$userInfo3 === void 0 ? void 0 : _this$userInfo3.userId);
        _this.resetPageState();
      }
      // 如果是停止充电状态(isCharging=0)、充电桩编号匹配且用户ID匹配，显示结算页面
      else if (_this.isCharging && isPileNoMatch && !_this.isStoppingCharging && data.isCharging == 0 && data.userId && data.userId == ((_this$userInfo4 = _this.userInfo) === null || _this$userInfo4 === void 0 ? void 0 : _this$userInfo4.userId)) {
        console.log('检测到当前用户充电停止', _this.isStoppingCharging);
        // this.handleChargeComplete();

        _this.handleSettlement();
      }
      // 当用户在步骤1、用户匹配、充电桩编号匹配且有充电中的订单时，提示并提供跳转
      else if ((_this.currentStep === 1 || _this.currentStep === 2 && _this.isCharging === false) && isPileNoMatch && data.isCharging == 1 && data.userId && data.userId == ((_this$userInfo5 = _this.userInfo) === null || _this$userInfo5 === void 0 ? void 0 : _this$userInfo5.userId)) {
        console.log('检测到当前用户充电中', _this.currentStep, _this.isCharging);
        // 检查是否在短时间内已经显示过提示，避免重复提示
        var now = Date.now();
        var lastNotificationTime = _this.lastChargingNotificationTime || 0;
        var notificationInterval = 5000; // 5秒内不重复显示

        if (now - lastNotificationTime > notificationInterval) {
          // 记录本次提示时间
          _this.lastChargingNotificationTime = now;
          _this.loadChargingData();
        }
      }
    });
  },
  onShow: function onShow() {
    // 应用显示时确保WebSocket连接
    if (this.realTimeService) {
      this.realTimeService.getConnectedSocket();
    }
  },
  onUnload: function onUnload() {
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
    this.$store.commit('$uStore', {
      name: 'scannedPileInfo',
      value: {}
    });
    this.$store.dispatch('device/setUnpaidChargingRecord', this.chargingData);
    if (this.deviceLists && this.deviceLists.length > 0 && this.deviceLists[0].barCode) {
      var barCode = this.deviceLists[0].barCode;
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
    loadChargingData: function loadChargingData() {
      var _this2 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee() {
        var chargeRes, _this2$scannedPileInf, _this2$scannedPileInf2, _chargeRes$data$charg, pileNo, startTimeStr, startTime;
        return _regenerator.default.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                _context.prev = 0;
                console.log('开始加载充电数据', _this2.isCharging, _this2.currentStep);
                // 获取当前充电记录
                _context.next = 4;
                return (0, _devices.getNowChargingRecordByUserId)(_this2.userInfo.userId);
              case 4:
                chargeRes = _context.sent;
                if (!(chargeRes && chargeRes.status === 200 && chargeRes.data && chargeRes.data.chargingRecord)) {
                  _context.next = 14;
                  break;
                }
                console.log('获取充电记录成功:---------', chargeRes.data, chargeRes.data.chargingRecord && chargeRes.data.chargingRecord.endTime === '');

                // 检查是否有充电记录且endTime为空字符串
                // 先调用fetch3003EnergyData获取最新状态，确保数据没过期
                pileNo = ((_this2$scannedPileInf = _this2.scannedPileInfo) === null || _this2$scannedPileInf === void 0 ? void 0 : (_this2$scannedPileInf2 = _this2$scannedPileInf.chargingPile) === null || _this2$scannedPileInf2 === void 0 ? void 0 : _this2$scannedPileInf2.pileNo) || ((_chargeRes$data$charg = chargeRes.data.chargingRecord) === null || _chargeRes$data$charg === void 0 ? void 0 : _chargeRes$data$charg.pileNo);
                if (!pileNo) {
                  _context.next = 11;
                  break;
                }
                _context.next = 11;
                return _this2.fetch3003EnergyData(pileNo);
              case 11:
                // 只有当workStatus为4（充电）或14（放电）时才判断endTime
                if (_this2.workStatus === 4 || _this2.workStatus === 14) {
                  if (chargeRes.data.chargingRecord && chargeRes.data.chargingRecord.endTime === '') {
                    // 如果有开始时间，使用接口返回的开始时间作为充电时间
                    if (chargeRes.data.chargingRecord.startTime && !_this2.startChargingTime) {
                      // 显示检测到订单的提示
                      // if (chargeRes.data.chargingRecord.startTime) {
                      startTimeStr = chargeRes.data.chargingRecord.startTime;
                      if (startTimeStr.includes('-')) {
                        startTimeStr = startTimeStr.replace(/-/g, '/');
                      }
                      startTime = new Date(startTimeStr).getTime(); // 无论当前是否有设置开始时间，都使用接口返回的真实开始时间来更新，确保刷新后充电时长计算正确
                      _this2.startChargingTime = startTime;
                      // 立即更新充电时长，避免刷新后显示0分钟
                      _this2.chargingData.duration = _this2.calculateChargingDuration();
                      // 启动充电时长更新定时器
                      _this2.startDurationUpdateTimer();
                      _this2.handleChargingRecordAndInitializeStation(chargeRes.data.chargingRecord, chargeRes.data.t3003Energy, chargeRes.data.consumptionElectricityPrices);
                    }
                  } else if (chargeRes.data.chargingRecord && chargeRes.data.chargingRecord.endTime !== '' && _this2.isCharging) {
                    // 如果有endTime且在充电中，跳转到结算页面
                    console.log('检测到已结束的充电订单，跳转到结算页面');
                    _this2.loadChargingRecord();
                  }
                } else {
                  _this2.scannedPileInfo && _this2.processScannedPileInfo(_this2.scannedPileInfo.qrId);
                  // 其他情况，正常处理
                }
                _context.next = 15;
                break;
              case 14:
                // if (
                //   this.scannedPileInfo && this.scannedPileInfo.qrId === qrId) {
                _this2.scannedPileInfo && _this2.processScannedPileInfo(_this2.scannedPileInfo.qrId);
              case 15:
                _context.next = 20;
                break;
              case 17:
                _context.prev = 17;
                _context.t0 = _context["catch"](0);
                console.error('加载充电数据失败:', _context.t0);
              case 20:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, null, [[0, 17]]);
      }))();
    },
    // 充电枪状态文本
    getConnectorStatusText: function getConnectorStatusText() {
      var gunType = this.isDischargeMode ? '放电枪' : '充电枪';
      if (this.connectorStatus === 2 && this.workStatus === 0) {
        return "\u5DF2\u63D2\u5165".concat(gunType);
      } else if (this.connectorStatus === 2 && this.workStatus !== 0) {
        return '充电桩数据异常,请稍后重试！';
      } else if (this.connectorStatus === 4) {
        return '请重新拔插枪';
      } else if (this.connectorStatus === 0) {
        return '按下插枪按钮';
      } else if (this.connectorStatusCheckTimerExpired) {
        return "".concat(gunType, "\u672A\u63D2\u5165\uFF0C\u8BF7\u68C0\u67E5").concat(gunType, "\u8FDE\u63A5");
      } else {
        return "".concat(gunType, "\u72B6\u6001\u6B63\u5728\u52A0\u8F7D");
      }
    },
    // 充电枪状态是否正在加载
    isConnectorStatusLoading: function isConnectorStatusLoading() {
      return !this.connectorStatusCheckTimerExpired && this.connectorStatus !== 2 && this.connectorStatus !== 0;
    },
    loadingConnectorStatus: function loadingConnectorStatus(newStatus) {
      var _this3 = this;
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
          this.connectorStatusCheckTimer = setTimeout(function () {
            // 再次检查状态，确保用户没有在3秒内插入充电枪
            if (newStatus !== 2 && !_this3.initConnectorStatus) {
              _this3.connectorStatusCheckTimerExpired = true;
              _this3.initConnectorStatus = true;
              console.log('3秒检查期已过，充电枪仍未连接');
            }
          }, 3000);
        }
      }
    },
    // 处理扫描到的充电桩信息
    processScannedPileInfo: function processScannedPileInfo(qrId) {
      var scannedPileInfo = this.scannedPileInfo;
      // 将信息合并并提交到Vuex store
      var updatedPileInfo = _objectSpread(_objectSpread({}, scannedPileInfo), {}, {
        type: 'DEFAULT',
        name: scannedPileInfo.chargingPile.pileName,
        timestamp: new Date().toISOString(),
        pileNumber: scannedPileInfo.chargingPile.pileNo || qrId,
        stationName: scannedPileInfo.chargingPile.pileName,
        location: scannedPileInfo.chargingPile.locationDesc
      });
      this.$store.commit('$uStore', {
        name: 'scannedPileInfo',
        value: updatedPileInfo
      });
      console.log('充电桩信息scannedPileInfo:', this.scannedPileInfo);
      this.isScanned = true;
      this.initSocketAfterGetStation();
      // 处理谷平峰电价数据
      if (this.scannedPileInfo.consumptionElectricityPrices && Array.isArray(this.scannedPileInfo.consumptionElectricityPrices)) {
        this.updateCurrentPriceByTime();
      }
      this.currentStep = 2;
    },
    fetch3003EnergyData: function fetch3003EnergyData(pileNo) {
      var _this4 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee2() {
        var res, _this4$scannedPileInf, _this4$scannedPileInf2, _this4$scannedPileInf3, _this4$scannedPileInf4, _this4$scannedPileInf5, _this4$scannedPileInf6, energyData, createTimeStr, createTime, now, timeDiff, barCode, address, typeCode, deviceKey, device, remainingTime, seconds, hours, minutes, secs;
        return _regenerator.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                _context2.prev = 0;
                _context2.next = 3;
                return (0, _charging.get3003EnergyDataByPileNo)(pileNo);
              case 3:
                res = _context2.sent;
                if (!(res && res.status === 200 && res.data && res.data.length > 0)) {
                  _context2.next = 23;
                  break;
                }
                energyData = res.data[0];
                console.log('获取3003数据成功:', energyData);
                createTimeStr = energyData.createTime;
                if (createTimeStr.includes('-')) {
                  createTimeStr = createTimeStr.replace(/-/g, '/');
                }
                createTime = new Date(createTimeStr).getTime();
                now = Date.now();
                timeDiff = (now - createTime) / 1000;
                if (!(timeDiff > 60)) {
                  _context2.next = 15;
                  break;
                }
                console.log('3003数据已过期，不更新:', timeDiff, '秒');
                return _context2.abrupt("return");
              case 15:
                _this4.connectorStatus = energyData.connectorStatusGunHeadStatus;
                _this4.workStatus = energyData.workingStatus;
                barCode = ((_this4$scannedPileInf = _this4.scannedPileInfo) === null || _this4$scannedPileInf === void 0 ? void 0 : (_this4$scannedPileInf2 = _this4$scannedPileInf.chargingPile) === null || _this4$scannedPileInf2 === void 0 ? void 0 : _this4$scannedPileInf2.barCode) || pileNo;
                address = ((_this4$scannedPileInf3 = _this4.scannedPileInfo) === null || _this4$scannedPileInf3 === void 0 ? void 0 : (_this4$scannedPileInf4 = _this4$scannedPileInf3.chargingPile) === null || _this4$scannedPileInf4 === void 0 ? void 0 : _this4$scannedPileInf4.address) || '';
                typeCode = ((_this4$scannedPileInf5 = _this4.scannedPileInfo) === null || _this4$scannedPileInf5 === void 0 ? void 0 : (_this4$scannedPileInf6 = _this4$scannedPileInf5.chargingPile) === null || _this4$scannedPileInf6 === void 0 ? void 0 : _this4$scannedPileInf6.typeCode) || '';
                deviceKey = "".concat(barCode, "_").concat(address, "_").concat(typeCode);
                device = _this4.$store.state.deviceMap.get(deviceKey);
                if (device && device.energyData) {
                  remainingTime = '--';
                  if (energyData.chargingRemainingTime !== undefined && energyData.chargingRemainingTime !== '--') {
                    seconds = parseInt(energyData.chargingRemainingTime);
                    if (!isNaN(seconds)) {
                      hours = Math.floor(seconds / 3600);
                      minutes = Math.floor(seconds % 3600 / 60);
                      secs = seconds % 60;
                      remainingTime = "".concat(hours.toString().padStart(2, '0'), ":").concat(minutes.toString().padStart(2, '0'), ":").concat(secs.toString().padStart(2, '0'));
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
              case 23:
                _context2.next = 28;
                break;
              case 25:
                _context2.prev = 25;
                _context2.t0 = _context2["catch"](0);
                console.error('获取3003数据异常:', _context2.t0);
              case 28:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, null, [[0, 25]]);
      }))();
    },
    // 添加应用显示事件监听
    addAppShowListener: function addAppShowListener() {
      var _this5 = this;
      // 保存监听函数引用，以便在onUnload中移除
      this.appShowHandler = /*#__PURE__*/(0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee3() {
        var _this5$userInfo;
        var _this5$scannedPileInf, _this5$scannedPileInf2, pileNo;
        return _regenerator.default.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                console.log('应用显示事件触发，检查充电状态', _this5.userInfo, _this5.scannedPileInfo);

                // 检查充电状态并刷新实时数据
                if (!((_this5$userInfo = _this5.userInfo) !== null && _this5$userInfo !== void 0 && _this5$userInfo.userId)) {
                  _context3.next = 15;
                  break;
                }
                _context3.prev = 2;
                // 获取最新的3003数据
                pileNo = (_this5$scannedPileInf = _this5.scannedPileInfo) === null || _this5$scannedPileInf === void 0 ? void 0 : (_this5$scannedPileInf2 = _this5$scannedPileInf.chargingPile) === null || _this5$scannedPileInf2 === void 0 ? void 0 : _this5$scannedPileInf2.pileNo;
                if (!pileNo) {
                  _context3.next = 7;
                  break;
                }
                _context3.next = 7;
                return _this5.fetch3003EnergyData(pileNo);
              case 7:
                _context3.next = 9;
                return _this5.loadChargingData();
              case 9:
                // 刷新充电实时数据
                if (_this5.isCharging) {
                  _this5.updateChargingDataFromRealDevice();
                  console.log('刷新充电实时数据');
                }
                _context3.next = 15;
                break;
              case 12:
                _context3.prev = 12;
                _context3.t0 = _context3["catch"](2);
                console.error('检查充电状态失败:', _context3.t0);
              case 15:
              case "end":
                return _context3.stop();
            }
          }
        }, _callee3, null, [[2, 12]]);
      }));

      // 注册应用显示事件
      uni.onAppShow(this.appShowHandler);
    },
    // 显示需求响应弹窗
    showDemandResponsePopup: function showDemandResponsePopup() {
      this.isDemandResponseVisible = true;
    },
    // 处理需求响应选择
    handleDemandResponseChoice: function handleDemandResponseChoice(isAgree) {
      var _this6 = this;
      var level = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      // 显示加载动画
      uni.showLoading({
        title: '处理中...'
      });
      // 确定操作类型
      var isAccept = isAgree === 1;

      // 准备接口参数
      var params = {
        isAgree: isAgree,
        userControlSuggestionId: this.userControlSuggestionId || 1,
        // 使用从WebSocket接收的ID，默认1
        flexibilityRatio: level / 100 // 响应程度参数，将百分比转换为0-1范围
      };

      var logPrefix = isAccept ? '同意' : '拒绝';
      console.log("\u8C03\u7528".concat(logPrefix, "\u63A5\u53E3\u53C2\u6570:"), params);

      // 导入并使用api/devices.js中的agreeChargingPileControl函数
      Promise.resolve().then(function () {
        return _interopRequireWildcard(__webpack_require__(/*! @/api/devices */ 71));
      }).then(function (_ref2) {
        var agreeChargingPileControl = _ref2.agreeChargingPileControl;
        agreeChargingPileControl(params).then(function (res) {
          console.log("".concat(logPrefix, "\u63A5\u53E3\u8C03\u7528\u6210\u529F:"), res);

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
            console.log("".concat(logPrefix, "\u4E0D\u5B58\u5728\u5F53\u524D\u8C03\u63A7\u8BF7\u6C42"));
            if (isAccept) {
              uni.showToast({
                title: '该调控请求已不存在',
                icon: 'none'
              });
            }
          } else {
            // 其他失败情况
            console.log("".concat(logPrefix, "\u5904\u7406\u5931\u8D25\uFF0C\u72B6\u6001\u7801: ").concat(res.status, ", \u6D88\u606F: ").concat(res.msg));
            if (isAccept) {
              uni.showToast({
                title: '处理失败，请稍后重试',
                icon: 'none'
              });
            }
          }
        }).catch(function (error) {
          // 隐藏加载动画
          uni.hideLoading();
          console.error("".concat(logPrefix, "\u63A5\u53E3\u8C03\u7528\u5931\u8D25:"), error);

          // 根据不同操作类型显示相应失败提示
          if (isAccept) {
            uni.showToast({
              title: '参与失败，请稍后重试',
              icon: 'none'
            });
          }
        }).finally(function () {
          // 关闭弹窗
          _this6.isDemandResponseVisible = false;
        });
      });
    },
    // 滑块变化处理
    onSliderChange: function onSliderChange(e) {
      var value = typeof e === 'number' ? e : e.detail.value;
      // 确保值在0-100之间
      this.demandResponseLevel = value; //  Math.max(0, Math.min(100, Math.round(value)));
    },
    // 处理确认响应
    handleConfirmResponse: function handleConfirmResponse() {
      var isAgree = this.demandResponseLevel === 0 ? -1 : 1;
      // 确保滑块位置正确
      this.handleDemandResponseChoice(isAgree, this.demandResponseLevel);
    },
    // 处理弹窗关闭
    handlePopupClose: function handlePopupClose() {
      // 调用接口，isAgree=2表示"暂不处理"
      this.handleDemandResponseChoice(2);
    },
    initchargingPileInfo: function initchargingPileInfo(options) {
      console.log('---------', options);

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
      if (!options || !options.pileId && !options.qrId && !options.step) {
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
    handleScanQrCode: function handleScanQrCode(qrId) {
      var _this7 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee4() {
        var _this7$userInfo;
        var _this7$userInfo2, res, _pileInfo$chargingPil, _pileInfo$chargingPil2, _pileInfo$chargingPil3, _pileInfo$chargingPil4, pileInfo, updatedPileInfo;
        return _regenerator.default.wrap(function _callee4$(_context4) {
          while (1) {
            switch (_context4.prev = _context4.next) {
              case 0:
                if (!(!qrId || !((_this7$userInfo = _this7.userInfo) !== null && _this7$userInfo !== void 0 && _this7$userInfo.userId))) {
                  _context4.next = 3;
                  break;
                }
                console.log('缺少必要参数:', {
                  qrId: qrId,
                  userId: (_this7$userInfo2 = _this7.userInfo) === null || _this7$userInfo2 === void 0 ? void 0 : _this7$userInfo2.userId
                });
                return _context4.abrupt("return");
              case 3:
                _context4.prev = 3;
                _context4.next = 6;
                return (0, _devices.getPileInfoByQrId)(qrId, _this7.userInfo.userId);
              case 6:
                res = _context4.sent;
                console.log('res1111:', res);
                if (res.status === 200 && res.data) {
                  _this7.currentStep = 2;
                  // 适配新的API响应格式
                  pileInfo = res.data;
                  updatedPileInfo = _objectSpread(_objectSpread({}, pileInfo), {}, {
                    type: pileInfo.type || 'DEFAULT',
                    name: ((_pileInfo$chargingPil = pileInfo.chargingPile) === null || _pileInfo$chargingPil === void 0 ? void 0 : _pileInfo$chargingPil.pileName) || pileInfo.pileName || '未知充电桩',
                    timestamp: pileInfo.timestamp || new Date().toISOString(),
                    pileNumber: ((_pileInfo$chargingPil2 = pileInfo.chargingPile) === null || _pileInfo$chargingPil2 === void 0 ? void 0 : _pileInfo$chargingPil2.pileNo) || pileInfo.pileNo || qrId,
                    stationName: ((_pileInfo$chargingPil3 = pileInfo.chargingPile) === null || _pileInfo$chargingPil3 === void 0 ? void 0 : _pileInfo$chargingPil3.pileName) || pileInfo.pileName || '未知充电桩',
                    location: pileInfo.location || ((_pileInfo$chargingPil4 = pileInfo.chargingPile) === null || _pileInfo$chargingPil4 === void 0 ? void 0 : _pileInfo$chargingPil4.locationDesc) || '当前位置',
                    consumptionElectricityPrices: pileInfo.consumptionElectricityPrices || [],
                    // 保持chargingPile对象
                    chargingPile: pileInfo.chargingPile || {}
                  }); // 提交到store
                  _this7.$store.commit('$uStore', {
                    name: 'scannedPileInfo',
                    value: updatedPileInfo
                  });
                  _this7.isScanned = true;
                  _this7.initSocketAfterGetStation();

                  // 处理谷平峰电价数据
                  if (_this7.scannedPileInfo.consumptionElectricityPrices && Array.isArray(_this7.scannedPileInfo.consumptionElectricityPrices)) {
                    _this7.updateCurrentPriceByTime();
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
                _context4.next = 17;
                break;
              case 11:
                _context4.prev = 11;
                _context4.t0 = _context4["catch"](3);
                uni.hideLoading();
                console.error('处理扫码进入失败:', _context4.t0);
                uni.showToast({
                  title: '网络异常，请重试',
                  icon: 'none',
                  duration: 2000
                });

                // 清除扫码状态
                _this7.scanQrId = '';
              case 17:
              case "end":
                return _context4.stop();
            }
          }
        }, _callee4, null, [[3, 11]]);
      }))();
    },
    // 添加手机号格式化方法
    formatPhone: function formatPhone(phone) {
      if (!phone) return '';

      // 移除非数字字符
      var cleanPhone = phone.replace(/\D/g, '');
      if (cleanPhone.length === 11) {
        // 标准11位手机号，显示前3位和后4位，中间4位用*代替
        return cleanPhone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
      } else if (cleanPhone.length > 7) {
        // 非标准手机号但长度足够，显示前3位和后4位
        var prefix = cleanPhone.substring(0, 3);
        var suffix = cleanPhone.substring(cleanPhone.length - 4);
        var masked = '*'.repeat(cleanPhone.length - 7);
        return "".concat(prefix).concat(masked).concat(suffix);
      } else {
        // 手机号太短，保持原样
        return phone;
      }
    },
    // 加载用户信息和统计数据
    loadUserInfo: function loadUserInfo() {
      var _this8 = this;
      // 从API获取用户信息
      try {
        // 从store获取用户信息
        var userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo') || {};
        if (userInfo && userInfo.userId) {
          // 调用getUserBalance接口获取余额和统计数据
          var _getUserBalance = __webpack_require__(/*! @/api/devices.js */ 71).getUserBalance;
          _getUserBalance(userInfo.userId).then(function (response) {
            if (response && response.status === 200 && response.data) {
              console.log('获取用户余额和统计数据成功:', response.data);

              // 更新用户余额
              if (response.data.accountBalance !== undefined) {
                _this8.userInfo.balance = response.data.accountBalance;
                // 同时更新到store中
                // this.$store.commit('SET_BALANCE', response.data.accountBalance);
              }

              // 更新统计数据
              if (response.data.totalChargingCapacity !== undefined) {
                _this8.statistics.totalCharged = response.data.totalChargingCapacity;
              }
              if (response.data.totalChargingCount !== undefined) {
                _this8.statistics.chargeCount = response.data.totalChargingCount;
              }
              if (response.data.totalConsumption !== undefined) {
                _this8.statistics.totalCost = response.data.totalConsumption;
              }

              // 将更新后的统计数据保存到缓存
              uni.setStorageSync('chargingStatistics', _this8.statistics);
            }
          }).catch(function (error) {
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
    handleAutomaticGunConnection: function handleAutomaticGunConnection() {
      this.connectionStatus = 'connected';
      this.selectMode('full');
      uni.showToast({
        title: '充电枪已连接',
        icon: 'success'
      });
    },
    /**
     * 首次进入系统页面，检查是否有未完成的充电记录
     */
    checkInitialChargingRecord: function checkInitialChargingRecord() {
      var _this9 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee6() {
        return _regenerator.default.wrap(function _callee6$(_context6) {
          while (1) {
            switch (_context6.prev = _context6.next) {
              case 0:
                _context6.prev = 0;
                if (_this9.isLogin) {
                  _context6.next = 3;
                  break;
                }
                return _context6.abrupt("return");
              case 3:
                // 使用微信登录API获取用户信息
                wx.login({
                  success: function () {
                    var _success = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee5(wxRes) {
                      var loginRes;
                      return _regenerator.default.wrap(function _callee5$(_context5) {
                        while (1) {
                          switch (_context5.prev = _context5.next) {
                            case 0:
                              if (!wxRes.code) {
                                _context5.next = 11;
                                break;
                              }
                              _context5.prev = 1;
                              _context5.next = 4;
                              return (0, _user.wxLoginApi)(wxRes.code);
                            case 4:
                              loginRes = _context5.sent;
                              if (loginRes && loginRes.code === 200 && loginRes.data) {
                                console.log(loginRes, "------------------------", _this9.userInfo);
                                // 更新store中的用户信息和余额
                                _this9.$store.commit('SET_LOGIN', {
                                  isLogin: true,
                                  userId: loginRes.data.id || _this9.userInfo.userId,
                                  userName: loginRes.data.wxNickName || _this9.userInfo.userName,
                                  mobile_phone: loginRes.data.mobile_phone || _this9.userInfo.mobile_phone,
                                  balance: loginRes.data.accountBalance || _this9.userInfo.balance,
                                  avatarUrl: loginRes.data.wxAvaterUrl ? "https://iems.neiic.com".concat(loginRes.data.wxAvaterUrl) : _this9.userInfo.avatar
                                });
                                console.log('用户信息更新成功:', _this9.userInfo);
                              }
                              _context5.next = 11;
                              break;
                            case 8:
                              _context5.prev = 8;
                              _context5.t0 = _context5["catch"](1);
                              console.error('获取用户信息失败:', _context5.t0);
                              // 可以选择静默失败，不影响用户体验
                            case 11:
                            case "end":
                              return _context5.stop();
                          }
                        }
                      }, _callee5, null, [[1, 8]]);
                    }));
                    function success(_x) {
                      return _success.apply(this, arguments);
                    }
                    return success;
                  }(),
                  fail: function fail(err) {
                    console.error('获取微信登录码失败:', err);
                    // 静默失败，不影响用户体验
                  }
                });
                _context6.next = 9;
                break;
              case 6:
                _context6.prev = 6;
                _context6.t0 = _context6["catch"](0);
                console.error('获取首次充电记录失败:', _context6.t0);
                // 发生错误时，不影响用户体验，保持在扫码界面
              case 9:
              case "end":
                return _context6.stop();
            }
          }
        }, _callee6, null, [[0, 6]]);
      }))();
    },
    // 处理充电记录数据并初始化相关对象
    handleChargingRecordAndInitializeStation: function handleChargingRecordAndInitializeStation(chargingRecord, t3003Energy, consumptionElectricityPrices) {
      var _this10 = this;
      try {
        // 构造并初始化scannedPileInfo对象
        var updatedPileInfo = {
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
        this.$store.commit('$uStore', {
          name: 'scannedPileInfo',
          value: updatedPileInfo
        });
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
          var remainingTime = "--:--:--";
          if (t3003Energy.chargingRemainingTime) {
            var seconds = parseInt(t3003Energy.chargingRemainingTime);
            if (!isNaN(seconds)) {
              var hours = Math.floor(seconds / 3600);
              var minutes = Math.floor(seconds % 3600 / 60);
              var secs = seconds % 60;
              remainingTime = "".concat(hours.toString().padStart(2, '0'), ":").concat(minutes.toString().padStart(2, '0'), ":").concat(secs.toString().padStart(2, '0'));
            }
          }
          // 同时更新chargingData
          this.chargingData = _objectSpread(_objectSpread({}, this.chargingData), {}, {
            voltage: t3003Energy.dcVoltage || 0,
            current: t3003Energy.dcCurrent || 0,
            powerValue: t3003Energy.dcPower ? t3003Energy.dcPower / 1000 : 0,
            power: t3003Energy.dcChargingAmount || 0,
            remainingDuration: remainingTime,
            cost: chargingRecord.totalCost,
            totalCost: chargingRecord.totalCost
          });

          // this.chargingData.cost = (this.chargingData.powerValue * this.currentPrice),
          //   this.chargingData.totalCost = (this.chargingData.powerValue * this.currentPrice)

          // 更新连接状态和充电状态
          this.connectorStatus = t3003Energy.connectorStatusGunHeadStatus || 0;
          this.workStatus = t3003Energy.workingStatus;

          // 如果工作状态是4（充电中），更新充电状态
          if (this.workStatus === 4) {
            this.isCharging = true;
            this.connectionStatus = 'connected';
            this.currentStep = 2;
          }
          console.log('更新充电数据:', this.connectorStatus, this.currentPrice, this.workStatus, this.chargingData);
        }

        // 跳转到充电中页面

        var checkConnectorStatus = function checkConnectorStatus() {
          var _this10$chargingData;
          console.log(_this10.connectorStatus, _this10.deviceLists[0].energyData, "-----");
          _this10.currentStep = 2;
          _this10.connectionStatus = 'connected';
          _this10.isCharging = true;

          // 尝试恢复倒计时状态，不依赖初始isCharging值
          _this10.restoreCountdownFromSession();

          // 如果正在充电且已成功恢复剩余秒数，则启动定时器
          if ((_this10.isCharging || ((_this10$chargingData = _this10.chargingData) === null || _this10$chargingData === void 0 ? void 0 : _this10$chargingData.status) === 'charging') && _this10.remainingSeconds > 0 && _this10.chargingData.powerValue > 0 && _this10.chargingData.voltage > 0) {
            _this10.startCountdownTimer();
            console.log('页面刷新后启动倒计时定时器，剩余秒数:', _this10.remainingSeconds);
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
    initSocketAfterGetStation: function initSocketAfterGetStation() {
      console.log(this.scannedPileInfo, this.currentPrice, this.currentStep, this.isCharging, "--------------");
      // 仅当有充电桩信息时，才传入设备ID初始化Socket
      var deviceConfig = this.scannedPileInfo.chargingPile ? [{
        id: this.scannedPileInfo.chargingPile.qrId,
        name: this.scannedPileInfo.chargingPile.pileName,
        barCode: this.scannedPileInfo.chargingPile.barCode,
        typeCode: this.scannedPileInfo.chargingPile.typeCode,
        address: this.scannedPileInfo.chargingPile.address,
        deviceId: this.scannedPileInfo.chargingPile.deviceId
      }] : [];

      // 初始化Socket服务并获取设备列表

      // 检查deviceLists中是否已包含相同barCode、deviceType和address的设备
      var deviceToAdd = deviceConfig[0];
      var deviceExists = false;

      // 使用参数获取指定设备
      if (deviceToAdd) {
        var existingDevice = this.realTimeService.getDeviceList(deviceToAdd.barCode, deviceToAdd.address, deviceToAdd.typeCode);
        deviceExists = !!existingDevice;
        console.log(deviceExists, 'deviceExists', existingDevice);

        // 只有当设备不存在时才初始化
        if (!deviceExists) {
          this.realTimeService.initDeviceList(deviceConfig);
          // 初始化后使用参数获取指定设备
          var initializedDevice = this.realTimeService.getDeviceList(deviceToAdd.barCode, deviceToAdd.address, deviceToAdd.typeCode);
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
      console.log(this.deviceLists, 'this.deviceLists');
      // 若已处于充电中，启动数据更新定时器
      if (this.isCharging) {
        this.updateChargingDataFromRealDevice();
      }
    },
    /**
     * 核心函数：基于设备上报的energyData同步页面所有状态
     * @param {Object} energyData - 设备实时上报的energyData
     */
    syncPageStatusByEnergyData: function syncPageStatusByEnergyData(energyData) {
      var _this$scannedPileInfo6,
        _this11 = this;
      // 新增：无充电桩信息时，直接返回
      if (!((_this$scannedPileInfo6 = this.scannedPileInfo) !== null && _this$scannedPileInfo6 !== void 0 && _this$scannedPileInfo6.qrId)) {
        console.warn('无充电桩信息，无法同步充电状态');
        return;
      }
      var hasValidData = this.deviceLists && this.deviceLists.length > 0 && this.deviceLists[0].energyData;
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
      var workStatus = parseInt(energyData.workStatus);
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
          var connectorStatus = this.connectorStatus;

          // 当处于等待插枪状态且connectorStatus变为2且workStatus为0时，自动处理连接
          if (this.currentStep === 2 && this.connectionStatus === 'insert-gun' && connectorStatus === 2 && this.workStatus === 0) {
            this.handleAutomaticGunConnection();
          }

          // 充电中且充电枪断开（connectorStatus≠2），触发中断弹窗
          if (this.isCharging && connectorStatus !== 2) {
            console.log(this.isCharging, connectorStatus, this.deviceLists[0].energyData);
            this.showChargingErrorPopupFn("charge_interrupt", "充电枪已断开，已暂停充电，请重新插枪");
          }
        }

        // 同步基础充电数据
        this.syncChargingData(energyData);

        // 根据workStatus同步步骤和核心UI状态
        var startChargeCmd = energyData.startChargeCmd;
        switch (workStatus) {
          // 状态4：充电中→步骤2+充电UI+实时更新数据
          case 4:
            if (this.currentStep == 3) break;
            if (!this.startChargingTime) {
              (0, _devices.getNowChargingRecordByUserId)(this.userInfo.userId).then(function (chargeRes) {
                console.log('获取当前充电记录', chargeRes);
                if (chargeRes && chargeRes.status === 200 && chargeRes.data && chargeRes.data.chargingRecord && chargeRes.data.chargingRecord.endTime === '') {
                  console.log('获取当前充电记录成功:', chargeRes.data);
                  // 根据orderType设置放电模式
                  _this11.isDischargeMode = chargeRes.data.chargingRecord.orderType === 1;
                  _this11.chargingData = _objectSpread(_objectSpread({}, _this11.chargingData), {}, {
                    chargedKwh: chargeRes.data.chargedKwh || _this11.chargingData.power,
                    duration: _this11.formatDurationInMinutes(chargeRes.data.durationMinute || 0, chargeRes.data.durationSecond || 0) || _this11.chargingData.duration,
                    durationMinute: chargeRes.data.durationMinute || 0,
                    durationSecond: chargeRes.data.durationSecond || 0,
                    totalCost: chargeRes.data.totalCost || _this11.chargingData.totalCost,
                    recordId: chargeRes.data.id
                  });
                  _this11.currentStep = 2;
                  _this11.connectionStatus = 'connected';
                  _this11.isCharging = true;
                  _this11.startChargingTime = chargeRes.data.startTime ? new Date(chargeRes.data.startTime).getTime() : Date.now();
                  // 启动充电时长更新定时器
                  _this11.startDurationUpdateTimer();
                  _this11.$store.dispatch('device/setUnpaidChargingRecord', _this11.chargingData);
                }
              }).catch(function (error) {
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
              (0, _devices.getNowChargingRecordByUserId)(this.userInfo.userId).then(function (chargeRes) {
                console.log('获取当前放电记录', chargeRes);
                if (chargeRes && chargeRes.status === 200 && chargeRes.data && chargeRes.data.chargingRecord && chargeRes.data.chargingRecord.endTime === '') {
                  console.log('获取当前放电记录成功:', chargeRes.data);
                  // 根据orderType设置放电模式
                  _this11.isDischargeMode = chargeRes.data.chargingRecord.orderType === 1;
                  _this11.chargingData = _objectSpread(_objectSpread({}, _this11.chargingData), {}, {
                    chargedKwh: chargeRes.data.chargedKwh || _this11.chargingData.power,
                    duration: _this11.formatDurationInMinutes(chargeRes.data.durationMinute || 0, chargeRes.data.durationSecond || 0) || _this11.chargingData.duration,
                    durationMinute: chargeRes.data.durationMinute || 0,
                    durationSecond: chargeRes.data.durationSecond || 0,
                    totalCost: chargeRes.data.totalCost || _this11.chargingData.totalCost,
                    recordId: chargeRes.data.id
                  });
                  _this11.currentStep = 2;
                  _this11.connectionStatus = 'connected';
                  _this11.isCharging = true;
                  _this11.startChargingTime = chargeRes.data.startTime ? new Date(chargeRes.data.startTime).getTime() : Date.now();
                  // 启动放电时长更新定时器
                  _this11.startDurationUpdateTimer();
                  _this11.$store.dispatch('device/setUnpaidChargingRecord', _this11.chargingData);
                }
              }).catch(function (error) {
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
            console.log("状态5", energyData);
            // return
            if (this.isCharging && this.currentStep === 2) {
              this.stopCharging();
            }
            break;

          // 状态15：正常结束放电→步骤3+结算UI
          case 15:
            console.log("状态15", energyData);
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
                console.log("\u72B6\u6001".concat(workStatus, "\u5DF2\u6301\u7EED").concat(this.workStatusStableCount, "\u6B21\u68C0\u6D4B"));

                // 如果状态稳定时间超过阈值，认为异常
                if (this.workStatusStableCount * 1000 > this.maxStableStatusTime) {
                  // 假设每10秒检测一次
                  console.error("\u72B6\u6001".concat(workStatus, "\u957F\u65F6\u95F4\u672A\u53D8\u5316\uFF0C\u8BA4\u4E3A\u5F02\u5E38"));
                  this.showChargingErrorPopupFn("device_error", "\u5145\u7535\u6869\u72B6\u6001\u957F\u65F6\u95F4\u672A\u53D8\u5316\uFF08\u72B6\u6001".concat(workStatus, "\uFF09\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u72B6\u51B5\uFF0C\u5DF2\u6682\u505C\u5145\u7535"));
                  // 清除定时器
                  if (this.workStatusCheckTimer) {
                    clearTimeout(this.workStatusCheckTimer);
                    this.workStatusCheckTimer = null;
                  }
                  return;
                }
              } else {
                console.log("\u72B62222\u6001".concat(workStatus, "\uFF1A").concat(workStatus === 1 ? '低压辅助上电' : workStatus === 2 ? '充电握手' : '充电参数配置'));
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
                console.log("\u72B6\u6001".concat(workStatus, "\u5DF2\u6301\u7EED").concat(this.workStatusStableCount, "\u6B21\u68C0\u6D4B"));

                // 如果状态稳定时间超过阈值，认为异常
                if (this.workStatusStableCount * 1000 > this.maxStableStatusTime) {
                  // 假设每10秒检测一次
                  console.error("\u72B6\u6001".concat(workStatus, "\u957F\u65F6\u95F4\u672A\u53D8\u5316\uFF0C\u8BA4\u4E3A\u5F02\u5E38"));
                  this.showChargingErrorPopupFn("device_error", "\u5145\u7535\u6869\u72B6\u6001\u957F\u65F6\u95F4\u672A\u53D8\u5316\uFF08\u72B6\u6001".concat(workStatus, "\uFF09\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u72B6\u51B5\uFF0C\u5DF2\u6682\u505C\u653E\u7535"));
                  // 清除定时器
                  if (this.workStatusCheckTimer) {
                    clearTimeout(this.workStatusCheckTimer);
                    this.workStatusCheckTimer = null;
                  }
                  return;
                }
              } else {
                console.log("\u72B62222\u6001".concat(workStatus, "\uFF1A").concat(workStatus === 11 ? '低压辅助上电' : workStatus === 12 ? '放电握手' : '放电参数配置'));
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
            this.showChargingErrorPopupFn("device_error", "\u5145\u7535\u6869\u5185\u90E8\u6545\u969C\uFF08\u9519\u8BEF\u7801\uFF1A8\uFF09\uFF0C\u5DF2\u6682\u505C\u5145\u7535\uFF0C\u5F53\u524D\u5145\u7535\u5EA6\u6570\uFF1A".concat(energyData.dcChargeAmount || 0, "kWh"));
            console.log('状态8：充电错误阶段');
            break;

          // 状态18：放电错误→保持在步骤2，设置为非充电状态
          case 18:
            this.showChargingErrorPopupFn("device_error", "\u5145\u7535\u6869\u5185\u90E8\u6545\u969C\uFF08\u9519\u8BEF\u7801\uFF1A18\uFF09\uFF0C\u5DF2\u6682\u505C\u653E\u7535\uFF0C\u5F53\u524D\u653E\u7535\u5EA6\u6570\uFF1A".concat(energyData.dcChargeAmount || 0, "kWh"));
            console.log('状态18：放电错误阶段');
            break;

          // 未知状态：不自动重置，仅显示提示
          default:
            if (this.currentStep !== 1) {
              uni.showToast({
                title: "\u8BBE\u5907\u72B6\u6001\u66F4\u65B0\uFF08".concat(workStatus, "\uFF09"),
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
        setTimeout(function () {
          _this11.statusLock = false;
        }, 1000);
      }
    },
    // 清除充电计时器的辅助方法
    clearChargingTimer: function clearChargingTimer() {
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
    resetPageState: function resetPageState() {
      // 清除所有定时器
      this.clearChargingTimer();
      // 显示提示信息
      uni.showToast({
        title: '该充电桩已被其他用户使用',
        icon: 'none',
        duration: 2000
      });
      this.resetProcess();
    },
    /**
     * 处理结算逻辑
     * 1. 清除充电定时器
     * 2. 注销设备监听
     * 3. 获取充电记录和用户余额
     * 4. 跳转到结算页面
     */
    handleSettlement: function handleSettlement() {
      console.log('处理结算逻辑------------------------------------------------------------------------');
      this.clearChargingTimer();
      this.loadChargingRecord();
    },
    /**
     * 开始充电时长更新定时器
     */
    startDurationUpdateTimer: function startDurationUpdateTimer() {
      var _this12 = this;
      if (this.durationUpdateTimer) return;

      // 立即更新一次
      this.chargingData.duration = this.calculateChargingDuration();

      // 每秒更新一次充电时长
      this.durationUpdateTimer = setInterval(function () {
        _this12.chargingData.duration = _this12.calculateChargingDuration();
      }, 1000);
    },
    /**
     * 停止充电时长更新定时器
     */
    stopDurationUpdateTimer: function stopDurationUpdateTimer() {
      if (this.durationUpdateTimer) {
        clearInterval(this.durationUpdateTimer);
        this.durationUpdateTimer = null;
      }
    },
    // 启动倒计时定时器
    startCountdownTimer: function startCountdownTimer() {
      var _this13 = this;
      console.log('启动倒计时定时器-------------------------');
      // 先清除可能存在的定时器
      if (this.countdownTimer) {
        clearInterval(this.countdownTimer);
      }

      // 记录倒计时开始时间
      this.countdownStartTime = Date.now();

      // 设置每秒更新一次的定时器
      this.countdownTimer = setInterval(function () {
        // 检查是否应该继续倒计时：
        // 1. 充电中状态，或者
        // 2. 已发送开始充电指令，或者
        // 3. 剩余秒数大于0且有充电参数
        if (_this13.isCharging || _this13.isStartCommandSent || _this13.remainingSeconds > 0 && _this13.currentChargeParams) {
          // 获取当前充电模式
          var chargeParams = _this13.currentChargeParams || {};
          var selectedMode = chargeParams.selectedMode || _this13.selectedMode;

          // 对于非充满模式，每秒递减剩余秒数
          // 充满模式完全依赖设备返回的剩余时间，不进行本地递减
          if (selectedMode !== 'full' && _this13.remainingSeconds > 0) {
            _this13.remainingSeconds--;
            // console.log('非充满模式 - 本地递减剩余秒数:', this.remainingSeconds);
          }

          // 更新显示
          _this13.updateCountdownDisplay();

          // 检查剩余秒数是否为0，用于触发自动停止充电
          if (_this13.remainingSeconds <= 0) {
            // 倒计时结束，清除定时器
            clearInterval(_this13.countdownTimer);
            _this13.countdownTimer = null;

            // 直接停止充电
            _this13.autoStopCharging();
          }

          // 检查设备返回的剩余时长是否为00:00:00或0，用于触发自动停止充电
          if (_this13.deviceLists && _this13.deviceLists[0] && _this13.deviceLists[0].energyData) {
            var remainingDuration = _this13.deviceLists[0].energyData.remainingDuration;
            if (remainingDuration === '00:00:00' || remainingDuration === 0) {
              // 倒计时结束，清除定时器
              clearInterval(_this13.countdownTimer);
              _this13.countdownTimer = null;

              // 直接停止充电
              _this13.autoStopCharging();
            }
          }
        } else {
          // 充电已停止，清除定时器
          clearInterval(_this13.countdownTimer);
          _this13.countdownTimer = null;
        }
      }, 1000);
    },
    // 计算并恢复剩余倒计时（用于页面刷新后恢复状态）
    restoreCountdownFromSession: function restoreCountdownFromSession() {
      try {
        console.log('尝试恢复倒计时状态，当前充电状态:', this.isCharging, '，是否有开始时间:', !!this.startChargingTime);

        // 放宽条件，只要有有效的startChargingTime就尝试恢复，不完全依赖isCharging
        if (this.startChargingTime) {
          var _this$scannedPileInfo7, _this$scannedPileInfo8, _this$scannedPileInfo9, _this$scannedPileInfo10;
          // 计算已经过去的充电时间（秒）

          // 获取关键参数
          var realTimePower = parseFloat(this.chargingData.powerValue) || parseFloat((_this$scannedPileInfo7 = this.scannedPileInfo) === null || _this$scannedPileInfo7 === void 0 ? void 0 : (_this$scannedPileInfo8 = _this$scannedPileInfo7.chargingPile) === null || _this$scannedPileInfo8 === void 0 ? void 0 : _this$scannedPileInfo8.ratedPower) || 0 || parseFloat((_this$scannedPileInfo9 = this.scannedPileInfo) === null || _this$scannedPileInfo9 === void 0 ? void 0 : (_this$scannedPileInfo10 = _this$scannedPileInfo9.chargingPile) === null || _this$scannedPileInfo10 === void 0 ? void 0 : _this$scannedPileInfo10.ratedPower); // 实时功率(kW)
          console.log('计算使用的功率:', realTimePower, 'kW');

          // 只有在有有效功率时才尝试恢复倒计时
          if (realTimePower > 0) {
            var currentPrice = parseFloat(this.currentPrice) || 1; // 电价(元/度)
            var currentChargeAmount = parseFloat(this.chargingData.power) || 0; // 已充电量(kWh)
            // console.log('当前电价:', currentPrice, '元/度，已充电量:', currentChargeAmount, 'kWh', this.chargingData.power);

            // 获取充电参数 - 优化获取逻辑，确保能可靠地从本地存储中恢复
            var chargeParams = this.currentChargeParams || {};
            var chargingModeFound = false;

            // 更健壮的充电参数获取逻辑
            try {
              // 1. 首先尝试获取完整的充电参数
              var savedChargeParams = uni.getStorageSync('savedChargeParams');
              if (savedChargeParams && savedChargeParams.selectedMode) {
                // console.log('从存储中恢复完整充电参数:', savedChargeParams);
                chargeParams = _objectSpread(_objectSpread({}, chargeParams), savedChargeParams);
                chargingModeFound = true;
              }

              // 2. 如果没有完整参数，则尝试只获取充电模式
              if (!chargingModeFound) {
                var savedChargingMode = uni.getStorageSync('savedChargingMode');
                if (savedChargingMode) {
                  // console.log('从存储中恢复充电模式:', savedChargingMode);
                  chargeParams = _objectSpread(_objectSpread({}, chargeParams), {}, {
                    selectedMode: savedChargingMode
                  });
                  chargingModeFound = true;
                }
              }

              // 3. 最后检查this.selectedMode
              if (!chargingModeFound && this.selectedMode) {
                console.log('使用组件中的selectedMode:', this.selectedMode);
                chargeParams = _objectSpread(_objectSpread({}, chargeParams), {}, {
                  selectedMode: this.selectedMode
                });
                chargingModeFound = true;
              }
              if (!chargingModeFound) {
                console.warn('未能找到有效的充电模式');
              }
            } catch (error) {
              console.error('从存储获取充电参数失败:', error);
            }
            var chargeMode = chargeParams.selectedMode || this.selectedMode;
            // 重要：将恢复的充电模式更新到组件状态中，确保费用模式正确识别
            if (chargeParams.selectedMode) {
              this.selectedMode = chargeParams.selectedMode;
              console.log('已恢复充电模式到组件状态:', this.selectedMode);
            }

            // 计算目标充电量(kWh) - 与calculateRemainingDuration方法保持一致
            var targetEnergy = 0;
            if (chargeMode !== null && chargeMode !== void 0 && chargeMode.includes('coins')) {
              var chargeMoney = chargeParams.chargeMoney || parseInt(chargeMode.replace('coins', ''));
              if (chargeMoney > 0 && currentPrice > 0) {
                targetEnergy = chargeMoney / currentPrice;
              }
            } else if (chargeMode === 'custom') {
              var _chargeMoney = chargeParams.chargeMoney || this.customMoney;
              var chargeAmount = chargeParams.chargeAmount || this.customAmount;
              var chargeMinute = chargeParams.chargeMinute || this.customMinutes;
              if (chargeMinute > 0) {
                // 自定义分钟模式：计算已经过去的时间，然后从总时长中减去
                var elapsedSeconds = Math.floor((Date.now() - this.startChargingTime) / 1000);
                var totalSeconds = chargeMinute * 60;
                var remainingSeconds = Math.max(0, totalSeconds - elapsedSeconds);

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
              } else if (_chargeMoney > 0 && currentPrice > 0) {
                targetEnergy = _chargeMoney / currentPrice;
              } else if (chargeAmount > 0) {
                targetEnergy = chargeAmount;
              }
            }

            // 计算剩余需充电量
            var remainingEnergy = Math.max(0, targetEnergy - currentChargeAmount);

            // 计算预计剩余秒数 - 只有当功率大于0时才计算
            if (remainingEnergy > 0 && realTimePower > 0) {
              // 基于当前已充电量重新计算剩余秒数
              var calculatedRemainingSeconds = Math.ceil(remainingEnergy / realTimePower * 3600);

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
    updateCountdownDisplay: function updateCountdownDisplay() {
      // 获取当前充电模式
      var chargeParams = this.currentChargeParams || {};
      var selectedMode = chargeParams.selectedMode || this.selectedMode;

      // 充满模式完全依赖设备返回的剩余时长
      if (selectedMode === 'full') {
        if (this.deviceLists && this.deviceLists[0] && this.deviceLists[0].energyData && this.deviceLists[0].energyData.remainingDuration) {
          var deviceRemainingDuration = this.deviceLists[0].energyData.remainingDuration;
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
      var format = function format(num) {
        if (num === undefined || num === null) return '00';
        return String(num).padStart(2, '0');
      };

      // 确保即使remainingSeconds为0或负数也能正确格式化显示
      var currentRemainingSeconds = Math.max(0, this.remainingSeconds || 0);
      var hours = format(Math.floor(currentRemainingSeconds / 3600));
      var mins = format(Math.floor(currentRemainingSeconds % 3600 / 60));
      var secs = format(currentRemainingSeconds % 60);

      // 直接更新chargingData.remainingDuration以实时显示倒计时
      this.chargingData.remainingDuration = "".concat(hours, ":").concat(mins, ":").concat(secs);
    },
    // 自动停止充电方法（避免重复调用）
    autoStopCharging: function autoStopCharging() {
      // 确保只在充电状态且未正在停止时调用
      // 增加功率和电压大于0的检查，以及金额接近模式的特殊处理
      var realPower = parseFloat(this.chargingData.powerValue) || 0;
      var realVoltage = parseFloat(this.chargingData.voltage) || 0;
      var isPowerPositive = realPower > 0;
      var isVoltagePositive = realVoltage > 0;

      // 功率或电压为0时，不执行自动停止逻辑
      if (!isPowerPositive || !isVoltagePositive) {
        return;
      }

      // 获取充电参数和选择模式
      var chargeParams = this.currentChargeParams || {};
      var selectedMode = chargeParams.selectedMode || this.selectedMode;

      // 判断是否为费用接近模式（基于金额的充电模式）
      var isCostBasedMode = (selectedMode === null || selectedMode === void 0 ? void 0 : selectedMode.includes('coins')) || selectedMode === 'custom' && chargeParams.chargeMoney;

      // 检查电池是否充满（SOC >= 100%）
      var isBatteryFull = parseFloat(this.batteryLevel) >= 100;

      // 检查费用是否达到设定值（适用于费用接近模式）
      var isCostReached = false;
      if (isCostBasedMode && this.chargingData) {
        var targetMoney = 0;

        // 获取目标充电金额
        if (selectedMode !== null && selectedMode !== void 0 && selectedMode.includes('coins')) {
          targetMoney = parseInt(selectedMode.replace('coins', ''));
        } else if (selectedMode === 'custom' && chargeParams.chargeMoney) {
          targetMoney = chargeParams.chargeMoney;
        }

        // 使用实际费用数据
        var currentCost = parseFloat(this.chargingData.cost) || 0;

        // console.log(targetMoney, currentCost, this.chargingData.power)

        // 如果已消耗金额达到或超过目标金额的99%，认为接近目标
        isCostReached = targetMoney > 0 && currentCost >= targetMoney * 0.99;

        // console.log(`费用接近检查 - 目标金额: ${targetMoney}, 当前费用: ${currentCost.toFixed(2)}, 是否已接近: ${isCostReached}`);
      }

      // 检查费用是否达到或超过余额
      var isBalanceReached = false;
      if (this.isLogin && this.userInfo && this.userInfo.balance !== undefined && this.chargingData) {
        var userBalance = parseFloat(this.userInfo.balance);
        var _currentCost = parseFloat(this.chargingData.cost) || 0;

        // 如果当前费用达到或超过余额的99%，认为接近余额
        isBalanceReached = userBalance > 0 && _currentCost >= userBalance * 0.99;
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
      var isCountdownEnded = this.remainingSeconds <= 0;

      // 对于费用模式，当费用达到或超过目标金额或余额时停止
      // 移除isPowerPositive条件，确保即使功率为0，只要费用达到设定值，也会停止充电
      var shouldStop = this.isCharging && !this.isStoppingCharging && (isBatteryFull || isCostBasedMode && isCostReached || isBalanceReached || !isCostBasedMode && isCountdownEnded);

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
    syncChargingData: function syncChargingData(energyData) {
      // console.log("-------------------------------", energyData)

      if (this.isStoppingCharging || this.workStatus == 5 || this.workStatus == 15) return;

      // 只有充满模式才采用设备返回的remainingDuration
      var chargeParams = this.currentChargeParams || {};
      var selectedMode = chargeParams.selectedMode || this.selectedMode;
      if (selectedMode === 'full' && energyData.remainingDuration && energyData.remainingDuration !== '--' && energyData.remainingDuration !== '--:--:--') {
        var parts = energyData.remainingDuration.split(':');
        if (parts.length === 3) {
          var _parts$map = parts.map(Number),
            _parts$map2 = (0, _slicedToArray2.default)(_parts$map, 3),
            hours = _parts$map2[0],
            minutes = _parts$map2[1],
            seconds = _parts$map2[2];
          this.remainingSeconds = hours * 3600 + minutes * 60 + seconds;
          // console.log('从设备获取剩余时长:', energyData.remainingDuration, '转换为秒数:', this.remainingSeconds);
        }
      } else if (selectedMode === 'custom') {
        // 自定义模式下，不更新this.remainingSeconds，保持本地计算的剩余时长
        // console.log('自定义模式，保持本地计算的剩余时长');
      }
      // 充电时长由定时器自动更新，不再在这里计算
      if (energyData.connectorStatus == '--') return;
      // 实时显示车辆剩余电量
      this.batteryLevel = energyData.batteryLevel !== undefined ? energyData.batteryLevel : '--';
      // 处理充电度数
      var chargeAmount = energyData.dcChargeAmount !== '--' ? parseFloat(energyData.dcChargeAmount) : 0;
      // 处理充电功率
      var powerValue = energyData.dcPower !== '--' ? parseFloat(energyData.dcPower) : 0;

      // 优先使用设备返回的remainingDuration更新this.remainingSeconds

      // 更新页面充电数据，保留已有的remainingDuration
      // 对于自定义分钟模式，确保remainingDuration不被覆盖
      var chargeMinute = chargeParams.chargeMinute || this.customMinutes;

      // 构建更新后的充电数据
      var updatedChargingData = _objectSpread(_objectSpread({}, this.chargingData), {}, {
        power: chargeAmount,
        voltage: energyData.dcVoltage !== '--' ? parseFloat(energyData.dcVoltage) : 0,
        current: energyData.dcCurrent !== '--' ? parseFloat(energyData.dcCurrent) : 0,
        powerValue: powerValue,
        cost: chargeAmount * this.currentPrice,
        totalCost: chargeAmount * this.currentPrice
      });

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
    calculateRemainingDuration: function calculateRemainingDuration() {
      try {
        var _this$chargingData2, _this$chargingData3, _this$chargingData4, _this$chargingData5, _chargeMode;
        // 1. 计算已充电时长
        var chargedDuration = '00:00:00';
        if (this.startChargingTime) {
          // 放宽条件，只要有开始时间就计算已充电时长
          var seconds = Math.floor((Date.now() - this.startChargingTime) / 1000);
          var _format = function _format(num) {
            return String(num || 0).padStart(2, '0');
          };
          var _hours = _format(Math.floor(seconds / 3600));
          var _mins = _format(Math.floor(seconds % 3600 / 60));
          var _secs = _format(seconds % 60);
          chargedDuration = "".concat(_hours, ":").concat(_mins, ":").concat(_secs);
          // console.log('已充电时长:', chargedDuration);
        }

        // 3. 只有在充电状态下才进行完整的剩余时长计算
        // 增加更多充电停止的判断条件
        var isStopped = this.isStoppingCharging || this.workStatus == 5 || this.workStatus == 15 || this.currentStep == 3 ||
        // 结算页面
        !this.isCharging || ((_this$chargingData2 = this.chargingData) === null || _this$chargingData2 === void 0 ? void 0 : _this$chargingData2.status) === 'stopped' || ((_this$chargingData3 = this.chargingData) === null || _this$chargingData3 === void 0 ? void 0 : _this$chargingData3.status) === 'completed';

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
        var chargeParams = this.currentChargeParams || {};
        var chargeMode = chargeParams.selectedMode || this.selectedMode;
        var hasValidStartTime = this.startChargingTime && typeof this.startChargingTime === 'number';
        var isActuallyCharging = this.isCharging && (((_this$chargingData4 = this.chargingData) === null || _this$chargingData4 === void 0 ? void 0 : _this$chargingData4.status) === 'charging' || ((_this$chargingData5 = this.chargingData) === null || _this$chargingData5 === void 0 ? void 0 : _this$chargingData5.status) === 'connected');

        // 非充电状态下，直接返回默认的--:--:--
        // 但对于自定义分钟模式，放宽条件，只要isCharging为true即可
        var isCustomMinuteMode = chargeMode === 'custom' && (chargeParams.chargeMinute || this.customMinutes) > 0;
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
        var realTimePower = 0;

        // 首先尝试从充电数据中获取实时功率
        var powerValue = parseFloat(this.chargingData.powerValue);

        // 对于自定义分钟模式，即使功率值为0，也要继续执行初始化逻辑
        if (powerValue <= 0 && !(chargeMode === 'custom' && (chargeParams.chargeMinute || this.customMinutes) > 0)) {
          return;
        }
        realTimePower = powerValue > 0 ? powerValue : 0;
        var currentPrice = parseFloat(this.currentPrice) || 1; // 电价(元/度)
        var currentChargeAmount = parseFloat(this.chargingData.power) || 0; // 已充电量(kWh)
        // console.log('当前电价:', currentPrice, '元/度，已充电量:', currentChargeAmount, 'kWh');

        // 更健壮的充电参数获取逻辑
        var chargingModeFound = false;
        try {
          // 1. 首先尝试获取完整的充电参数
          var savedChargeParams = uni.getStorageSync('savedChargeParams');
          if (savedChargeParams && savedChargeParams.selectedMode) {
            // console.log('从存储中恢复完整充电参数:', savedChargeParams);
            chargeParams = _objectSpread(_objectSpread({}, chargeParams), savedChargeParams);
            chargingModeFound = true;
          }

          // 2. 如果没有完整参数，则尝试只获取充电模式
          if (!chargingModeFound) {
            var savedChargingMode = uni.getStorageSync('savedChargingMode');
            if (savedChargingMode) {
              // console.log('从存储中恢复充电模式:', savedChargingMode);
              chargeParams = _objectSpread(_objectSpread({}, chargeParams), {}, {
                selectedMode: savedChargingMode
              });
              chargingModeFound = true;
            }
          }

          // 3. 最后检查this.selectedMode
          if (!chargingModeFound && this.selectedMode) {
            console.log('使用组件中的selectedMode:', this.selectedMode);
            chargeParams = _objectSpread(_objectSpread({}, chargeParams), {}, {
              selectedMode: this.selectedMode
            });
            chargingModeFound = true;
          }
        } catch (error) {
          console.error('从存储获取充电参数失败:', error);
        }

        // 更新chargeMode，使用最新的chargeParams
        chargeMode = chargeParams.selectedMode || this.selectedMode;

        // 计算目标充电量(kWh)
        var targetEnergy = 0;

        // 金额模式 - 核心场景：金额 → 电量
        if ((_chargeMode = chargeMode) !== null && _chargeMode !== void 0 && _chargeMode.includes('coins')) {
          // 从模式名或参数中获取充电金额
          var chargeMoney = chargeParams.chargeMoney || parseInt(chargeMode.replace('coins', ''));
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
            var deviceRemainingDuration = this.deviceLists[0].energyData.remainingDuration;
            if (deviceRemainingDuration !== '--' && deviceRemainingDuration !== '--:--:--') {
              // 直接使用设备返回的剩余时长，不再本地计算
              if (this.chargingData) {
                this.chargingData.remainingDuration = deviceRemainingDuration;
              }
              return deviceRemainingDuration;
            }
          }

          // 如果设备没有返回有效剩余时长，则使用本地计算的remainingSeconds
          var _format2 = function _format2(num) {
            if (num === undefined || num === null || isNaN(num)) return '00';
            return String(Math.floor(num)).padStart(2, '0');
          };
          var _hours2 = _format2(Math.floor(this.remainingSeconds / 3600));
          var _mins2 = _format2(Math.floor(this.remainingSeconds % 3600 / 60));
          var _secs2 = _format2(this.remainingSeconds % 60);
          var _countdownFormat = this.remainingSeconds > 0 ? "".concat(_hours2, ":").concat(_mins2, ":").concat(_secs2) : '--:--:--';

          // 更新chargingData.remainingDuration
          if (this.chargingData) {
            this.chargingData.remainingDuration = _countdownFormat;
          }
          return _countdownFormat;
        }
        // 自定义模式
        else if (chargeMode === 'custom') {
          var _chargeMoney2 = chargeParams.chargeMoney || this.customMoney;
          var chargeAmount = chargeParams.chargeAmount || this.customAmount;
          var chargeMinute = chargeParams.chargeMinute || this.customMinutes;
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
            var _format3 = function _format3(num) {
              if (num === undefined || num === null || isNaN(num)) return '00';
              return String(Math.floor(num)).padStart(2, '0');
            };
            var _hours3 = _format3(Math.floor(this.remainingSeconds / 3600));
            var _mins3 = _format3(Math.floor(this.remainingSeconds % 3600 / 60));
            var _secs3 = _format3(this.remainingSeconds % 60);
            var _countdownFormat2 = this.remainingSeconds > 0 ? "".concat(_hours3, ":").concat(_mins3, ":").concat(_secs3) : '--:--:--';
            if (this.chargingData) {
              this.chargingData.remainingDuration = _countdownFormat2;
            }

            // 确保倒计时定时器在运行（修复自定义模式没有倒计时的问题）
            if (this.isCharging && this.remainingSeconds > 0 && !this.countdownTimer && this.chargingData.powerValue > 0 && this.chargingData.voltage > 0) {
              this.startCountdownTimer();
              console.log('custom分钟模式 - 启动倒计时定时器');
            }

            // 直接更新chargingData.remainingDuration，确保显示正确
            if (this.chargingData) {
              this.chargingData.remainingDuration = _countdownFormat2;
            }
            return _countdownFormat2;
          } else if (_chargeMoney2 > 0 && currentPrice > 0) {
            // 自定义金额：金额 → 电量
            targetEnergy = _chargeMoney2 / currentPrice;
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
        var remainingEnergy = Math.max(0, targetEnergy - currentChargeAmount);
        // console.log('目标电量:', targetEnergy, 'kWh, 已充电量:', currentChargeAmount, 'kWh, 剩余电量:', remainingEnergy, 'kWh');

        // 预先声明变量，确保在整个函数作用域内可访问
        var calculatedRemainingSeconds = 0;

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
            calculatedRemainingSeconds = Math.ceil(remainingEnergy / realTimePower * 3600);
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
        var shouldRecalculate = isActuallyCharging && calculatedRemainingSeconds > 0;
        var shouldInitialize = hasValidStartTime && this.remainingSeconds <= 0;

        // 功率变化显著时强制更新剩余时长
        var forceUpdate = false;
        if (this.lastUsedPower && Math.abs(this.lastUsedPower - realTimePower) > 3) {
          // 功率变化超过3kW时强制更新，减少跳变
          forceUpdate = true;
          console.log('实时功率变化显著（从', this.lastUsedPower, 'kW变为', realTimePower, 'kW），强制更新剩余时长');
        }

        // 记录当前使用的功率值，用于下次比较
        this.lastUsedPower = realTimePower;
        if (shouldRecalculate || shouldInitialize || forceUpdate) {
          // 如果已经有倒计时进行中且差值不大，保持现有倒计时
          if (this.remainingSeconds > 0 && calculatedRemainingSeconds > 0 && !forceUpdate) {
            var diffRatio = Math.abs(this.remainingSeconds - calculatedRemainingSeconds) / Math.max(this.remainingSeconds, calculatedRemainingSeconds);
            if (diffRatio < 0.5) {// 差值小于50%，保持现有倒计时，减少跳变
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
        var format = function format(num) {
          if (num === undefined || num === null || isNaN(num)) return '00';
          return String(Math.floor(num)).padStart(2, '0');
        };
        var hours = format(Math.floor(this.remainingSeconds / 3600));
        var mins = format(Math.floor(this.remainingSeconds % 3600 / 60));
        var secs = format(this.remainingSeconds % 60);
        var countdownFormat = this.remainingSeconds > 0 ? "".concat(hours, ":").concat(mins, ":").concat(secs) : '--:--:--';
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
            var _format4 = function _format4(num) {
              return String(Math.floor(num || 0)).padStart(2, '0');
            };
            var _hours4 = _format4(Math.floor(this.remainingSeconds / 3600));
            var _mins4 = _format4(Math.floor(this.remainingSeconds % 3600 / 60));
            var _secs4 = _format4(this.remainingSeconds % 60);
            return "".concat(_hours4, ":").concat(_mins4, ":").concat(_secs4);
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
    formatNumber: function formatNumber(num) {
      if (num === undefined || num === null) return '00';
      return String(num).padStart(2, '0');
    },
    /**
     * 计算充电时长
     * @returns {string} 格式化后的时长（HH:MM:SS）
     */
    calculateChargingDuration: function calculateChargingDuration() {
      // 优化：只要有有效充电开始时间就计算充电时长，不完全依赖isCharging状态
      if (!this.startChargingTime) return '--:--:--';
      try {
        var seconds = Math.floor((Date.now() - this.startChargingTime) / 1000);
        // 确保秒数不为负数
        if (seconds < 0) return '00:00:00';
        var hours = this.formatNumber(Math.floor(seconds / 3600));
        var mins = this.formatNumber(Math.floor(seconds % 3600 / 60));
        var secs = this.formatNumber(seconds % 60);
        return "".concat(hours, ":").concat(mins, ":").concat(secs);
      } catch (error) {
        console.error('计算充电时长出错:', error);
        return '--:--:--';
      }
    },
    /**
     * 结算时计算费用
     * @param {number/string} deviceChargeAmount - 设备上报的累计充电度数
     */
    calculateChargingCostByPeriods: function calculateChargingCostByPeriods(deviceChargeAmount) {
      var finalPower = deviceChargeAmount !== '--' ? parseFloat(deviceChargeAmount) : this.chargingData.power;
      this.chargingData.totalCost = finalPower * this.currentPrice;
      this.chargingData.power = finalPower;
    },
    /**
     * 根据当前时间更新谷平峰时段电价
     */
    updateCurrentPriceByTime: function updateCurrentPriceByTime() {
      try {
        var peakValleyData = [];
        if (this.scannedPileInfo.consumptionElectricityPrices && this.scannedPileInfo.consumptionElectricityPrices.length > 0) {
          peakValleyData = this.scannedPileInfo.consumptionElectricityPrices;
        } else {
          console.log('没有找到谷平峰电价数据，使用默认电价');
          return;
        }
        var now = new Date();
        var currentHour = now.getHours();
        var currentMinute = now.getMinutes();
        var currentTimeInMinutes = currentHour * 60 + currentMinute;
        var foundPrice = this.currentPrice;
        var foundServiceFee = 0;
        var foundPeriod = '';
        var _iterator = _createForOfIteratorHelper(peakValleyData),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var period = _step.value;
            if (period.startTime && period.endTime && period.price) {
              var _period$startTime$spl = period.startTime.split(':').map(Number),
                _period$startTime$spl2 = (0, _slicedToArray2.default)(_period$startTime$spl, 2),
                startHour = _period$startTime$spl2[0],
                startMinute = _period$startTime$spl2[1];
              var _period$endTime$split = period.endTime.split(':').map(Number),
                _period$endTime$split2 = (0, _slicedToArray2.default)(_period$endTime$split, 2),
                endHour = _period$endTime$split2[0],
                endMinute = _period$endTime$split2[1];
              var startTimeInMinutes = startHour * 60 + startMinute;
              var endTimeInMinutes = endHour * 60 + endMinute;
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
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        foundPrice = foundPrice + foundServiceFee;
        this.currentPrice = foundPrice;
        if (foundPrice !== this.currentPrice || foundPeriod !== this.currentPeriodName) {
          this.currentPrice = foundPrice;
          this.currentPeriodName = foundPeriod;
          console.log("\u66F4\u65B0\u7535\u4EF76\uFF1A".concat(foundPrice.toFixed(2), "\u5143/\u5EA6").concat(foundPeriod ? "\uFF08".concat(foundPeriod, "\uFF09") : ''));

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
    goToScan: function goToScan() {
      uni.navigateTo({
        url: this.SCAN_PAGE_PATH
      });
    },
    /**
     * 扫码点击处理
     */
    handleScanClick: function handleScanClick() {
      var _this14 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee7() {
        return _regenerator.default.wrap(function _callee7$(_context7) {
          while (1) {
            switch (_context7.prev = _context7.next) {
              case 0:
                if (!_this14.isCharging) {
                  _context7.next = 3;
                  break;
                }
                uni.showToast({
                  title: '充电过程中不能扫码',
                  icon: 'none',
                  duration: 2000
                });
                return _context7.abrupt("return");
              case 3:
                if (!_this14.isLogin) {
                  uni.showModal({
                    title: '提示',
                    content: '请先登录后再进行扫码充电',
                    confirmText: '去登录',
                    cancelText: '取消',
                    success: function success(res) {
                      if (res.confirm) {
                        _this14.goLogin();
                      }
                    }
                  });
                } else {
                  _this14.goToScan();
                }
              case 4:
              case "end":
                return _context7.stop();
            }
          }
        }, _callee7);
      }))();
    },
    /**
     * 前往登录
     */
    goLogin: function goLogin() {
      uni.navigateTo({
        url: this.LOGIN_PAGE_PATH
      });
    },
    /**
     * 处理用户信息点击事件
     */
    handleUserInfoClick: function handleUserInfoClick() {
      // 跳转到 custom-tab-bar/index 页面，并指定切换到我的页面（索引为2）
      uni.navigateTo({
        url: '/pages/index/index?tab=2'
      });
    },
    /**
     * 步骤点击处理
     */
    handleStepClick: function handleStepClick(step) {
      var _this15 = this;
      console.log(this.currentStep, 'currentStep', this.isCharging);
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
            var barCode = this.deviceLists[0].barCode;
            // 调用RealtimeDataProviderService中的deregisterDevice方法
            this.realTimeService.deregisterDevice(barCode);
          }
          setTimeout(function () {
            _this15.$store.commit('$uStore', {
              name: 'scannedPileInfo',
              value: {}
            });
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
    goStep: function goStep(step) {
      var _this16 = this;
      var targetStep = Number(step);
      if (!isNaN(targetStep) && targetStep >= 1 && targetStep <= this.steps.length) {
        // 当从任意步骤跳回到步骤1时，清空相关数据
        if (targetStep === 1 || targetStep === 3) {
          this.isScanned = false;
          this.currentPrice = '';
          this.currentPeriodName = '';
          // 检查deviceLists是否存在且有元素
          if (this.deviceLists && this.deviceLists.length > 0 && this.deviceLists[0].barCode) {
            var barCode = this.deviceLists[0].barCode;
            // 调用RealtimeDataProviderService中的deregisterDevice方法
            this.realTimeService.deregisterDevice(barCode);
            console.log('注销设备:', barCode);
          }
          // 清空store中的scannedPileInfo
          setTimeout(function () {
            _this16.$store.commit('$uStore', {
              name: 'scannedPileInfo',
              value: {}
            });
          }, 500);
        }
        this.currentStep = targetStep;
      }
    },
    /**
     * 模拟充电枪已插入
     */
    simulateGunInserted: function simulateGunInserted() {
      // this.connectionStatus = 'connected';
      // this.currentStep = 2;
      // this.selectMode('full')
      // return
      // 先检查设备数据是否有效
      if (!this.deviceLists || this.deviceLists.length === 0 || !this.deviceLists[0].energyData) {
        uni.showToast({
          title: '设备数据加载中，请稍候重试',
          icon: 'none'
        });
        return;
      }
      var connectorStatus = this.connectorStatus;
      var workStatus = this.workStatus;
      if (connectorStatus === 2 && workStatus === 0) {
        this.connectionStatus = 'connected';
        this.currentStep = 2;
        this.selectMode('full');
        uni.showToast({
          title: '充电枪已连接',
          icon: 'success'
        });
      } else if (connectorStatus === 2 && workStatus !== 0) {
        uni.showToast({
          title: '充电桩数据异常,请稍后重试！',
          icon: 'none'
        });
      } else if (connectorStatus === 4) {
        uni.showToast({
          title: '上次充完电后，请重新拔插枪才能充电',
          icon: 'none'
        });
      } else {
        uni.showToast({
          title: '请插入充电枪后重试',
          icon: 'none'
        });
      }
    },
    /**
     * 选择充电模式
     */
    selectMode: function selectMode(mode) {
      var _this17 = this;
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
        this.$nextTick(function () {
          // 在实际项目中，这里可以添加防抖处理
          _this17.$watch('customMinutes', function () {
            return _this17.updateEstimatedDurations();
          });
          _this17.$watch('customAmount', function () {
            return _this17.updateEstimatedDurations();
          });
          _this17.$watch('customMoney', function () {
            return _this17.updateEstimatedDurations();
          });
        });
      }
    },
    /**
     * 确认自定义充电设置
     * 严格遵循费用 > 电量 > 时长的优先级处理逻辑
     * 即使同时填写多个参数，也会按照优先级顺序使用第一个有效值
     */
    confirmCustomSettings: function confirmCustomSettings() {
      // 参数验证：确保至少有一个有效参数
      if (this.customMoney > 0 || this.customAmount > 0 || this.customMinutes > 0) {
        // 关闭弹窗
        this.showCustomPopup = false;

        // 更新预计时长（内部已实现费用优先的计算逻辑）
        this.updateEstimatedDurations();

        // 根据优先级显示不同的成功提示
        var priorityInfo = '';
        // 费用优先：如果设置了充电费用，系统会优先按照费用计算
        if (this.customMoney > 0) {
          priorityInfo = "\u5C06\u6309".concat(this.customMoney, "\u5E01\u5145\u7535\uFF0C\u786E\u4FDD\u60A8\u6709\u8DB3\u591F\u4F59\u989D");
          // 额外验证：检查余额是否足够
          if (this.isLogin && this.userInfo && this.userInfo.balance !== undefined && parseFloat(this.userInfo.balance) < this.customMoney) {
            uni.showToast({
              title: "\u4F59\u989D\u4E0D\u8DB3".concat(this.customMoney, "\u5E01\uFF0C\u8BF7\u5148\u5145\u503C"),
              icon: 'none',
              duration: 2000
            });
            return;
          }
        }
        // 电量次之：如果未设置费用但设置了电量，按电量计算
        else if (this.customAmount > 0) {
          priorityInfo = "\u5C06\u6309".concat(this.customAmount, "kWh\u5145\u7535\uFF0C\u7EA6").concat(this.formatDurationInMinutes(Math.ceil(this.customAmount / (this.chargingData.powerValue || 30) * 60)));
        }
        // 时长最后：如果前两项都未设置，按时长计算
        else {
          priorityInfo = "\u5C06\u5145\u7535".concat(this.formatDurationInMinutes(this.customMinutes));
        }
        uni.showToast({
          title: "\u81EA\u5B9A\u4E49\u53C2\u6570\u5DF2\u786E\u8BA4\n".concat(priorityInfo),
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
    updateEstimatedDurations: function updateEstimatedDurations() {
      // 获取当前实时功率（kW）和电价（元/度）
      var realTimePower = this.chargingData.powerValue || this.scannedPileInfo.chargingPile.ratedPower || 60; // 默认6kW
      var currentPrice = this.currentPrice;

      // 计算各模式预计时长
      // 充满模式：基于当前SOC和电池容量计算
      var currentSOC = Math.max(0, Math.min(100, parseFloat(this.batteryLevel) || 0));
      var batteryCapacity = parseFloat(this.batteryCapacity) || 50; // 默认50kWh
      var fullChargeEnergy = batteryCapacity * ((100 - currentSOC) / 100);
      var adjustedEnergy = fullChargeEnergy < 0.5 && currentSOC < 100 ? 0.5 : fullChargeEnergy;
      this.estimatedDurations.full = "\u9884\u8BA1".concat(this.formatDurationInMinutes(Math.ceil(adjustedEnergy / realTimePower * 60)));

      // 10币模式：10元能充多少度，再除以功率得到小时数
      var kwhFor10Coins = 10 / currentPrice;
      this.estimatedDurations['10coins'] = "\u9884\u8BA1".concat(this.formatDurationInMinutes(Math.ceil(kwhFor10Coins / realTimePower * 60)));

      // 20币模式：20元能充多少度，再除以功率得到小时数
      var kwhFor20Coins = 20 / currentPrice;
      this.estimatedDurations['20coins'] = "\u9884\u8BA1".concat(this.formatDurationInMinutes(Math.ceil(kwhFor20Coins / realTimePower * 60)));

      // 30币模式：30元能充多少度，再除以功率得到小时数
      var kwhFor30Coins = 30 / currentPrice;
      this.estimatedDurations['30coins'] = "\u9884\u8BA1".concat(this.formatDurationInMinutes(Math.ceil(kwhFor30Coins / realTimePower * 60)));

      // 50币模式：50元能充多少度，再除以功率得到小时数
      var kwhFor50Coins = 50 / currentPrice;
      this.estimatedDurations['50coins'] = "\u9884\u8BA1".concat(this.formatDurationInMinutes(Math.ceil(kwhFor50Coins / realTimePower * 60)));

      // 自定义模式：根据用户输入计算预计信息
      if (this.customMoney > 0) {
        var kwhForCustomMoney = this.customMoney / currentPrice;
        var minutesForCustomMoney = Math.ceil(kwhForCustomMoney / realTimePower * 60);
        this.estimatedDurations.custom = "\u9884\u8BA1".concat(this.formatDurationInMinutes(minutesForCustomMoney));
      } else if (this.customAmount > 0) {
        var minutesForCustomAmount = Math.ceil(this.customAmount / realTimePower * 60);
        this.estimatedDurations.custom = "\u9884\u8BA1".concat(this.formatDurationInMinutes(minutesForCustomAmount));
      } else if (this.customMinutes > 0) {
        this.estimatedDurations.custom = "\u9884\u8BA1".concat(this.formatDurationInMinutes(this.customMinutes));
      } else {
        this.estimatedDurations.custom = '请输入自定义参数';
      }
    },
    /**
     * 处理风险提示文本点击
     */
    handleRiskWarningClick: function handleRiskWarningClick() {
      this.showRiskWarningPopup = true;
    },
    /**
     * 关闭风险提示弹窗
     */
    closeRiskWarning: function closeRiskWarning() {
      this.showRiskWarningPopup = false;
      this.hasReadRiskWarning = false;
    },
    /**
     * 确认风险提示
     */
    confirmRiskWarning: function confirmRiskWarning() {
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
    readyToCharge: function readyToCharge() {
      var _this18 = this,
        _this$selectedMode5,
        _this$userInfo6;
      if (this.isStoppingCharging) return;

      // 添加余额检查逻辑
      if (this.isLogin && this.userInfo && this.userInfo.balance !== undefined) {
        var userBalance = parseFloat(this.userInfo.balance);

        // 检查当前选择的模式需要的金额
        var requiredMoney = 0;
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
            content: "\u60A8\u7684\u4F59\u989D\u4E3A".concat(userBalance.toFixed(2), "\u5E01\uFF0C\u5F53\u524D\u6A21\u5F0F\u9700\u8981").concat(requiredMoney, "\u5E01\uFF0C\u8BF7\u4FEE\u6539\u6A21\u5F0F\u6216\u91CD\u65B0\u8BBE\u7F6E\u53C2\u6570"),
            confirmText: '去充值',
            cancelText: '修改模式',
            success: function success(res) {
              if (res.confirm) {
                _this18.navigateToRecharge();
              }
            }
          });
          return;
        }

        // 假设余额小于1元时，认为余额不足（可根据实际需求调整阈值）
        var minimumBalance = 0;
        if (userBalance <= minimumBalance) {
          uni.showModal({
            title: '余额不足',
            content: "\u60A8\u7684\u4F59\u989D\u4E3A".concat(minimumBalance, "\u5143\uFF0C\u8BF7\u5148\u5145\u503C\u540E\u518D\u5145\u7535"),
            confirmText: '去充值',
            cancelText: '取消',
            success: function success(res) {
              if (res.confirm) {
                _this18.navigateToRecharge();
              }
            }
          });
          return;
        }
      }

      // 根据当前选择的充电模式生成充电参数
      var chargeParams = {};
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
      this.currentChargeParams = _objectSpread(_objectSpread({}, chargeParams), {}, {
        selectedMode: this.selectedMode,
        startTime: Date.now() // 记录开始充电时间
      });

      // 初始化所有模式的剩余时长
      if (this.selectedMode === 'custom' && chargeParams.chargeMinute > 0) {
        // 自定义分钟模式：直接使用输入的分钟数
        this.remainingSeconds = chargeParams.chargeMinute * 60;
        console.log('自定义分钟模式 - 初始化剩余秒数:', this.remainingSeconds, '秒');
      } else if ((_this$selectedMode5 = this.selectedMode) !== null && _this$selectedMode5 !== void 0 && _this$selectedMode5.includes('coins')) {
        // 金额模式：根据金额计算初始剩余秒数
        var chargeMoney = chargeParams.chargeMoney || parseInt(this.selectedMode.replace('coins', ''));
        var currentPrice = parseFloat(this.currentPrice) || 1;
        var targetEnergy = chargeMoney / currentPrice;
        // 假设初始功率为5kW，计算初始剩余秒数
        var initialPower = 5; // kW
        this.remainingSeconds = Math.ceil(targetEnergy / initialPower * 3600);
        console.log('金额模式 - 初始化剩余秒数:', this.remainingSeconds, '秒');
      } else if (this.selectedMode === 'full') {
        // 充满模式：设置一个初始值，后续会被设备返回值覆盖
        this.remainingSeconds = 3600; // 默认1小时
        console.log('充满模式 - 初始化剩余秒数:', this.remainingSeconds, '秒');
      }

      // 立即更新充电数据中的剩余时长
      var format = function format(num) {
        if (num === undefined || num === null || isNaN(num)) return '00';
        return String(Math.floor(num)).padStart(2, '0');
      };
      var hours = format(Math.floor(this.remainingSeconds / 3600));
      var mins = format(Math.floor(this.remainingSeconds % 3600 / 60));
      var secs = format(this.remainingSeconds % 60);
      var countdownFormat = this.remainingSeconds > 0 ? "".concat(hours, ":").concat(mins, ":").concat(secs) : '--:--:--';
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
      var device = this.deviceLists[0];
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
        title: "\u6B63\u5728\u5F00\u542F".concat(this.isDischargeMode ? '放电' : '充电', "..."),
        mask: true // 设置mask为true，用户无法点击其他区域关闭弹窗
      });

      // 操作类型：1 表示开始充电，2 表示开始放电
      var operationType = this.isDischargeMode ? 2 : 1;
      (0, _devices.quickControl)(device.barCode, device.address, operationType, 0, (_this$userInfo6 = this.userInfo) === null || _this$userInfo6 === void 0 ? void 0 : _this$userInfo6.userId, chargeParams).then(function (res) {
        // 无论成功失败都关闭loading弹窗
        uni.hideLoading();
        if (res && res.status === 200) {
          // 显示成功提示
          uni.showToast({
            title: "\u5F00\u59CB".concat(_this18.isDischargeMode ? '放电' : '充电'),
            icon: 'success',
            duration: 2000
          });

          // 设置开始指令下发标志位为true
          _this18.isStartCommandSent = true;
          _this18.isCharging = true;
          _this18.connectionStatus = 'connected';
          _this18.startChargingTime = Date.now();
          // 启动充电时长更新定时器
          _this18.startDurationUpdateTimer();
          _this18.updateChargingDataFromRealDevice();
          console.log('开始充电指令下发成功', _this18.isCharging, _this18.currentStep, _this18.isStartCommandSent);
        } else {
          console.error('开始充电指令下发失败:', res);
          // 设置开始指令下发标志位为false
          _this18.isStartCommandSent = false;

          // 特定错误处理：充电桩正在充电中
          if (res.status === 500 && res.msg === '当前充电桩正在充电中,请等待充完后充电') {
            uni.showToast({
              title: res.msg,
              icon: 'none',
              duration: 3000
            });
            _this18.resetProcess();
          } else {
            // 其他错误情况
            uni.showToast({
              title: '指令下发失败，请重试',
              icon: 'none',
              duration: 2000
            });
          }
        }
      }).catch(function (error) {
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
    updateChargingDataFromRealDevice: function updateChargingDataFromRealDevice() {
      var _this19 = this;
      if (this.chargingTimer) {
        clearInterval(this.chargingTimer);
        this.chargingTimer = null;
      }
      this.chargingTimer = setInterval(function () {
        if (!_this19.isCharging) {
          clearInterval(_this19.chargingTimer);
          _this19.chargingTimer = null;
          return;
        }
        if (_this19.deviceLists && _this19.deviceLists.length > 0 && _this19.deviceLists[0].energyData) {
          var energyData = _this19.deviceLists[0].energyData;
          _this19.syncChargingData(energyData);
        } else if (_this19.isCharging) {
          // 无设备数据且处于充电中，触发网络故障弹窗
          _this19.showChargingErrorPopupFn("network_error");
        }

        // 定期检查是否需要自动停止充电
        // console.log("定期检查是否需要自动停止充电")
        _this19.autoStopCharging();
      }, 1000);
    },
    /**
     * 获取充电/放电工作状态文本
     */
    getWorkStatusText: function getWorkStatusText() {
      if (this.workStatus !== undefined) {
        var statusMap = {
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
    getConnectionStatusText: function getConnectionStatusText() {
      // 优先使用connectionStatus变量的值，保持UI状态一致性
      if (this.connectionStatus === 'connected') {
        if (this.deviceLists && this.deviceLists.length > 0 && this.deviceLists[0].energyData) {
          return this.connectorStatus == 2 ? '已连接' : '连接中...';
        }
        return '连接中...';
      }
      return '未连接';
    },
    getBatteryLevel: function getBatteryLevel() {
      var showDefault = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      var batteryValue = this.batteryLevel;
      // 检查batteryLevel是否有效，特别处理数值0的情况
      if (batteryValue === null || batteryValue === undefined || batteryValue === '' || batteryValue === '--' || batteryValue !== 0 && isNaN(batteryValue)) {
        return showDefault ? '--' : '';
      }
      // 保留两位小数，如果小数部分为.00则显示为整数
      var numValue = parseFloat(batteryValue);
      return numValue.toFixed(2).replace(/\.00$/, '');
    },
    /**
     * 重置流程
     */
    resetProcess: function resetProcess() {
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
    stopCharging: function stopCharging() {
      var _this$userInfo7,
        _this20 = this;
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
      var device = this.deviceLists[0];
      (0, _devices.quickControl)(device.barCode, device.address, 0, 1, (_this$userInfo7 = this.userInfo) === null || _this$userInfo7 === void 0 ? void 0 : _this$userInfo7.userId).then(function (res) {
        if (res && res.status === 200) {
          console.log('停止充电指令下发成功');

          // 等待工作状态变为5的轮询函数
          var checkWorkStatusInterval = setInterval(function () {
            // 检查设备列表和能量数据是否存在
            if (_this20.deviceLists && _this20.deviceLists.length > 0 && _this20.deviceLists[0].energyData) {
              var currentWorkStatus = _this20.workStatus;
              console.log('当前结束指令工作状态:', currentWorkStatus);
              if ([5, 6, 7, 8].includes(currentWorkStatus)) {
                clearInterval(checkWorkStatusInterval);
                _this20.loadChargingRecord();
              }
            }
          }, 1000); // 每1秒检查一次工作状态

          // 添加超时处理，防止一直等待
          setTimeout(function () {
            clearInterval(checkWorkStatusInterval);
            // 检查是否已经完成流程
            if (_this20.isStoppingCharging) {
              uni.hideLoading();
              console.log('等待工作状态超时，继续后续流程');
              _this20.loadChargingRecord();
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
          _this20.isStoppingCharging = false;
        }
      }).catch(function (error) {
        console.error('停止充电指令下发失败:', error);
        uni.hideLoading();
        uni.showToast({
          title: '指令下发失败，请重试',
          icon: 'none',
          duration: 2000
        });
        _this20.isStoppingCharging = false;
      });
    },
    loadChargingRecord: function loadChargingRecord() {
      var _this21 = this;
      (0, _devices.getFirstChargingRecordByUserId)(this.userInfo.userId).then(function (chargeRes) {
        if (chargeRes && chargeRes.status === 200 && chargeRes.data) {
          console.log('获取充电记录成功:', chargeRes.data);
          // 填充充电信息到页面
          _this21.chargingData = _objectSpread(_objectSpread({}, _this21.chargingData), {}, {
            // 将接口返回的数据映射到chargingData对象
            chargedKwh: chargeRes.data.chargedKwh || _this21.chargingData.power,
            // 确保即使分钟或秒为0也能正确格式化
            duration: _this21.formatDurationInMinutes(chargeRes.data.durationMinute || 0, chargeRes.data.durationSecond || 0) || _this21.chargingData.duration,
            // 保存原始分钟数，用于显示分秒格式
            durationMinute: chargeRes.data.durationMinute || 0,
            // 保存原始秒数，用于显示分秒格式
            durationSecond: chargeRes.data.durationSecond || 0,
            // cost: chargeRes.data.cost || this.chargingData.cost,
            totalCost: chargeRes.data.totalCost || _this21.chargingData.totalCost,
            // 保存充电记录ID，用于后续结算
            recordId: chargeRes.data.id
          });
        }

        // 重要：充电结束后调用getUserBalance获取最新余额
        (0, _devices.getUserBalance)(_this21.userInfo.userId).then(function (balanceRes) {
          if (balanceRes && balanceRes.status === 200 && balanceRes.data !== undefined) {
            console.log('获取最新余额成功:', balanceRes.data);
            // 更新store中的用户余额信息
            _this21.$store.commit('SET_LOGIN', _objectSpread(_objectSpread({}, _this21.userInfo), {}, {
              balance: balanceRes.data.accountBalance
            }));
          }
        }).catch(function (error) {
          console.error('获取最新余额失败:', error);
        });

        // 显示成功提示并跳转到结算页面
        uni.showToast({
          title: "".concat(_this21.isDischargeMode ? '放电' : '充电', "\u5DF2\u5B8C\u6210"),
          icon: 'success',
          duration: 1500,
          mask: true,
          success: function success() {
            // 直接在toast成功回调中跳转到结算页面
            _this21.goStep(3);
            _this21.isCharging = false;
            _this21.isStoppingCharging = false;
            // setTimeout(() => {
            // this.$store.dispatch('device/setUnpaidChargingRecord', this.chargingData);
            // console.log('充电已停止this.isChargingloadChargingRecord');
            // }, 5000);
          }
        });
      }).catch(function (error) {
        console.error('获取充电记录失败:', error);

        // 显示提示并跳转到结算页面
        uni.showToast({
          title: '充电已停止',
          icon: 'success',
          duration: 1500,
          mask: true,
          success: function success() {
            _this21.goStep(3);
            // 停止充电定时器
            _this21.clearChargingTimer();
            _this21.isStoppingCharging = false;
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
    showChargingErrorPopupFn: function showChargingErrorPopupFn(type) {
      var msg = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "";
      var btnText = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "";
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
      console.log('充电故障记录:', {
        type: type,
        msg: msg
      });
      this.stopCharging();
    },
    /**
     * 根据故障类型获取默认文案
     */
    getErrorDefaultMsg: function getErrorDefaultMsg(type) {
      var msgMap = {
        "device_error": "充电桩内部故障（错误码：8），已暂停充电，将按当前数据结算",
        "network_error": "通讯状态超时（错误码：6）",
        "charge_interrupt": "充电已中断（错误码：7）"
      };
      return msgMap[type] || "充电过程中出现异常，请检查设备后重试";
    },
    /**
     * 根据故障类型获取默认按钮文本
     */
    getErrorDefaultBtnText: function getErrorDefaultBtnText(type) {
      var btnMap = {
        "device_error": "我知道了",
        "network_error": "重试连接",
        "charge_interrupt": "确认拔枪"
      };
      return btnMap[type] || "重新充电";
    },
    formatDurationInMinutes: function formatDurationInMinutes(minutes, seconds) {
      // 确保minutes和seconds是数字类型
      var totalMinutes = Number(minutes) || 0;
      var secs = Number(seconds) || 0;

      // 计算小时、分钟和秒
      var hours = Math.floor(totalMinutes / 60);
      var mins = totalMinutes % 60;

      // 构建中文描述格式
      var timeDescription = '';
      // 只有当小时大于0时才显示小时
      if (hours > 0) {
        timeDescription += "".concat(hours, "\u5C0F\u65F6");
      }
      // 当有小时或者分钟大于0时显示分钟
      if (hours > 0 || mins > 0) {
        timeDescription += "".concat(mins, "\u5206");
      }
      // 只有当秒大于0时才显示秒
      if (secs > 0) {
        timeDescription += "".concat(secs, "\u79D2");
      }
      // 如果所有值都为0，返回默认显示
      if (timeDescription === '') {
        timeDescription = '0分钟';
      }
      return timeDescription;
    },
    // 获取微信客服二维码
    fetchWechatQrCode: function fetchWechatQrCode() {
      var _this22 = this;
      // 从store或本地存储获取用户ID
      var userInfo = this.$store.state.userInfo || uni.getStorageSync('userInfo') || {};
      var userId = userInfo.userId || userInfo.id || '';

      // 如果没有用户ID，使用默认值811
      var finalUserId = userId || '811';

      // 使用导入的接口函数获取二维码
      (0, _user.getWechatCustomerServiceQrCode)(finalUserId).then(function (res) {
        // 正确处理API返回格式: {"status":200,"msg":"...","data":"..."}
        if (res.data) {
          // 添加完整域名前缀
          _this22.wechatQrCodeUrl = "https://iems.neiic.com".concat(res.data);
        } else {
          // 失败时使用默认二维码URL
          _this22.wechatQrCodeUrl = "https://iems.neiic.com/handleWechatImageFile?userId=".concat(finalUserId);
        }
      }).catch(function (error) {
        console.error('获取微信客服二维码失败:', error);
        // 失败时使用默认二维码URL
        _this22.wechatQrCodeUrl = "/handleWechatImageFile?userId=".concat(finalUserId);
      }).finally(function () {
        console.log('微信客服二维码URL:', _this22.wechatQrCodeUrl);
      });
    },
    // 跳转到充值页面
    navigateToRecharge: function navigateToRecharge() {
      // 获取微信客服二维码
      this.fetchWechatQrCode();
      // 显示客服弹窗
      this.showCustomerServicePopup = true;
      return;
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"]))

/***/ }),

/***/ 466:
/*!**************************************************************************************************************!*\
  !*** D:/charine-pile/charging/charging-detail.vue?vue&type=style&index=0&id=63a9bd9d&lang=scss&scoped=true& ***!
  \**************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_style_index_0_id_63a9bd9d_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--8-oneOf-1-3!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./charging-detail.vue?vue&type=style&index=0&id=63a9bd9d&lang=scss&scoped=true& */ 467);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_style_index_0_id_63a9bd9d_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_style_index_0_id_63a9bd9d_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_style_index_0_id_63a9bd9d_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_style_index_0_id_63a9bd9d_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_charging_detail_vue_vue_type_style_index_0_id_63a9bd9d_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 467:
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!./node_modules/postcss-loader/src??ref--8-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/charine-pile/charging/charging-detail.vue?vue&type=style&index=0&id=63a9bd9d&lang=scss&scoped=true& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[459,"common/runtime","common/vendor","charging/common/vendor"]]]);
//# sourceMappingURL=../../.sourcemap/mp-weixin/charging/charging-detail.js.map