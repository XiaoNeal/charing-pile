(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["charging/common/vendor"],{

/***/ 465:
/*!***************************************!*\
  !*** D:/charine-pile/api/charging.js ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.rechargeAccount = exports.getVehicleBrands = exports.getUserVehicles = exports.getUserRechargeRecords = exports.getUserChargingRecords = exports.getChatbotWelcome = exports.getChargingRecordDetail = exports.getChargingRecordByPileNo = exports.get3003EnergyDataByPileNo = exports.deleteVehicle = exports.bindVehicle = exports.askChatbot = void 0;
var _request = _interopRequireDefault(__webpack_require__(/*! @/utils/request */ 72));
/**
 * 获取车辆品牌列表
 * @returns {Promise}
 */
var getVehicleBrands = function getVehicleBrands() {
  return _request.default.get('/chargePile/GetBrandNames');
};

/**
 * 获取用户车辆列表
 * @param {string} userId - 用户ID
 * @returns {Promise}
 */
exports.getVehicleBrands = getVehicleBrands;
var getUserVehicles = function getUserVehicles(userId) {
  return _request.default.get("/chargePile/GetUserVehiclesByUserId?userId=".concat(userId));
};

/**
 * 获取用户充电记录列表
 * @param {string} userId - 用户ID
 * @param {number} page - 页码
 * @param {number} pageSize - 每页数量
 * @param {string} startDate - 开始日期 (YYYY-MM-DD)
 * @param {string} endDate - 结束日期 (YYYY-MM-DD)
 * @returns {Promise}
 */
exports.getUserVehicles = getUserVehicles;
var getUserChargingRecords = function getUserChargingRecords(userId) {
  var page = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  var pageSize = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 10;
  var startDate = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
  var endDate = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : '';
  var url = "/chargePile/piles/GetChargingRecordByUserId?userId=".concat(userId, "&pageNum=").concat(page, "&pageSize=").concat(pageSize);
  if (startDate) {
    url += "&startDate=".concat(startDate);
  }
  if (endDate) {
    url += "&endDate=".concat(endDate);
  }
  return _request.default.get(url);
};

/**
 * 获取充电记录详情
 * @param {string} recordId - 记录ID
 * @returns {Promise}
 */
exports.getUserChargingRecords = getUserChargingRecords;
var getChargingRecordDetail = function getChargingRecordDetail(recordId) {
  return _request.default.get("/chargePile/piles/GetChargingRecordDetail?recordId=".concat(recordId));
};

/**
 * 获取用户充值记录列表
 * @param {string} userId - 用户ID
 * @param {number} page - 页码
 * @param {number} pageSize - 每页数量
 * @returns {Promise}
 */
exports.getChargingRecordDetail = getChargingRecordDetail;
var getUserRechargeRecords = function getUserRechargeRecords(userId) {
  var page = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
  var pageSize = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 10;
  return _request.default.get("/chargePile/piles/GetUserRechargeRecords?userId=".concat(userId, "&pageNum=").concat(page, "&pageSize=").concat(pageSize));
};

/**
 * 充值接口
 * @param {object} data - 充值数据
 * @returns {Promise}
 */
exports.getUserRechargeRecords = getUserRechargeRecords;
var rechargeAccount = function rechargeAccount(data) {
  return _request.default.post('/chargePile/account/Recharge', data);
};

/**
 * 绑定车辆接口
 * @param {object} data - 车辆数据
 * @returns {Promise}
 */
exports.rechargeAccount = rechargeAccount;
var bindVehicle = function bindVehicle(data) {
  return _request.default.post('/chargePile/InsertUserVehicles', data);
};

/**
 * 删除车辆接口
 * @param {object} data - 车辆ID数据
 * @returns {Promise}
 */
exports.bindVehicle = bindVehicle;
var deleteVehicle = function deleteVehicle(data) {
  return _request.default.post('/chargePile/DeleteUserVehicles', data);
};

/**
 * 获取智能助手欢迎消息
 * @param {string} userId - 用户ID
 * @returns {Promise}
 */
exports.deleteVehicle = deleteVehicle;
var getChatbotWelcome = function getChatbotWelcome(userId) {
  return _request.default.get("/chargePile/chatbot/welcome?userId=".concat(userId));
};

/**
 * 向智能助手提问
 * @param {string} sessionId - 会话ID
 * @param {string} userId - 用户ID
 * @param {string} question - 问题内容
 * @returns {Promise}
 */
exports.getChatbotWelcome = getChatbotWelcome;
var askChatbot = function askChatbot(sessionId, userId, question) {
  return _request.default.get("/chargePile/chatbot/ask?sessionId=".concat(sessionId, "&userId=").concat(userId, "&question=").concat(encodeURIComponent(question)));
};

/**
 * 根据充电桩编号获取充电记录
 * @param {string} pileNo - 充电桩编号
 * @param {string} startDate - 开始日期 (YYYY-MM-DD)
 * @param {string} endDate - 结束日期 (YYYY-MM-DD)
 * @returns {Promise}
 */
exports.askChatbot = askChatbot;
var getChargingRecordByPileNo = function getChargingRecordByPileNo(pileNo, startDate, endDate) {
  return _request.default.get("/chargePile/piles/GetChargingRecordByPileNo?pileNo=".concat(pileNo, "&startDate=").concat(startDate, "&endDate=").concat(endDate));
};

/**
 * 根据充电桩编号获取最新3003能量数据
 * @param {string} pileNo - 充电桩编号
 * @returns {Promise}
 */
exports.getChargingRecordByPileNo = getChargingRecordByPileNo;
var get3003EnergyDataByPileNo = function get3003EnergyDataByPileNo(pileNo) {
  return _request.default.get("/chargePile/piles/Get3003EnergyDataByPileNo?pileNo=".concat(pileNo));
};
exports.get3003EnergyDataByPileNo = get3003EnergyDataByPileNo;

/***/ }),

/***/ 506:
/*!***************************************!*\
  !*** D:/charine-pile/utils/common.js ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.debounce = debounce;
exports.throttle = throttle;
// src/utils/common.js
/**
 * 防抖函数
 * @param {Function} fn - 要防抖的函数
 * @param {Number} delay - 防抖延迟时间（毫秒）
 * @returns {Function} 防抖后的函数（含cancel方法）
 */
function debounce(fn, delay) {
  var timer = null;
  var debounced = function debounced() {
    var _this = this;
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      fn.apply(_this, args);
      timer = null;
    }, delay);
  };
  // 取消防抖
  debounced.cancel = function () {
    if (timer) clearTimeout(timer);
    timer = null;
  };
  return debounced;
}

// 可扩展其他通用工具函数
/**
 * 节流函数
 * @param {Function} fn - 要节流的函数
 * @param {Number} interval - 节流间隔时间（毫秒）
 * @returns {Function} 节流后的函数
 */
function throttle(fn, interval) {
  var lastTime = 0;
  return function () {
    var now = Date.now();
    if (now - lastTime >= interval) {
      for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
        args[_key2] = arguments[_key2];
      }
      fn.apply(this, args);
      lastTime = now;
    }
  };
}

/***/ })

}]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/charging/common/vendor.js.map