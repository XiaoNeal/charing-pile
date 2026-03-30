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
  var l2 = _vm.__map(_vm.groupedBrands, function (group, index) {
    var $orig = _vm.__get_orig(group)
    var l1 = _vm.__map(group.brands, function (brand, brandIndex) {
      var $orig = _vm.__get_orig(brand)
      var g2 = brand.charAt(0)
      return {
        $orig: $orig,
        g2: g2,
      }
    })
    return {
      $orig: $orig,
      l1: l1,
    }
  })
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
        l2: l2,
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
      // 车辆品牌相关
      vehicleBrands: [],
      selectedBrand: "",
      showBrandPicker: false,
      brandSearchText: '',
      modelSearchText: '',
      letterList: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'],
      scrollTop: 0,
      scrollIntoView: '',
      // 新增：用于scroll-into-view
      currentLetter: '',
      // 新增：当前触摸的字母
      popularBrands: ['比亚迪', '埃安', '特斯拉', '吉利', '理想', '东风风神', '荣威', '小鹏', '长安', '北汽新能源'],
      selectedSeries: '',
      selectedModel: '',
      vehicleSeries: [],
      vehicleModels: [],
      brandsByLetter: {}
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
      return typeof this.selectedUse === 'number' && !!this.selectedProvince && this.validateCarNumber() && !!this.selectedBrand && !!this.selectedModel;
    },
    // 过滤后的品牌列表
    filteredBrands: function filteredBrands() {
      var _this = this;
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
      var _this3 = this;
      // 如果有搜索文本，基于过滤后的品牌重新分组
      if (this.brandSearchText) {
        return this.groupBrandsByLetter(this.filteredBrands);
      }

      // 否则使用API返回的按字母分组数据
      if (this.brandsByLetter && Object.keys(this.brandsByLetter).length > 0) {
        return Object.keys(this.brandsByLetter).sort().map(function (letter) {
          return {
            letter: letter,
            brands: _this3.brandsByLetter[letter]
          };
        });
      }

      // 回退逻辑：如果没有分组数据，使用过滤后的品牌重新分组
      return this.groupBrandsByLetter(this.filteredBrands);
    },
    // 控制显示数字键盘
    showNumbers: function showNumbers() {
      return this.focusIndex > 0;
    },
    // 控制显示字母键盘
    showLetters: function showLetters() {
      return this.focusIndex < 6 || this.focusIndex === 6 && this.carNumberInput.length < 7;
    },
    // 控制显示新能源专用字符(D/F)
    showEnergyChars: function showEnergyChars() {
      return this.focusIndex === 6 && this.carNumberInput.length >= 7;
    },
    // 控制显示特殊字符
    showSpecialChars: function showSpecialChars() {
      return this.focusIndex === 1;
    }
  }),
  watch: {
    carNumberInput: {
      immediate: true,
      handler: function handler(val) {
        this.splitCarSegments(val);
        this.validateCarNumber();
      }
    },
    selectedProvince: function selectedProvince() {
      this.validateCarNumber();
      if (this.selectedProvince) {
        this.focusCarInput(0);
      }
    },
    selectedVehicle: function selectedVehicle(newVal) {
      if (newVal) {
        this.certificationForm.plateNumber = newVal.carNumber;
        this.formatCertCarNumber(newVal.carNumber);
      }
    },
    'certificationForm.registerDate': function certificationFormRegisterDate(newVal) {
      this.tempRegisterDate = newVal;
    }
  },
  onLoad: function onLoad(options) {
    this.splitCarSegments('');
    this.getVehiclesList();
    this.getVehicleBrandsList();
  },
  onShow: function onShow() {
    if (this.vehicles.length === 0) {
      this.getVehiclesList();
    }
  },
  methods: {
    // ========== 辅助方法 ==========
    // 将品牌按字母分组
    groupBrandsByLetter: function groupBrandsByLetter(brands) {
      var groups = {};
      var brandsArray = Array.isArray(brands) ? brands : [];
      brandsArray.forEach(function (brand) {
        var firstChar = brand.charAt(0).toUpperCase();
        if (!groups[firstChar]) {
          groups[firstChar] = [];
        }
        groups[firstChar].push(brand);
      });
      return Object.keys(groups).sort().map(function (letter) {
        return {
          letter: letter,
          brands: groups[letter]
        };
      });
    },
    // ========== 导航方法 ==========
    handleBack: function handleBack() {
      uni.navigateBack({
        delta: 1
      });
    },
    // ========== 车牌输入相关 ==========
    listenPlateChange: function listenPlateChange(value) {
      var fullPlate = value.join('');
      this.plate = fullPlate;
      if (fullPlate) {
        this.selectedProvince = fullPlate[0];
        this.carNumberInput = fullPlate.substring(1);
      } else {
        this.selectedProvince = '';
        this.carNumberInput = '';
      }
    },
    toggleDefault: function toggleDefault() {
      this.isDefault = !this.isDefault;
    },
    // ========== 省份选择相关 ==========
    openProvincePicker: function openProvincePicker() {
      this.$refs.provincePopup.open();
      uni.vibrateShort({
        type: 'light'
      });
    },
    closeProvincePicker: function closeProvincePicker() {
      this.$refs.provincePopup.close();
    },
    selectProvince: function selectProvince(prov) {
      this.selectedProvince = prov;
      this.closeProvincePicker();
      this.focusCarInput(0);
      uni.vibrateShort({
        type: 'light'
      });
    },
    // ========== 车牌输入核心方法 ==========
    focusCarInput: function focusCarInput() {
      var index = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      if (!this.selectedProvince) {
        this.openProvincePicker();
        return;
      }
      var targetIndex = Math.max(0, Math.min(6, index));
      this.focusIndex = targetIndex;
      this.inputFocused = true;
    },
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
    validateCarSegment: function validateCarSegment(value) {
      this.carNumberError = '';
      return '';
    },
    handleKeyDown: function handleKeyDown(e) {},
    handleCarInput: function handleCarInput(e) {
      var _this4 = this;
      var value = e.detail.value.toUpperCase();
      var error = this.validateCarSegment(value);
      if (error) {
        this.carNumberError = error;
        value = value.slice(0, -1);
      } else {
        this.carNumberError = '';
      }
      var prevLength = this.carNumberInput.length;
      var currLength = value.length;
      if (currLength > prevLength) {
        var nextIndex = currLength;
        this.focusIndex = nextIndex;
        this.$nextTick(function () {
          var inputRef = _this4.$refs.carInput;
          if (inputRef) {}
        });
      } else if (currLength < prevLength) {
        this.focusIndex = currLength;
      }
      this.carNumberInput = value;
    },
    handleInputBlur: function handleInputBlur() {
      this.inputFocused = false;
      this.validateCarNumber();
    },
    handleInputConfirm: function handleInputConfirm() {
      this.inputFocused = false;
      this.validateCarNumber();
    },
    handleKeyClick: function handleKeyClick(key) {
      var _this5 = this;
      if (!this.selectedProvince) {
        this.openProvincePicker();
        return;
      }
      if (key === 'delete') {
        if (this.carNumberInput.length > 0) {
          var newValue = this.carNumberInput.slice(0, -1);
          this.carNumberInput = newValue;
          this.$nextTick(function () {
            _this5.focusIndex = Math.max(0, _this5.carNumberInput.length);
            _this5.inputFocused = true;
          });
        }
      } else {
        this.carNumberInput += key;
        this.$nextTick(function () {
          var currLength = _this5.carNumberInput.length;
          _this5.focusIndex = currLength;
          _this5.inputFocused = true;
        });
        this.validateCarNumber();
      }
    },
    validateCarNumber: function validateCarNumber() {
      this.carNumberError = '';
      var selectedProvince = this.selectedProvince;
      if (!selectedProvince) {
        return false;
      }
      return true;
    },
    // ========== 车辆用途选择 ==========
    selectUse: function selectUse(value) {
      if (this.selectedUse === value) return;
      this.selectedUse = value;
      this.closeKeyboard();
    },
    closeKeyboard: function closeKeyboard() {
      this.inputFocused = false;
    },
    // ========== 车辆列表相关 ==========
    getVehicleUseIcon: function getVehicleUseIcon(vehicle) {
      var iconMap = {
        0: '/static/private-car.png',
        1: '/static/online-car.png',
        2: '/static/taxi-car.png',
        3: '/static/logistics-car.png'
      };
      return iconMap[vehicle.carType] || '/static/private-car.png';
    },
    formatCarNumber: function formatCarNumber(carNumber) {
      if (!carNumber || carNumber.length < 3) {
        return carNumber;
      }
      var firstTwo = carNumber.slice(0, 2);
      var lastTwo = carNumber.slice(-2);
      var middleLength = carNumber.length - 4;
      var middleStars = '*'.repeat(middleLength);
      return firstTwo + middleStars + lastTwo;
    },
    toggleCarNumber: function toggleCarNumber(vehicle) {
      vehicle.showCarNumber = !vehicle.showCarNumber;
    },
    // ========== 品牌选择相关（优化后） ==========
    getVehicleBrandsList: function getVehicleBrandsList() {
      var _this6 = this;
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
                if (res.status === 200 && res.data) {
                  (function () {
                    _this6.brandsByLetter = res.data;
                    var brandsSet = new Set();
                    for (var letter in res.data) {
                      if (Array.isArray(res.data[letter])) {
                        res.data[letter].forEach(function (brand) {
                          return brandsSet.add(brand);
                        });
                      }
                    }
                    _this6.vehicleBrands = Array.from(brandsSet);
                  })();
                } else {
                  uni.showToast({
                    title: res.msg || "获取车辆品牌列表失败",
                    icon: "none",
                    duration: 2000
                  });
                  _this6.vehicleBrands = [];
                  _this6.brandsByLetter = {};
                }
                _context.next = 13;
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
                _this6.vehicleBrands = [];
                _this6.brandsByLetter = {};
              case 13:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, null, [[0, 7]]);
      }))();
    },
    openBrandPicker: function openBrandPicker() {
      var _this7 = this;
      if (this.vehicleBrands.length === 0) {
        uni.showLoading({
          title: '加载品牌列表中...'
        });
        this.getVehicleBrandsList().then(function () {
          uni.hideLoading();
          _this7.$refs.brandPopup.open();
        }).catch(function () {
          uni.hideLoading();
        });
      } else {
        this.$refs.brandPopup.open();
      }
    },
    closeBrandPicker: function closeBrandPicker() {
      this.$refs.brandPopup.close();
    },
    selectBrand: function selectBrand(brand) {
      this.selectedBrand = brand;
      this.closeBrandPicker();
    },
    // 优化后的字母索引滚动方法
    scrollToLetter: function scrollToLetter(letter) {
      var _this8 = this;
      // 检查该字母下是否有品牌
      var hasBrands = this.groupedBrands.some(function (group) {
        return group.letter === letter && group.brands.length > 0;
      });
      if (!hasBrands) {
        return;
      }

      // 使用 scroll-into-view 属性进行精准跳转
      this.scrollIntoView = 'letter-' + letter;
      this.currentLetter = letter;

      // 清除高亮状态
      setTimeout(function () {
        _this8.currentLetter = '';
      }, 500);
    },
    // 触摸开始
    onLetterTouchStart: function onLetterTouchStart(e) {
      var letter = e.target.dataset.letter;
      if (letter) {
        this.currentLetter = letter;
        this.scrollToLetter(letter);
      }
    },
    // 触摸移动
    onLetterTouchMove: function onLetterTouchMove(e) {
      // 获取触摸点位置
      var touch = e.touches[0];
      var element = document.elementFromPoint(touch.clientX, touch.clientY);
      if (element && element.dataset.letter) {
        var letter = element.dataset.letter;
        if (letter !== this.currentLetter) {
          this.currentLetter = letter;
          this.scrollToLetter(letter);
        }
      }
    },
    // 触摸结束
    onLetterTouchEnd: function onLetterTouchEnd() {
      var _this9 = this;
      setTimeout(function () {
        _this9.currentLetter = '';
      }, 300);
    },
    // ========== 车系车型相关 ==========
    getVehicleSeries: function getVehicleSeries(brand) {
      var _this10 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee2() {
        return _regenerator.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                try {
                  _this10.vehicleSeries = ['系列1', '系列2', '系列3', '系列4', '系列5'];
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
    selectSeries: function selectSeries(series) {
      this.selectedSeries = series;
    },
    getVehicleModels: function getVehicleModels(brand, series) {
      var _this11 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee3() {
        return _regenerator.default.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                try {
                  _this11.vehicleModels = ['车型1', '车型2', '车型3', '车型4', '车型5'];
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
    // ========== 车辆数据获取 ==========
    getVehiclesList: function getVehiclesList() {
      var _this12 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee4() {
        var res;
        return _regenerator.default.wrap(function _callee4$(_context4) {
          while (1) {
            switch (_context4.prev = _context4.next) {
              case 0:
                _this12.loading = true;
                _context4.prev = 1;
                _context4.next = 4;
                return (0, _charging.getUserVehicles)(_this12.userInfo.userId || 0);
              case 4:
                res = _context4.sent;
                if (res.status === 200) {
                  _this12.vehicles = res.data.map(function (item) {
                    return {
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
                    };
                  }).sort(function (a, b) {
                    if (a.createTime && b.createTime) {
                      return new Date(a.createTime) - new Date(b.createTime);
                    }
                    return a.id - b.id;
                  }) || [];
                } else if (res.status === 500) {
                  _this12.vehicles = [];
                } else {
                  uni.showToast({
                    title: res.msg || "获取车辆列表失败",
                    icon: "none",
                    duration: 2000
                  });
                  _this12.vehicles = [];
                }
                _context4.next = 13;
                break;
              case 8:
                _context4.prev = 8;
                _context4.t0 = _context4["catch"](1);
                console.error('获取车辆列表失败:', _context4.t0);
                uni.showToast({
                  title: "网络异常，请稍后再试",
                  icon: "none",
                  duration: 2000
                });
                _this12.vehicles = [];
              case 13:
                _context4.prev = 13;
                _this12.loading = false;
                return _context4.finish(13);
              case 16:
              case "end":
                return _context4.stop();
            }
          }
        }, _callee4, null, [[1, 8, 13, 16]]);
      }))();
    },
    // ========== 表单操作 ==========
    resetForm: function resetForm() {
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
    handleSave: function handleSave() {
      var _this13 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee5() {
        var vehicleParams, res, successMsg, params;
        return _regenerator.default.wrap(function _callee5$(_context5) {
          while (1) {
            switch (_context5.prev = _context5.next) {
              case 0:
                if (!(_this13.submitLock || _this13.isSaving)) {
                  _context5.next = 2;
                  break;
                }
                return _context5.abrupt("return");
              case 2:
                if (_this13.validateCarNumber()) {
                  _context5.next = 4;
                  break;
                }
                return _context5.abrupt("return");
              case 4:
                if (!(typeof _this13.selectedUse !== 'number')) {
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
                if (_this13.selectedBrand) {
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
                if (_this13.selectedModel) {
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
                _this13.submitLock = true;
                _this13.isSaving = true;
                _context5.prev = 15;
                vehicleParams = {
                  userId: _this13.userInfo.userId || 0,
                  plateNumber: _this13.fullCarNumber,
                  brandName: _this13.selectedBrand,
                  modelName: _this13.selectedModel,
                  carType: _this13.selectedUse,
                  batteryCapacity: 0,
                  vin: "",
                  isDefault: _this13.isDefault ? 1 : 0
                };
                if (_this13.editingVehicle) {
                  params = [_objectSpread(_objectSpread({}, vehicleParams), {}, {
                    id: _this13.editingVehicle.id
                  })];
                  successMsg = "车辆信息更新成功";
                } else {
                  params = [vehicleParams];
                  successMsg = "车辆绑定成功";
                }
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
                  _this13.getVehiclesList();
                  _this13.resetForm();
                  _this13.showAddForm = false;
                } else {
                  uni.showToast({
                    title: res.data.msg || (_this13.editingVehicle ? "更新失败" : "绑定失败"),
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
                _this13.isSaving = false;
                _this13.submitLock = false;
                return _context5.finish(28);
              case 32:
              case "end":
                return _context5.stop();
            }
          }
        }, _callee5, null, [[15, 24, 28, 32]]);
      }))();
    },
    // ========== 车辆认证相关 ==========
    verifyVehicle: function verifyVehicle(vehicle) {
      this.selectedVehicle = vehicle;
      this.showCertification = true;
      this.certificationForm = {
        plateNumber: vehicle.plateNumber,
        vin: vehicle.vin || '',
        registerDate: ''
      };
      this.formatCertCarNumber(vehicle.plateNumber);
    },
    formatCertCarNumber: function formatCertCarNumber(plateNumber) {
      if (!plateNumber) {
        this.certCarSegments = Array(7).fill('');
        return;
      }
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
    deleteVehicle: function deleteVehicle(vehicle) {
      var _this14 = this;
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
                              params = [{
                                id: vehicle.id
                              }];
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
                                _this14.getVehiclesList();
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
    showVehicleOptions: function showVehicleOptions(vehicle) {
      var _this15 = this;
      uni.showActionSheet({
        itemList: ['设为默认', '修改信息', '删除车辆'],
        success: function success(res) {
          switch (res.tapIndex) {
            case 0:
              _this15.setDefaultVehicle(vehicle);
              break;
            case 1:
              _this15.editVehicle(vehicle);
              break;
            case 2:
              _this15.deleteVehicle(vehicle);
              break;
          }
        }
      });
    },
    scrollToForm: function scrollToForm() {
      uni.createSelectorQuery().in(this).select('.cert-form').boundingClientRect(function (rect) {
        if (rect) {
          uni.pageScrollTo({
            scrollTop: rect.top + 100,
            duration: 300
          });
        }
      }).exec();
    },
    submitCertification: function submitCertification() {
      var _this16 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee8() {
        var vehicleData, res, vehicleIndex;
        return _regenerator.default.wrap(function _callee8$(_context8) {
          while (1) {
            switch (_context8.prev = _context8.next) {
              case 0:
                if (_this16.certificationForm.vin) {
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
                if (!(_this16.certificationForm.vin.length !== 17)) {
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
                _this16.isSaving = true;
                vehicleData = _objectSpread({
                  id: _this16.selectedVehicle.id,
                  userId: _this16.selectedVehicle.userId || 2,
                  plateNumber: _this16.selectedVehicle.plateNumber,
                  brandName: _this16.selectedVehicle.brandName || '',
                  modelName: _this16.selectedVehicle.modelName || '',
                  carType: _this16.selectedVehicle.carType || 0,
                  batteryCapacity: _this16.selectedVehicle.batteryCapacity || 0,
                  vin: _this16.certificationForm.vin,
                  isDefault: _this16.selectedVehicle.isDefault ? 1 : 0
                }, _this16.certificationForm.registerDate && {
                  registerDate: _this16.certificationForm.registerDate
                });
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
                  vehicleIndex = _this16.vehicles.findIndex(function (v) {
                    return v.id === _this16.selectedVehicle.id;
                  });
                  if (vehicleIndex !== -1) {
                    _this16.vehicles[vehicleIndex].vin = _this16.certificationForm.vin;
                  }
                  setTimeout(function () {
                    _this16.showCertification = false;
                    _this16.getVehiclesList();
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
                _this16.isSaving = false;
                return _context8.finish(19);
              case 22:
              case "end":
                return _context8.stop();
            }
          }
        }, _callee8, null, [[6, 15, 19, 22]]);
      }))();
    },
    setDefaultVehicle: function setDefaultVehicle(vehicle) {
      var _this17 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee9() {
        var data, res;
        return _regenerator.default.wrap(function _callee9$(_context9) {
          while (1) {
            switch (_context9.prev = _context9.next) {
              case 0:
                data = [{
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
                  _this17.vehicles.forEach(function (v) {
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
    editVehicle: function editVehicle(vehicle) {
      this.editingVehicle = vehicle;
      if (vehicle && vehicle.plateNumber) {
        var fullPlate = vehicle.plateNumber;
        var plateArray = fullPlate.split('');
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
    uploadLicense: function uploadLicense() {
      var _this18 = this;
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['camera', 'album'],
        success: function success(res) {
          var tempFilePaths = res.tempFilePaths;
          uni.showLoading({
            title: '识别行驶证信息...'
          });
          setTimeout(function () {
            uni.hideLoading();
            var ocrResult = {
              plateNumber: '京A12345',
              vin: 'LBVFP19038S000001',
              registerDate: '2023-01-01'
            };
            _this18.certificationForm.plateNumber = ocrResult.plateNumber;
            _this18.certificationForm.vin = ocrResult.vin;
            _this18.certificationForm.registerDate = ocrResult.registerDate;
            _this18.formatCertCarNumber(ocrResult.plateNumber);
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
  }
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