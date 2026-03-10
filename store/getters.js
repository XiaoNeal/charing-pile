const getters = {
	hasLogin: state => state.user.hasLogin,
	nickname: state => state.user.nickname,
	avatar: state => state.user.avatar,
	balance: state => state.user.balance,
	memberId: state => state.user.memberId,
	deviceList:state => state.device.deviceList,
	userName:state => state.user.userName,
	currentTemplate:state=>state.user.currentTemplate,
	unpaidChargingRecord: state => state.device.unpaidChargingRecord,
}
export default getters
