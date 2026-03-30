import request from '@/utils/request.js'

// 17.能源站设备数据
export const queryAllEnergyStationSituation = (esId) => {
    return request.get(`/api/energyStation/queryAllEnergyStationSituation?esId=${esId}`)
}

// 18.设备弹窗-日
export const queryEnergyStationByDay = (deviceId, date) => {
    return request.get(`/api/energyStation/queryEnergyStationByDay?deviceId=${deviceId}&date=${date}`)
}

// 19.设备弹窗-月
export const queryEnergyStationByMonth = (deviceId, startDate, endDate) => {
    return request.get(`/api/energyStation/queryEnergyStationByMonth?deviceId=${deviceId}&startDate=${startDate}&endDate=${endDate}`)
}

// 20.设备弹窗-年
export const queryEnergyStationByYear = (deviceId, year) => {
    return request.get(`/api/energyStation/queryEnergyStationByYear?deviceId=${deviceId}&year=${year}`)
}

// 21.储能详细数据-日
export const queryStoredEnergyByDay = (deviceId, year) => {
    return request.get(`/api/energyStation/queryStoredEnergyByDay?deviceId=${deviceId}&year=${year}`)
}

// 22.储能详细数据-月
export const queryStoredEnergyByMonth = (deviceId, startDate, endDate) => {
    return request.get(`/api/energyStation/queryStoredEnergyByMonth?deviceId=${deviceId}&startDate=${startDate}&endDate=${endDate}`)
}

// 23.储能详细数据-年
export const queryStoredEnergyByYear = (deviceId, year) => {
    return request.get(`/api/energyStation/queryStoredEnergyByYear?deviceId=${deviceId}&year=${year}`)
}

// 37.导出数据
export const download = (deviceId, dataType, startTime, endTime) => {
    return request.post(`/api/energyStation/download?deviceId=${deviceId}&dataType=${dataType}&startTime=${startTime}&endTime=${endTime}`)
}

// 23.储能详细数据-年
export const queryEnergyStationStorageInfo = (esId) => {
    return request.get(`/api/energyStation/queryEnergyStationStorageInfo?esId=${esId}`)
}

// xx.设备名称修改
export const alterDeviceNameByDeviceId = (datas) => {
    return request.post(`/api/energyStation/alterDeviceNameByDeviceId`, datas)
}

// 24.光伏发电量和收益
export const queryEnergyStationPVData = (esId, date) => {
    return request.get(`/api/energyStation/pv/data?esId=${esId}&date=${date}`)
}

// 25.电网供馈电量
export const queryEnergyStationGridData = (esId, date) => {
    return request.get(`/api/energyStation/grid/data?esId=${esId}&date=${date}`)
}

// 26.储能充放电次数和收益
export const queryEnergyStationBatteryData = (esId, date) => {
    return request.get(`/api/energyStation/battery/data?esId=${esId}&date=${date}`)
}

// 27.直流负载用电量
export const queryEnergyStationDCData = (esId, date) => {
    return request.get(`/api/energyStation/dc/data?esId=${esId}&date=${date}`)
}

// 28.通过二维码ID获取充电桩信息
export const getPileInfoByQrId = (qrId, userId, chargeType = 0) => {
    return request.get(`/chargePile/piles/GetPileInfoByQrId?qrId=${qrId}&userId=${userId}&chargeType=${chargeType}`)
}

export const quickControl = (idCode, address, start_charging_command, stop_charging_command, userId, chargeParams = {}) => {
    
    if (start_charging_command == 1) {
        // 创建基础请求参数
        const requestParams = {
            apiSufix: 'pileControlv2',
            idCode: idCode,
            address: address,
            start_charging_command: start_charging_command,
            userId: userId
        };
        
        // 只有当充电参数有实际值时才添加到请求参数中
        if (chargeParams.chargeMinute && chargeParams.chargeMinute > 0) {
            requestParams.chargeMinute = chargeParams.chargeMinute;
        }
        if (chargeParams.chargeAmount && chargeParams.chargeAmount > 0) {
            requestParams.chargeAmount = chargeParams.chargeAmount;
        }
        if (chargeParams.chargeMoney && chargeParams.chargeMoney > 0) {
            requestParams.chargeMoney = chargeParams.chargeMoney;
        }
        
        return request.post(`/chargePile/quick/quickControl`, requestParams)
    } else if (stop_charging_command == 1) {
        return request.post(`/chargePile/quick/quickControl`, {
            apiSufix: 'pileControlv2',
            idCode: idCode,
            address: address,
            stop_charging_command: stop_charging_command,
            userId: userId
        })
    }
}

// export const  getNowChargingRecordByUserId = (userId) => {
//     return request.get(`/piles/GetNowChargingRecordByUserId?userId=${userId}`)
// }


export const getFirstChargingRecordByUserId = (userId) => {
    return request.get(`/chargePile/piles/GetFirstChargingRecordByUserId?userId=${userId}`)
}


export const balanceSettlement = (recordId) => {
    return request.get(`/chargePile/piles/BalanceSettlement?recordId=${recordId}`)
}


export const getUserBalance = (userId) => {
   
    return request.get(`/chargePile/piles/GetUserBalance?userId=${userId}`)
    
}


export const getNowChargingRecordByUserId = (userId) => {
    return request.get(`/chargePile/piles/GetNowChargingRecordByUserId?userId=${userId}`)
}

/**
 * 同意或拒绝充电桩控制建议
 * @param {Object} params - 请求参数
 * @param {number} params.isAgree - 是否同意，1表示同意，0表示拒绝
 * @param {number} params.userControlSuggestionId - 用户控制建议ID
 * @returns {Promise} Promise对象
 */
export const agreeChargingPileControl = (params) => {
    return request({
        url: '/chargePile/quick/agreeChargingPileControl',
        method: 'GET',
        params
    });
}

// 获取充电桩功率曲线数据
export const getEnergyPowerByPileNoAndTime = (params) => {
    return request.get(`/chargePile/piles/GetEnergyPowerByPileNoAndTime?pileNo=${params.pileNo}&startDate=${encodeURIComponent(params.startDate)}&endDate=${encodeURIComponent(params.endDate)}`)
}

// 获取用户控制建议列表
export const getUserControlSuggestionsByUserId = (userId) => {
    return request.get(`/chargePile/quick/getUserControlSuggestionsByUserId?userId=${userId}`)
}

/**
 * 更新用户控制建议的已读状态
 * @param {number} userControlSuggestionId - 用户控制建议ID
 * @param {number} isRead - 是否已读，1表示已读
 * @returns {Promise} Promise对象
 */
export const updateIsReadByUserControlSuggestionId = (userControlSuggestionId, isRead) => {
    return request.get(`/chargePile/quick/updateIsReadByUserControlSuggestionId?isRead=${isRead}&userControlSuggestionId=${userControlSuggestionId}`)
}

/**
 * 更新用户是否同意控制
 * @param {number} userId - 用户ID
 * @param {number} isAgreeControl - 是否同意控制，0表示没有调控需求，1表示可以直接进行调控
 * @param {number} flexibilityRatio - 响应程度参数（0-1范围）
 * @returns {Promise} Promise对象
 */
export const updateUserIsAgreeControl = (userId, isAgreeControl, flexibilityRatio = 1) => {
    return request.get(`/chargePile/quick/updateUserIsAgreeControl?userId=${userId}&isAgreeControl=${isAgreeControl}&flexibilityRatio=${flexibilityRatio}`)
}

/**
 * 获取用户是否同意控制的设置
 * @param {number} userId - 用户ID
 * @returns {Promise} Promise对象，返回的data代表0关，1开
 */
export const getUserIsAgreeControl = (userId) => {
    return request.get(`/chargePile/quick/getUserIsAgreeControl?userId=${userId}`)
}

/**
 * 获取所有充电桩信息
 * @param {string} pileInfo - 桩编号（可选）
 * @param {number} chargeType - 充电类型（0或不传返回所有，1返回只放电的）
 * @returns {Promise} Promise对象，返回所有充电桩的信息
 */
export const getAllPileInfo = (pileInfo = '', chargeType = 0) => {
    let url = `/chargePile/piles/GetAllPileInfo`;
    const params = [];
    
    if (pileInfo) {
        params.push(`pileInfo=${pileInfo}`);
    }
    if (chargeType === 1) {
        params.push(`chargeType=1`);
    }
    // 添加 areaId 参数
    params.push(`areaId=387`);
    
    if (params.length > 0) {
        url += `?${params.join('&')}`;
    }
    
    return request.get(url)
}


/**
 * 根据用户ID获取充电桩信息
 * @param {string} userId - 用户ID
 * @returns {Promise} Promise对象，返回用户的充电桩信息和车辆数据
 */
export const getPileInfoByUserId = (userId) => {
    return request.get(`/chargePile/piles/GetPileInfoByUserId?userId=${userId}&areaId=387`)
}



