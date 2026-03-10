
const state = {
	deviceList: [],
	currentDevice:{},
	unpaidChargingRecord: null
}

const mutations = {
	SET_DEVICE_LIST(state, value) {
		state.deviceList = value
	},
	SET_CURRENT_DEVICE(state,value){
		state.currentDevice = value
	},
	SET_UNPAID_CHARGING_RECORD(state, record) {
		console.log('SET_UNPAID_CHARGING_RECORD', record)
		state.unpaidChargingRecord = record
	}
}

const actions = {
	setUnpaidChargingRecord({ commit }, record) {
		commit('SET_UNPAID_CHARGING_RECORD', record)
	}
}

export default {
	namespaced: true,
	state,
	mutations,
	actions
}
