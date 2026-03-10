require('./common/vendor.js');(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["charging/vehicles"],{

/***/ 509:
/*!**************************************************************!*\
  !*** D:/charine-pile/main.js?{"page":"charging%2Fvehicles"} ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 26);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _vehicles = _interopRequireDefault(__webpack_require__(/*! ./charging/vehicles.vue */ 510));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_vehicles.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 510:
/*!*********************************************!*\
  !*** D:/charine-pile/charging/vehicles.vue ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _vehicles_vue_vue_type_template_id_40180687_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./vehicles.vue?vue&type=template&id=40180687&scoped=true& */ 511);
/* harmony import */ var _vehicles_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./vehicles.vue?vue&type=script&lang=js& */ 513);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _vehicles_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _vehicles_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _vehicles_vue_vue_type_style_index_0_id_40180687_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./vehicles.vue?vue&type=style&index=0&id=40180687&scoped=true&lang=scss& */ 515);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 133);

var renderjs





/* normalize component */

var component = Object(_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _vehicles_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _vehicles_vue_vue_type_template_id_40180687_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _vehicles_vue_vue_type_template_id_40180687_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "40180687",
  null,
  false,
  _vehicles_vue_vue_type_template_id_40180687_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "charging/vehicles.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 511:
/*!****************************************************************************************!*\
  !*** D:/charine-pile/charging/vehicles.vue?vue&type=template&id=40180687&scoped=true& ***!
  \****************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_template_id_40180687_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./vehicles.vue?vue&type=template&id=40180687&scoped=true& */ 512);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_template_id_40180687_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_template_id_40180687_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_template_id_40180687_scoped_true___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_template_id_40180687_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 512:
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/charine-pile/charging/vehicles.vue?vue&type=template&id=40180687&scoped=true& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
    uniPopup: function () {
      return __webpack_require__.e(/*! import() | uni_modules/uni-popup/components/uni-popup/uni-popup */ "uni_modules/uni-popup/components/uni-popup/uni-popup").then(__webpack_require__.bind(null, /*! @/uni_modules/uni-popup/components/uni-popup/uni-popup.vue */ 724))
    },
    uniDatetimePicker: function () {
      return Promise.all(/*! import() | uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker")]).then(__webpack_require__.bind(null, /*! @/uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker.vue */ 731))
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
  var g0 = !_vm.showAddForm ? _vm.vehicles.length : null
  var l0 =
    !_vm.showAddForm && g0 > 0
      ? _vm.__map(_vm.vehicles, function (vehicle, __i0__) {
          var $orig = _vm.__get_orig(vehicle)
          var m0 = _vm.getVehicleUseIcon(vehicle)
          var m1 = !vehicle.showCarNumber
            ? _vm.formatCarNumber(vehicle.carNumber)
            : null
          return {
            $orig: $orig,
            m0: m0,
            m1: m1,
          }
        })
      : null
  var g1 =
    _vm.showAddForm && _vm.fullCarNumber ? _vm.fullCarNumber.length : null
  var g2 = _vm.popularBrands.length
  var g3 = _vm.filteredBrands.length === 0 && _vm.brandSearchText
  var g4 = _vm.showCertification
    ? _vm.certificationForm.plateNumber.charAt(0) || ""
    : null
  var g5 = _vm.showCertification ? new Date().toISOString().split("T") : null
  if (!_vm._isMounted) {
    _vm.e0 = function ($event) {
      _vm.showAddForm = true
    }
    _vm.e1 = function ($event) {
      _vm.showCertification = false
    }
  }
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        g0: g0,
        l0: l0,
        g1: g1,
        g2: g2,
        g3: g3,
        g4: g4,
        g5: g5,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 513:
/*!**********************************************************************!*\
  !*** D:/charine-pile/charging/vehicles.vue?vue&type=script&lang=js& ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./vehicles.vue?vue&type=script&lang=js& */ 514);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 514:
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/charine-pile/charging/vehicles.vue?vue&type=script&lang=js& ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
var _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ 32));
var _defineProperty2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/defineProperty */ 11));
var _charging = __webpack_require__(/*! @/api/charging */ 465);
var _vuex = __webpack_require__(/*! vuex */ 74);
var _methods;
function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }
function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { (0, _defineProperty2.default)(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }
var customNavBar = function customNavBar() {
  __webpack_require__.e(/*! require.ensure | charging/components/custom-nav-bar */ "charging/components/custom-nav-bar").then((function () {
    return resolve(__webpack_require__(/*! @/charging/components/custom-nav-bar.vue */ 710));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var uniIcons = function uniIcons() {
  Promise.all(/*! require.ensure | uni_modules/uni-icons/components/uni-icons/uni-icons */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uni-icons/components/uni-icons/uni-icons")]).then((function () {
    return resolve(__webpack_require__(/*! @/uni_modules/uni-icons/components/uni-icons/uni-icons.vue */ 702));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var uniPopup = function uniPopup() {
  __webpack_require__.e(/*! require.ensure | uni_modules/uni-popup/components/uni-popup/uni-popup */ "uni_modules/uni-popup/components/uni-popup/uni-popup").then((function () {
    return resolve(__webpack_require__(/*! @/uni_modules/uni-popup/components/uni-popup/uni-popup.vue */ 724));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var uniDateTimePicker = function uniDateTimePicker() {
  Promise.all(/*! require.ensure | uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker")]).then((function () {
    return resolve(__webpack_require__(/*! @/uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker.vue */ 731));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var carPlateEdit = function carPlateEdit() {
  __webpack_require__.e(/*! require.ensure | charging/components/car-plate-edit */ "charging/components/car-plate-edit").then((function () {
    return resolve(__webpack_require__(/*! @/charging/components/car-plate-edit.vue */ 742));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var _default = {
  components: {
    customNavBar: customNavBar,
    uniIcons: uniIcons,
    uniPopup: uniPopup,
    uniDateTimePicker: uniDateTimePicker,
    carPlateEdit: carPlateEdit
  },
  data: function data() {
    return {
      // 省份列表
      provinceList: ['京', '津', '渝', '沪', '冀', '晋', '辽', '吉', '黑', '苏', '浙', '皖', '闽', '赣', '鲁', '豫', '鄂', '湘', '粤', '琼', '川', '贵', '云', '陕', '甘', '青', '蒙', '桂', '宁', '新', '藏', '使', '领', '警', '学', '港', '澳'],
      plateNumber: ['', '', '', '', '', '', ''],
      //需要设置的默认车牌
      plate: '',
      //输入的车牌
      selectedProvince: '',
      // 选中的省份
      carNumberInput: '',
      // 车牌输入真实值（省份后部分）
      carSegments: [],
      // 车牌分段展示（后7位）
      inputFocused: false,
      // 输入框是否聚焦
      focusIndex: 0,
      // 当前聚焦的分段索引
      carNumberError: '',
      // 车牌错误提示
      maxCarLength: 8,
      // 最大车牌长度（新能源）
      isDefault: false,
      // 是否设为默认
      selectedUse: '',
      // 选中的车辆用途
      isSaving: false,
      // 保存中状态
      submitLock: false,
      // 防重复提交锁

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
      certCarSegments: [],
      // 是否显示添加车辆表单（默认不显示，先展示车辆列表）
      loading: false,
      // 加载状态
      editingVehicle: null,
      // 当前正在编辑的车辆

      // 车辆用途选项
      useOptions: [{
        name: "私家车",
        value: 0,
        icon: "/static/private-car.png"
      }, {
        name: "网约车",
        value: 1,
        icon: "/static/online-car.png"
      }, {
        name: "出租车",
        value: 2,
        icon: "/static/taxi-car.png"
      }, {
        name: "物流/商用车",
        value: 3,
        icon: "/static/logistics-car.png"
      }],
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
      vehicleModels: []
    };
  },
  computed: _objectSpread(_objectSpread({}, (0, _vuex.mapState)(['userInfo'])), {}, {
    // 完整车牌号
    fullCarNumber: function fullCarNumber() {
      return "".concat(this.selectedProvince || '').concat(this.carNumberInput || '');
    },
    // 车牌类型提示
    carTypeTip: function carTypeTip() {
      return this.carNumberInput.length <= 6 ? '普通车牌（7位）' : '新能源车牌（8位）';
    },
    // 是否可提交
    canSave: function canSave() {
      var isLengthValid = [6, 7].includes(this.carNumberInput.length);
      return typeof this.selectedUse === 'number' && !!this.selectedProvince && isLengthValid && this.validateCarNumber() && !!this.selectedBrand && !!this.selectedModel;
    },
    // 过滤后的品牌列表
    filteredBrands: function filteredBrands() {
      var _this = this;
      // 确保vehicleBrands是数组
      var brands = Array.isArray(this.vehicleBrands) ? this.vehicleBrands : [];
      if (!this.brandSearchText) {
        return brands;
      }
      return brands.filter(function (brand) {
        return brand.toLowerCase().includes(_this.brandSearchText.toLowerCase());
      });
    },
    // 过滤后的车型列表
    filteredModels: function filteredModels() {
      var _this2 = this;
      // 确保vehicleModels是数组
      var models = Array.isArray(this.vehicleModels) ? this.vehicleModels : [];
      if (!this.modelSearchText) {
        return models;
      }
      return models.filter(function (model) {
        return model.toLowerCase().includes(_this2.modelSearchText.toLowerCase());
      });
    },
    // 按字母分组的品牌
    groupedBrands: function groupedBrands() {
      var groups = {};
      // 确保filteredBrands是数组再进行forEach操作
      var brandsArray = Array.isArray(this.filteredBrands) ? this.filteredBrands : [];
      brandsArray.forEach(function (brand) {
        var firstChar = brand.charAt(0).toUpperCase();
        if (!groups[firstChar]) {
          groups[firstChar] = [];
        }
        groups[firstChar].push(brand);
      });
      // 转换为数组并排序
      return Object.keys(groups).sort().map(function (letter) {
        return {
          letter: letter,
          brands: groups[letter]
        };
      });
    },
    // 控制显示数字键盘
    showNumbers: function showNumbers() {
      // 第一位只能输入字母，其他位置可以输入数字
      return this.focusIndex > 0;
    },
    // 控制显示字母键盘
    showLetters: function showLetters() {
      // 第一位必须是字母
      // 中间位可以是字母
      // 如果是新能源车牌最后一位(D/F)，则不显示字母键盘
      return this.focusIndex < 6 || this.focusIndex === 6 && this.carNumberInput.length < 7;
    },
    // 控制显示新能源专用字符(D/F)
    showEnergyChars: function showEnergyChars() {
      // 只有在输入第7位（新能源车牌）时显示
      return this.focusIndex === 6 && this.carNumberInput.length >= 7;
    },
    // 控制显示特殊字符（学、警、港、澳、领）
    showSpecialChars: function showSpecialChars() {
      // 只有在输入第2位（省份后面）时显示特殊字符
      return this.focusIndex === 1;
    }
  }),
  watch: {
    // 监听输入值，拆分成分段展示 + 自动跳位
    carNumberInput: {
      immediate: true,
      handler: function handler(val) {
        this.splitCarSegments(val);
        this.validateCarNumber();
      }
    },
    // 省份选中后自动更新校验并聚焦第一个输入位
    selectedProvince: function selectedProvince() {
      this.validateCarNumber();
      if (this.selectedProvince) {
        this.focusCarInput(0);
      }
    },
    // 监听选择的车辆变化，自动填充认证表单
    selectedVehicle: function selectedVehicle(newVal) {
      if (newVal) {
        this.certificationForm.plateNumber = newVal.carNumber;
        this.formatCertCarNumber(newVal.carNumber);
      }
    },
    // 监听认证表单的注册日期变化，同步更新临时日期变量
    'certificationForm.registerDate': function certificationFormRegisterDate(newVal) {
      this.tempRegisterDate = newVal;
    }
  },
  // 页面加载时
  onLoad: function onLoad(options) {
    // 初始化分段数组
    this.splitCarSegments('');
    // 获取车辆列表
    this.getVehiclesList();
    // 预先加载车辆品牌数据
    this.getVehicleBrandsList();
  },
  // 页面显示时
  onShow: function onShow() {
    // 页面每次显示时，只有在没有车辆数据的情况下才重新获取车辆列表
    if (this.vehicles.length === 0) {
      this.getVehiclesList();
    }
  },
  methods: (_methods = {
    // 返回上一页
    handleBack: function handleBack() {
      uni.navigateBack({
        delta: 1
      });
    },
    listenPlateChange: function listenPlateChange(value) {
      var fullPlate = value.join('');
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
    toggleDefault: function toggleDefault() {
      // 移除振动反馈避免抖动
      // uni.vibrateShort({ type: 'light' });
      this.isDefault = !this.isDefault;
    },
    // 打开省份选择弹窗
    openProvincePicker: function openProvincePicker() {
      this.$refs.provincePopup.open();
      uni.vibrateShort({
        type: 'light'
      });
    },
    // 关闭省份选择弹窗
    closeProvincePicker: function closeProvincePicker() {
      this.$refs.provincePopup.close();
    },
    // 选择省份
    selectProvince: function selectProvince(prov) {
      this.selectedProvince = prov;
      this.closeProvincePicker();
      // 选完省份自动聚焦第一个输入位
      this.focusCarInput(0);
      uni.vibrateShort({
        type: 'light'
      });
    },
    // 打开日期选择器，初始化临时日期变量
    openDatePicker: function openDatePicker() {
      console.log('openDatePicker called');
      // 初始化临时日期为当前表单值
      this.tempRegisterDate = this.certificationForm.registerDate;
      this.showDatePicker = true;
      console.log('showDatePicker set to:', this.showDatePicker);
    },
    // 日期选择确认
    confirmDate: function confirmDate() {
      this.certificationForm.registerDate = this.tempRegisterDate;
      this.showDatePicker = false;
    },
    // 取消日期选择，不修改表单值
    cancelDate: function cancelDate() {
      this.showDatePicker = false;
    },
    // 聚焦指定位置的输入框（核心方法）
    focusCarInput: function focusCarInput() {
      var index = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      if (!this.selectedProvince) {
        this.openProvincePicker();
        return;
      }

      // 边界处理：最大索引为6（0-6共7位）
      var targetIndex = Math.max(0, Math.min(6, index));
      this.focusIndex = targetIndex;
      this.inputFocused = true;

      // 直接管理焦点状态，不聚焦隐藏输入框，避免唤起系统键盘
      // 自定义键盘的输入通过handleKeyClick方法直接处理
    },
    // 拆分车牌为分段展示
    splitCarSegments: function splitCarSegments(val) {
      var segments = Array(7).fill('');
      if (val) {
        val.split('').forEach(function (char, index) {
          if (index < 7) {
            segments[index] = char;
          }
        });
      }
      this.carSegments = segments;
    },
    // 智能分段验证（根据位置验证）
    validateCarSegment: function validateCarSegment(value) {
      // 不进行分段验证，直接清空错误信息
      this.carNumberError = '';
      return '';
    },
    // 处理键盘按键（退格反向跳转）
    handleKeyDown: function handleKeyDown(e) {},
    // 处理车牌输入（核心：自动跳位+智能验证）
    handleCarInput: function handleCarInput(e) {
      var _this3 = this;
      var value = e.detail.value.toUpperCase();

      // 严格过滤：仅保留字母和数字
      value = value.replace(/[^A-Z0-9]/g, '');

      // 限制长度
      if (value.length > 7) {
        value = value.slice(0, 7);
      }

      // 智能输入验证
      var error = this.validateCarSegment(value);
      if (error) {
        this.carNumberError = error;
        // 保留有效输入
        value = value.slice(0, -1);
      } else {
        this.carNumberError = '';
      }

      // 计算输入前后的长度变化
      var prevLength = this.carNumberInput.length;
      var currLength = value.length;

      // 输入新增字符：自动跳转到下一位
      if (currLength > prevLength && currLength <= 7) {
        var nextIndex = currLength; // 新长度即为下一个索引
        // 未到最后一位时自动跳转
        if (nextIndex < 7) {
          this.focusIndex = nextIndex;
          // 保持输入框聚焦并定位光标
          this.$nextTick(function () {
            var inputRef = _this3.$refs.carInput;
            if (inputRef) {}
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
    handleInputBlur: function handleInputBlur() {
      this.inputFocused = false;
      this.validateCarNumber();
    },
    // 输入完成（点击完成按钮）
    handleInputConfirm: function handleInputConfirm() {
      this.inputFocused = false;
      this.validateCarNumber();
    },
    // 处理自定义键盘按键点击
    handleKeyClick: function handleKeyClick(key) {
      var _this4 = this;
      if (!this.selectedProvince) {
        this.openProvincePicker();
        return;
      }

      // 移除振动反馈避免抖动
      // uni.vibrateShort({ type: 'light' });

      if (key === 'delete') {
        // 处理删除键
        if (this.carNumberInput.length > 0) {
          var newValue = this.carNumberInput.slice(0, -1);
          this.carNumberInput = newValue;
          // 使用$nextTick确保DOM更新后再更新焦点位置
          this.$nextTick(function () {
            _this4.focusIndex = Math.max(0, _this4.carNumberInput.length);
            _this4.inputFocused = true;
          });
        }
      } else {
        // 根据当前焦点位置验证输入
        var isValid = false;

        // 第1位：省份简称已通过弹窗选择，这里从第2位开始验证
        // 第2位：只能是字母
        if (this.focusIndex === 0) {
          var letterRegex = /^[A-Z]$/;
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
          var specialChars = ['学', '警', '港', '澳', '领'];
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
          this.$nextTick(function () {
            var currLength = _this4.carNumberInput.length;
            // 根据车牌类型设置下一个焦点位置
            if (currLength < 7 || currLength === 7 && /[DF]$/.test(_this4.carNumberInput)) {
              _this4.focusIndex = currLength;
              _this4.inputFocused = true;
            } else if (currLength >= 7) {
              // 常规车牌输满7位或新能源车牌输满8位自动失焦
              _this4.inputFocused = false;
            }
          });
          this.validateCarNumber();
        }
      }
    },
    // 车牌格式校验
    validateCarNumber: function validateCarNumber() {
      this.carNumberError = '';
      var selectedProvince = this.selectedProvince,
        carNumberInput = this.carNumberInput,
        fullCarNumber = this.fullCarNumber;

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
      var provinceRegex = /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼港澳使领馆警学]{1}/;
      var letterRegex = /[A-Z]{1}/;
      var numLetterRegex = /[A-Z0-9]{5,6}/;
      var provincePart = fullCarNumber.substring(0, 1);
      var letterPart = fullCarNumber.substring(1, 2);
      var restPart = fullCarNumber.substring(2);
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
        var energyRegex = /[DFdf]{1}$/; // 新能源车牌最后一位为D/F
        if (!energyRegex.test(carNumberInput)) {
          this.carNumberError = "新能源车牌最后一位需为D/F";
          return false;
        }
      }
      return true;
    },
    // 选择车辆用途
    selectUse: function selectUse(value) {
      if (this.selectedUse === value) return;
      this.selectedUse = value;
      // 移除振动反馈避免抖动
      // uni.vibrateShort({ type: 'light' });
      this.closeKeyboard();
    },
    // 关闭自定义键盘
    closeKeyboard: function closeKeyboard() {
      this.inputFocused = false;
    },
    // 根据车辆用途获取对应的图标
    getVehicleUseIcon: function getVehicleUseIcon(vehicle) {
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
    formatCarNumber: function formatCarNumber(carNumber) {
      if (!carNumber || carNumber.length < 3) {
        return carNumber;
      }
      // 保留前两位和最后两位，中间用星号替换
      var firstTwo = carNumber.slice(0, 2);
      var lastTwo = carNumber.slice(-2);
      var middleLength = carNumber.length - 4;
      var middleStars = '*'.repeat(middleLength);
      return firstTwo + middleStars + lastTwo;
    },
    // 切换车牌号显示状态
    toggleCarNumber: function toggleCarNumber(vehicle) {
      vehicle.showCarNumber = !vehicle.showCarNumber;
    },
    // 获取车辆品牌列表
    getVehicleBrandsList: function getVehicleBrandsList() {
      var _this5 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee() {
        var res;
        return _regenerator.default.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                _context.prev = 0;
                _context.next = 3;
                return (0, _charging.getVehicleBrands)();
              case 3:
                res = _context.sent;
                if (res.status === 200) {
                  // 确保vehicleBrands始终是一个数组
                  _this5.vehicleBrands = Array.isArray(res.data) ? res.data : [];
                } else {
                  uni.showToast({
                    title: res.msg || "获取车辆品牌列表失败",
                    icon: "none",
                    duration: 2000
                  });
                  _this5.vehicleBrands = [];
                }
                _context.next = 12;
                break;
              case 7:
                _context.prev = 7;
                _context.t0 = _context["catch"](0);
                console.error('获取车辆品牌列表失败:', _context.t0);
                uni.showToast({
                  title: "网络异常，请稍后再试",
                  icon: "none",
                  duration: 2000
                });
                _this5.vehicleBrands = [];
              case 12:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, null, [[0, 7]]);
      }))();
    },
    // 打开品牌选择弹窗
    openBrandPicker: function openBrandPicker() {
      var _this6 = this;
      // 如果品牌列表为空，先获取品牌列表并显示加载提示
      if (this.vehicleBrands.length === 0) {
        uni.showLoading({
          title: '加载品牌列表中...'
        });
        this.getVehicleBrandsList().then(function () {
          uni.hideLoading();
          _this6.$refs.brandPopup.open();
        }).catch(function () {
          uni.hideLoading();
        });
      } else {
        this.$refs.brandPopup.open();
      }
    },
    // 关闭品牌选择弹窗
    closeBrandPicker: function closeBrandPicker() {
      this.$refs.brandPopup.close();
    },
    // 选择品牌
    selectBrand: function selectBrand(brand) {
      this.selectedBrand = brand;
      // TODO: 获取车系列表
      // this.getVehicleSeries(brand);
      this.closeBrandPicker();
    },
    // 滚动到指定字母
    scrollToLetter: function scrollToLetter(letter) {
      var _this7 = this;
      // 使用uni-app原生API获取元素位置
      uni.createSelectorQuery().in(this).select("#letter-".concat(letter)).boundingClientRect().exec(function (rects) {
        if (rects && rects[0]) {
          var rect = rects[0];
          // 设置滚动位置
          _this7.scrollTop = _this7.scrollTop + rect.top - 100;
        }
      });
    },
    // 获取车系列表
    getVehicleSeries: function getVehicleSeries(brand) {
      var _this8 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee2() {
        return _regenerator.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                try {
                  // TODO: 实现获取车系的API调用
                  // const res = await getVehicleSeries(brand);
                  // this.vehicleSeries = res.data || [];
                  // 模拟车系数据
                  _this8.vehicleSeries = ['系列1', '系列2', '系列3', '系列4', '系列5'];
                } catch (e) {
                  console.error('获取车系列表失败:', e);
                  uni.showToast({
                    title: "获取车系失败",
                    icon: "none",
                    duration: 2000
                  });
                }
              case 1:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2);
      }))();
    },
    // 选择车系
    selectSeries: function selectSeries(series) {
      this.selectedSeries = series;
      // TODO: 获取车型列表
      // this.getVehicleModels(brand, series);
    },
    // 获取车型列表
    getVehicleModels: function getVehicleModels(brand, series) {
      var _this9 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee3() {
        return _regenerator.default.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                try {
                  // TODO: 实现获取车型的API调用
                  // const res = await getVehicleModels(brand, series);
                  // this.vehicleModels = res.data || [];
                  // 模拟车型数据
                  _this9.vehicleModels = ['车型1', '车型2', '车型3', '车型4', '车型5'];
                } catch (e) {
                  console.error('获取车型列表失败:', e);
                  uni.showToast({
                    title: "获取车型失败",
                    icon: "none",
                    duration: 2000
                  });
                }
              case 1:
              case "end":
                return _context3.stop();
            }
          }
        }, _callee3);
      }))();
    },
    // 获取车辆列表
    getVehiclesList: function getVehiclesList() {
      var _this10 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee4() {
        var res;
        return _regenerator.default.wrap(function _callee4$(_context4) {
          while (1) {
            switch (_context4.prev = _context4.next) {
              case 0:
                _this10.loading = true;
                _context4.prev = 1;
                _context4.next = 4;
                return (0, _charging.getUserVehicles)(_this10.userInfo.userId || 0);
              case 4:
                res = _context4.sent;
                // 使用用户真实ID
                console.log('获取车辆列表响应:', res);
                if (res.status === 200) {
                  // 适配接口返回格式
                  _this10.vehicles = res.data.map(function (item) {
                    return {
                      id: item.id,
                      carNumber: item.plateNumber,
                      plateNumber: item.plateNumber,
                      // 保留原始车牌号字段，用于接口调用
                      showCarNumber: false,
                      // 默认隐藏部分车牌号
                      brandName: item.brandName,
                      modelName: item.modelName,
                      carType: item.carType,
                      batteryCapacity: item.batteryCapacity,
                      vin: item.vin,
                      vehicleUse: item.vehicleUse || '',
                      // 车辆用途
                      isDefault: item.isDefault || false,
                      // 使用接口返回的默认状态
                      userId: item.userId || 2,
                      // 保留用户ID字段，用于接口调用
                      createTime: item.createTime,
                      updateTime: item.updateTime
                    };
                  }).sort(function (a, b) {
                    // 按创建时间升序排序，后添加的排在后面
                    if (a.createTime && b.createTime) {
                      return new Date(a.createTime) - new Date(b.createTime);
                    }
                    // 如果没有创建时间，按ID升序排序
                    return a.id - b.id;
                  }) || [];
                } else if (res.status === 500) {
                  // 没有配置汽车信息
                  _this10.vehicles = [];
                } else {
                  uni.showToast({
                    title: res.msg || "获取车辆列表失败",
                    icon: "none",
                    duration: 2000
                  });
                  _this10.vehicles = [];
                }
                _context4.next = 14;
                break;
              case 9:
                _context4.prev = 9;
                _context4.t0 = _context4["catch"](1);
                console.error('获取车辆列表失败:', _context4.t0);
                uni.showToast({
                  title: "网络异常，请稍后再试",
                  icon: "none",
                  duration: 2000
                });
                _this10.vehicles = [];
              case 14:
                _context4.prev = 14;
                _this10.loading = false;
                return _context4.finish(14);
              case 17:
              case "end":
                return _context4.stop();
            }
          }
        }, _callee4, null, [[1, 9, 14, 17]]);
      }))();
    },
    // 重置表单
    resetForm: function resetForm() {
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
    handleSave: function handleSave() {
      var _this11 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee5() {
        var vehicleParams, res, successMsg, params;
        return _regenerator.default.wrap(function _callee5$(_context5) {
          while (1) {
            switch (_context5.prev = _context5.next) {
              case 0:
                if (!(_this11.submitLock || _this11.isSaving)) {
                  _context5.next = 2;
                  break;
                }
                return _context5.abrupt("return");
              case 2:
                if (_this11.validateCarNumber()) {
                  _context5.next = 4;
                  break;
                }
                return _context5.abrupt("return");
              case 4:
                if (!(typeof _this11.selectedUse !== 'number')) {
                  _context5.next = 7;
                  break;
                }
                uni.showToast({
                  title: "请选择车辆用途",
                  icon: "none",
                  duration: 2000,
                  image: "/static/icons/error.png"
                });
                return _context5.abrupt("return");
              case 7:
                if (_this11.selectedBrand) {
                  _context5.next = 10;
                  break;
                }
                uni.showToast({
                  title: "请选择车辆品牌",
                  icon: "none",
                  duration: 2000,
                  image: "/static/icons/error.png"
                });
                return _context5.abrupt("return");
              case 10:
                if (_this11.selectedModel) {
                  _context5.next = 13;
                  break;
                }
                uni.showToast({
                  title: "请选择车辆型号",
                  icon: "none",
                  duration: 2000,
                  image: "/static/icons/error.png"
                });
                return _context5.abrupt("return");
              case 13:
                _this11.submitLock = true;
                _this11.isSaving = true;
                _context5.prev = 15;
                // 构造参数
                vehicleParams = {
                  userId: _this11.userInfo.userId || 0,
                  // 用户ID
                  plateNumber: _this11.fullCarNumber,
                  // 车牌号
                  brandName: _this11.selectedBrand,
                  // 车品牌名
                  modelName: _this11.selectedModel,
                  // 车辆型号
                  carType: _this11.selectedUse,
                  // 车辆用途，0-私家车，1-网约车，2-出租车，3-物流/商用车
                  batteryCapacity: 0,
                  // 电池度数，暂时为0
                  vin: "",
                  // 车辆识别码，暂时为空
                  isDefault: _this11.isDefault ? 1 : 0 // 是否设为默认车辆，1为默认，0为非默认
                };

                if (_this11.editingVehicle) {
                  // 编辑操作 - 使用同一个InsertUserVehicles接口，需要包含车辆ID
                  params = [_objectSpread(_objectSpread({}, vehicleParams), {}, {
                    id: _this11.editingVehicle.id // 车辆ID
                  })];

                  successMsg = "车辆信息更新成功";
                } else {
                  // 添加操作
                  params = [vehicleParams];
                  successMsg = "车辆绑定成功";
                }

                // 调用接口
                _context5.next = 20;
                return (0, _charging.bindVehicle)(params);
              case 20:
                res = _context5.sent;
                if (res.status === 200) {
                  uni.showToast({
                    title: successMsg,
                    icon: "success",
                    duration: 2000
                  });
                  // 更新成功后，重新获取车辆列表
                  _this11.getVehiclesList();
                  // 清空表单
                  _this11.resetForm();
                  // 隐藏表单，显示车辆列表
                  _this11.showAddForm = false;
                } else {
                  uni.showToast({
                    title: res.data.msg || (_this11.editingVehicle ? "更新失败" : "绑定失败"),
                    icon: "none",
                    duration: 2000,
                    image: "/static/icons/error.png"
                  });
                }
                _context5.next = 28;
                break;
              case 24:
                _context5.prev = 24;
                _context5.t0 = _context5["catch"](15);
                console.error('绑定失败:', _context5.t0);
                uni.showToast({
                  title: "网络异常，请稍后再试",
                  icon: "none",
                  duration: 2000,
                  image: "/static/icons/error.png"
                });
              case 28:
                _context5.prev = 28;
                _this11.isSaving = false;
                _this11.submitLock = false;
                return _context5.finish(28);
              case 32:
              case "end":
                return _context5.stop();
            }
          }
        }, _callee5, null, [[15, 24, 28, 32]]);
      }))();
    },
    // 验证车辆
    verifyVehicle: function verifyVehicle(vehicle) {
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
    formatCertCarNumber: function formatCertCarNumber(plateNumber) {
      if (!plateNumber) {
        this.certCarSegments = Array(7).fill('');
        return;
      }

      // 去掉省份后的部分
      var numberPart = plateNumber.substring(1);
      var segments = Array(7).fill('');
      if (numberPart) {
        numberPart.split('').forEach(function (char, index) {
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
    deleteVehicle: function deleteVehicle(vehicle) {
      var _this12 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee7() {
        return _regenerator.default.wrap(function _callee7$(_context7) {
          while (1) {
            switch (_context7.prev = _context7.next) {
              case 0:
                uni.showModal({
                  title: "确认删除",
                  content: "\u786E\u5B9A\u8981\u5220\u9664\u8F66\u8F86".concat(vehicle.carNumber, "\u5417\uFF1F"),
                  success: function () {
                    var _success = (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee6(res) {
                      var params, _res;
                      return _regenerator.default.wrap(function _callee6$(_context6) {
                        while (1) {
                          switch (_context6.prev = _context6.next) {
                            case 0:
                              if (!res.confirm) {
                                _context6.next = 13;
                                break;
                              }
                              _context6.prev = 1;
                              // 构造删除请求参数
                              params = [{
                                id: vehicle.id // 车辆ID
                              }]; // 调用删除车辆接口
                              _context6.next = 5;
                              return (0, _charging.deleteVehicle)(params);
                            case 5:
                              _res = _context6.sent;
                              if (_res.status === 200) {
                                uni.showToast({
                                  title: _res.msg || "删除成功",
                                  icon: "success",
                                  duration: 2000
                                });

                                // 删除成功后，重新获取车辆列表
                                _this12.getVehiclesList();
                              } else {
                                uni.showToast({
                                  title: _res.msg || "删除失败",
                                  icon: "none",
                                  duration: 2000,
                                  image: "/static/icons/error.png"
                                });
                              }
                              _context6.next = 13;
                              break;
                            case 9:
                              _context6.prev = 9;
                              _context6.t0 = _context6["catch"](1);
                              console.error('删除车辆失败:', _context6.t0);
                              uni.showToast({
                                title: "网络异常，请稍后再试",
                                icon: "none",
                                duration: 2000,
                                image: "/static/icons/error.png"
                              });
                            case 13:
                            case "end":
                              return _context6.stop();
                          }
                        }
                      }, _callee6, null, [[1, 9]]);
                    }));
                    function success(_x) {
                      return _success.apply(this, arguments);
                    }
                    return success;
                  }()
                });
              case 1:
              case "end":
                return _context7.stop();
            }
          }
        }, _callee7);
      }))();
    },
    // 显示车辆选项
    showVehicleOptions: function showVehicleOptions(vehicle) {
      var _this13 = this;
      // 这里可以实现显示车辆更多选项的逻辑
      uni.showActionSheet({
        itemList: ['设为默认', '修改信息', '删除车辆'],
        success: function success(res) {
          switch (res.tapIndex) {
            case 0:
              _this13.setDefaultVehicle(vehicle);
              break;
            case 1:
              _this13.editVehicle(vehicle);
              break;
            case 2:
              _this13.deleteVehicle(vehicle);
              break;
          }
        }
      });
    },
    // 滚动到表单区域
    scrollToForm: function scrollToForm() {
      // 滚动到表单区域
      uni.createSelectorQuery().in(this).select('.cert-form').boundingClientRect(function (rect) {
        if (rect) {
          uni.pageScrollTo({
            scrollTop: rect.top + 100,
            duration: 300
          });
        }
      }).exec();
    },
    // 提交车辆认证
    submitCertification: function submitCertification() {
      var _this14 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee8() {
        var vehicleData, res, vehicleIndex;
        return _regenerator.default.wrap(function _callee8$(_context8) {
          while (1) {
            switch (_context8.prev = _context8.next) {
              case 0:
                if (_this14.certificationForm.vin) {
                  _context8.next = 3;
                  break;
                }
                uni.showToast({
                  title: '请填写车辆VIN码',
                  icon: 'none',
                  duration: 2000
                });
                return _context8.abrupt("return");
              case 3:
                if (!(_this14.certificationForm.vin.length !== 17)) {
                  _context8.next = 6;
                  break;
                }
                uni.showToast({
                  title: 'VIN码必须为17位',
                  icon: 'none',
                  duration: 2000
                });
                return _context8.abrupt("return");
              case 6:
                _context8.prev = 6;
                _this14.isSaving = true;

                // 构造请求数据
                vehicleData = _objectSpread({
                  id: _this14.selectedVehicle.id,
                  // 车辆信息ID（修改时需要）
                  userId: _this14.selectedVehicle.userId || 2,
                  // 用户ID
                  plateNumber: _this14.selectedVehicle.plateNumber,
                  // 车牌号
                  brandName: _this14.selectedVehicle.brandName || '',
                  // 车品牌名
                  modelName: _this14.selectedVehicle.modelName || '',
                  // 车辆型号
                  carType: _this14.selectedVehicle.carType || 0,
                  // 新能源类型
                  batteryCapacity: _this14.selectedVehicle.batteryCapacity || 0,
                  // 电池度数
                  vin: _this14.certificationForm.vin,
                  // 车辆识别码
                  isDefault: _this14.selectedVehicle.isDefault ? 1 : 0
                }, _this14.certificationForm.registerDate && {
                  registerDate: _this14.certificationForm.registerDate
                }); // 调用绑定车辆接口
                _context8.next = 11;
                return (0, _charging.bindVehicle)([vehicleData]);
              case 11:
                res = _context8.sent;
                if (res.status === 200) {
                  uni.showToast({
                    title: res.msg || '认证成功',
                    icon: 'success',
                    duration: 2000
                  });

                  // 更新本地车辆数据
                  vehicleIndex = _this14.vehicles.findIndex(function (v) {
                    return v.id === _this14.selectedVehicle.id;
                  });
                  if (vehicleIndex !== -1) {
                    _this14.vehicles[vehicleIndex].vin = _this14.certificationForm.vin;
                  }

                  // 关闭认证界面
                  setTimeout(function () {
                    _this14.showCertification = false;
                    // 重新获取车辆列表，确保数据最新
                    _this14.getVehiclesList();
                  }, 1000);
                } else {
                  uni.showToast({
                    title: res.msg || '认证失败',
                    icon: 'none',
                    duration: 2000
                  });
                }
                _context8.next = 19;
                break;
              case 15:
                _context8.prev = 15;
                _context8.t0 = _context8["catch"](6);
                console.error('车辆认证失败:', _context8.t0);
                uni.showToast({
                  title: '网络异常，请稍后重试',
                  icon: 'none',
                  duration: 2000
                });
              case 19:
                _context8.prev = 19;
                _this14.isSaving = false;
                return _context8.finish(19);
              case 22:
              case "end":
                return _context8.stop();
            }
          }
        }, _callee8, null, [[6, 15, 19, 22]]);
      }))();
    },
    // 设为默认车辆
    setDefaultVehicle: function setDefaultVehicle(vehicle) {
      var _this15 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee9() {
        var data, res;
        return _regenerator.default.wrap(function _callee9$(_context9) {
          while (1) {
            switch (_context9.prev = _context9.next) {
              case 0:
                // 构造请求数据，传递所有必要的参数
                data = [{
                  id: vehicle.id,
                  // 车辆信息ID
                  userId: vehicle.userId || 2,
                  // 用户ID
                  plateNumber: vehicle.plateNumber,
                  // 车牌号
                  brandName: vehicle.brandName,
                  // 车品牌名
                  modelName: vehicle.modelName,
                  // 车辆型号
                  carType: vehicle.carType,
                  // 新能源类型 0-纯电 1-插混/增程
                  batteryCapacity: vehicle.batteryCapacity,
                  // 电池度数
                  vin: vehicle.vin,
                  // 车辆识别码
                  isDefault: 1 // 设为默认车辆，1为默认，0为非默认
                }];
                _context9.prev = 1;
                _context9.next = 4;
                return (0, _charging.bindVehicle)(data);
              case 4:
                res = _context9.sent;
                if (res.status === 200) {
                  uni.showToast({
                    title: res.msg || "设为默认车辆成功",
                    icon: "success",
                    duration: 2000
                  });

                  // 更新本地车辆列表，将当前车辆设为默认，其他车辆设为非默认
                  _this15.vehicles.forEach(function (v) {
                    v.isDefault = v.id === vehicle.id ? 1 : 0;
                  });
                } else {
                  uni.showToast({
                    title: res.msg || "设为默认车辆失败",
                    icon: "none",
                    duration: 2000
                  });
                }
                _context9.next = 12;
                break;
              case 8:
                _context9.prev = 8;
                _context9.t0 = _context9["catch"](1);
                console.error("设为默认车辆失败:", _context9.t0);
                uni.showToast({
                  title: "网络异常，设为默认车辆失败",
                  icon: "none",
                  duration: 2000
                });
              case 12:
              case "end":
                return _context9.stop();
            }
          }
        }, _callee9, null, [[1, 8]]);
      }))();
    },
    // 编辑车辆信息
    editVehicle: function editVehicle(vehicle) {
      this.editingVehicle = vehicle;
      // 填充表单数据
      if (vehicle && vehicle.plateNumber) {
        var fullPlate = vehicle.plateNumber;

        // 将车牌号转换为数组格式，用于car-plate-edit组件
        var plateArray = fullPlate.split('');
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
    uploadLicense: function uploadLicense() {
      var _this16 = this;
      // 调用系统相机/相册选择图片
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['camera', 'album'],
        success: function success(res) {
          var tempFilePaths = res.tempFilePaths;

          // 模拟行驶证识别（实际项目中会调用OCR接口）
          uni.showLoading({
            title: '识别行驶证信息...'
          });

          // 模拟识别延迟
          setTimeout(function () {
            uni.hideLoading();

            // 模拟识别结果（实际项目中从OCR接口获取）
            var ocrResult = {
              plateNumber: '京A12345',
              vin: 'LBVFP19038S000001',
              registerDate: '2023-01-01'
            };

            // 填充到表单
            _this16.certificationForm.plateNumber = ocrResult.plateNumber;
            _this16.certificationForm.vin = ocrResult.vin;
            _this16.certificationForm.registerDate = ocrResult.registerDate;

            // 更新车牌号分段显示
            _this16.formatCertCarNumber(ocrResult.plateNumber);
            uni.showToast({
              title: '识别成功',
              icon: 'success'
            });
          }, 1500);
        },
        fail: function fail(err) {
          console.log('选择图片失败', err);
        }
      });
    }
  }, (0, _defineProperty2.default)(_methods, "uploadLicense", function uploadLicense() {
    var _this17 = this;
    // 调用系统相机/相册选择图片
    uni.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['camera', 'album'],
      success: function success(res) {
        var tempFilePaths = res.tempFilePaths;

        // 模拟行驶证识别（实际项目中会调用OCR接口）
        uni.showLoading({
          title: '识别行驶证信息...'
        });

        // 模拟识别延迟
        setTimeout(function () {
          uni.hideLoading();

          // 模拟识别结果（实际项目中从OCR接口获取）
          var ocrResult = {
            plateNumber: '京A12345',
            vin: 'LBVFP19038S000001',
            registerDate: '2023-01-01'
          };

          // 填充到表单
          _this17.certificationForm.plateNumber = ocrResult.plateNumber;
          _this17.certificationForm.vin = ocrResult.vin;
          _this17.certificationForm.registerDate = ocrResult.registerDate;

          // 更新车牌号分段显示
          _this17.formatCertCarNumber(ocrResult.plateNumber);
          uni.showToast({
            title: '识别成功',
            icon: 'success'
          });
        }, 1500);
      },
      fail: function fail(err) {
        console.log('选择图片失败', err);
      }
    });
  }), (0, _defineProperty2.default)(_methods, "scrollToForm", function scrollToForm() {
    // 找到表单元素并滚动到视图
    uni.createSelectorQuery().select('.cert-form').boundingClientRect(function (rect) {
      if (rect) {
        uni.pageScrollTo({
          scrollTop: rect.top + uni.pageScrollGetScrollTop(),
          duration: 300
        });
      }
    }).exec();
  }), _methods)
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ }),

/***/ 515:
/*!*******************************************************************************************************!*\
  !*** D:/charine-pile/charging/vehicles.vue?vue&type=style&index=0&id=40180687&scoped=true&lang=scss& ***!
  \*******************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_style_index_0_id_40180687_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--8-oneOf-1-3!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../HBuilderX.4.76.2025082103/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./vehicles.vue?vue&type=style&index=0&id=40180687&scoped=true&lang=scss& */ 516);
/* harmony import */ var _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_style_index_0_id_40180687_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_style_index_0_id_40180687_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_style_index_0_id_40180687_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_style_index_0_id_40180687_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_4_76_2025082103_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_vehicles_vue_vue_type_style_index_0_id_40180687_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 516:
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!./node_modules/postcss-loader/src??ref--8-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/charine-pile/charging/vehicles.vue?vue&type=style&index=0&id=40180687&scoped=true&lang=scss& ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[509,"common/runtime","common/vendor","charging/common/vendor"]]]);
//# sourceMappingURL=../../.sourcemap/mp-weixin/charging/vehicles.js.map