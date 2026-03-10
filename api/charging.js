import request from '@/utils/request';

/**
 * 获取车辆品牌列表
 * @returns {Promise}
 */
export const getVehicleBrands = () => {
    return request.get('/chargePile/GetBrandNames');
};

/**
 * 获取用户车辆列表
 * @param {string} userId - 用户ID
 * @returns {Promise}
 */
export const getUserVehicles = (userId) => {
    return request.get(`/chargePile/GetUserVehiclesByUserId?userId=${userId}`);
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
export const getUserChargingRecords = (userId, page = 0, pageSize = 10, startDate = '', endDate = '') => {
  let url = `/chargePile/piles/GetChargingRecordByUserId?userId=${userId}&pageNum=${page}&pageSize=${pageSize}`;
  if (startDate) {
    url += `&startDate=${startDate}`;
  }
  if (endDate) {
    url += `&endDate=${endDate}`;
  }
  return request.get(url);
};

/**
 * 获取充电记录详情
 * @param {string} recordId - 记录ID
 * @returns {Promise}
 */
export const getChargingRecordDetail = (recordId) => {
  return request.get(`/chargePile/piles/GetChargingRecordDetail?recordId=${recordId}`);
};

/**
 * 获取用户充值记录列表
 * @param {string} userId - 用户ID
 * @param {number} page - 页码
 * @param {number} pageSize - 每页数量
 * @returns {Promise}
 */
export const getUserRechargeRecords = (userId, page = 1, pageSize = 10) => {
  return request.get(`/chargePile/piles/GetUserRechargeRecords?userId=${userId}&pageNum=${page}&pageSize=${pageSize}`);
};

/**
 * 充值接口
 * @param {object} data - 充值数据
 * @returns {Promise}
 */
export const rechargeAccount = (data) => {
    return request.post('/chargePile/account/Recharge', data);
};

/**
 * 绑定车辆接口
 * @param {object} data - 车辆数据
 * @returns {Promise}
 */
export const bindVehicle = (data) => {
    return request.post('/chargePile/InsertUserVehicles', data); 
};

/**
 * 删除车辆接口
 * @param {object} data - 车辆ID数据
 * @returns {Promise}
 */
export const deleteVehicle = (data) => {
    return request.post('/chargePile/DeleteUserVehicles', data); 
};

/**
 * 获取智能助手欢迎消息
 * @param {string} userId - 用户ID
 * @returns {Promise}
 */
export const getChatbotWelcome = (userId) => {
    return request.get(`/chargePile/chatbot/welcome?userId=${userId}`);
};

/**
 * 向智能助手提问
 * @param {string} sessionId - 会话ID
 * @param {string} userId - 用户ID
 * @param {string} question - 问题内容
 * @returns {Promise}
 */
export const askChatbot = (sessionId, userId, question) => {
    return request.get(`/chargePile/chatbot/ask?sessionId=${sessionId}&userId=${userId}&question=${encodeURIComponent(question)}`);
};

/**
 * 根据充电桩编号获取充电记录
 * @param {string} pileNo - 充电桩编号
 * @param {string} startDate - 开始日期 (YYYY-MM-DD)
 * @param {string} endDate - 结束日期 (YYYY-MM-DD)
 * @returns {Promise}
 */
export const getChargingRecordByPileNo = (pileNo, startDate, endDate) => {
    return request.get(`/chargePile/piles/GetChargingRecordByPileNo?pileNo=${pileNo}&startDate=${startDate}&endDate=${endDate}`);
};

/**
 * 根据充电桩编号获取最新3003能量数据
 * @param {string} pileNo - 充电桩编号
 * @returns {Promise}
 */
export const get3003EnergyDataByPileNo = (pileNo) => {
    return request.get(`/chargePile/piles/Get3003EnergyDataByPileNo?pileNo=${pileNo}`);
};