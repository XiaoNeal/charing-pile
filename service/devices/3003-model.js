import DeviceBase from "./device-base.model"

class Model3003 extends DeviceBase {

	energyData;
	stateData;
	lastUpdateTime;
	expirationTimer;

	constructor() {
		super();
		this.energyData = new EnergyData();
		this.stateData = new StateData();
		this.lastUpdateTime = Date.now();
		// var energyData = ref(EnergyData)
	}
	
	// 启动数据过期检查定时器
	startExpirationTimer() {
		// 如果定时器已经存在，先清除
		if (this.expirationTimer) {
			clearInterval(this.expirationTimer);
		}
		
		// 设置定时器，每10秒检查一次数据是否过期
		this.expirationTimer = setInterval(() => {
			this.checkDataExpiration();
		}, 10000);
	}
	
	// 停止数据过期检查定时器
	stopExpirationTimer() {
		if (this.expirationTimer) {
			clearInterval(this.expirationTimer);
			this.expirationTimer = null;
		}
	}
	
	// 检查数据是否过期，当数据过期且dcVoltage为0时清空数据
	checkDataExpiration() {
		const now = Date.now();
		const timeDiff = (now - this.lastUpdateTime) / 1000;
		
		// 检查数据是否过期
		const isDataExpired = timeDiff > 30;
		if (isDataExpired) {
			console.log('数据已过期:', timeDiff, '秒',this.energyData);
		}
		
		// 检查dcVoltage是否为0
		const isDcVoltageZero = this.energyData.dcVoltage == 0;
		if (isDcVoltageZero) {
			console.log('dcVoltage为0',this.energyData);
		}
		
		// 检查workStatus是否为4
		const isWorkStatus4 = this.energyData.workStatus == 4;
		if (isWorkStatus4) {
			console.log('workStatus为4');
		}
		
		// 当数据过期且dcVoltage为0且workStatus为4时，清空数据
		// if (isDataExpired && isDcVoltageZero && isWorkStatus4) {
		// 	console.log('满足条件，清空数据');
		// 	this.clearEnergyData();
		// }
		// if (isDataExpired) {
		// 	console.log('满足条件，清空数据');
		// 	this.clearEnergyData();
		// }
	}
	
	// 清空能源数据
	clearEnergyData() {
		this.energyData = new EnergyData();
		// 数据清空后，停止检查
		this.stopExpirationTimer();
	}

	getEnergyData(jsonData, jsonData2,barCode) {

		// 时间过期处理，超过30秒的数据不要
		if (jsonData.B20 !== undefined) {
			// B20: 年份, B21: 月份, B22: 日期, B23: 小时, B24: 分钟, B25: 秒钟
			let year = jsonData.B20;
			let month = jsonData.B21 !== undefined ? jsonData.B21 : 0;
			let day = jsonData.B22 !== undefined ? jsonData.B22 : 0;
			let hour = jsonData.B23 !== undefined ? jsonData.B23 : 0;
			let minute = jsonData.B24 !== undefined ? jsonData.B24 : 0;
			let second = jsonData.B25 !== undefined ? jsonData.B25 : 0;
			
			// 构建数据时间对象
			let dataTime = new Date(2000 + year, month - 1, day, hour, minute, second);
			// 计算与当前时间的差值（秒）
			let timeDiff = (Date.now() - dataTime.getTime()) / 1000;
			// 如果差值超过30秒，返回不处理
			if (timeDiff > 30) {
				console.log('数据已过期，不处理:', timeDiff, '秒');
				return;
			}
		}
		
		// 更新最后更新时间
		this.lastUpdateTime = Date.now();
		
		// 数据赋值后，启动定时器检查数据过期
		// this.startExpirationTimer();
		// this.energyData.dateTime = jsonData2.dateTime
		// console.log(jsonData)
		
		// 原有的水流量相关数据处理
		// this.energyData.waterFlow = (jsonData.B0);
		// this.energyData.speed = (jsonData.B4);
		// this.energyData.positiveCum = parseFloat(jsonData.B8 + "." + (jsonData.B12)).toFixed(2);
		// this.energyData.reverseCum = parseFloat(jsonData.B16 + "." + jsonData.B20).toFixed(2);
		
		// 充电相关能源数据处理
		this.energyData.dcVoltage = jsonData.B0 !== undefined ? jsonData.B0 : "--";
		this.energyData.dcCurrent = jsonData.B2 !== undefined ? jsonData.B2 : "--";
		this.energyData.dcPower = jsonData.B4 !== undefined && !isNaN(jsonData.B4) ? (parseFloat(jsonData.B4) / 1000).toFixed(2) : "--";
		this.energyData.dcChargeAmount = jsonData.B8 !== undefined ? jsonData.B8 : "--";
		this.energyData.batteryLevel = jsonData.B10 !== undefined ? jsonData.B10 : "--";
		
		// 处理充电剩余时间，将秒数转换为HH:MM:SS格式
		let remainingTime = "--";
		if (jsonData.B12 !== undefined && jsonData.B12 !== "--") {
			const seconds = parseInt(jsonData.B12);
			if (!isNaN(seconds)) {
				const hours = Math.floor(seconds / 3600);
				const minutes = Math.floor((seconds % 3600) / 60);
				const secs = seconds % 60;
				remainingTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
			}
		}
		
		this.energyData.remainingChargeTime = remainingTime;
		// 同时更新remainingDuration字段，兼容页面使用
		this.energyData.remainingDuration = remainingTime;
		this.energyData.connectorStatus = jsonData.B16 !== undefined ? jsonData.B16 : "--";
		this.energyData.workStatus = jsonData.B17 !== undefined ? jsonData.B17 : "--";
		this.energyData.startChargeCmd = jsonData.B18 !== undefined ? jsonData.B18 : "--";
		this.energyData.stopChargeCmd = jsonData.B19 !== undefined ? jsonData.B19 : "--";
		
		// 处理当前时间（B20-B25）
		if (jsonData.B20 !== undefined) {
			// B20: 年份, B21: 月份, B22: 日期, B23: 小时, B24: 分钟, B25: 秒钟
			let year = jsonData.B20;
			let month = jsonData.B21 !== undefined ? jsonData.B21.toString().padStart(2, '0') : '00';
			let day = jsonData.B22 !== undefined ? jsonData.B22.toString().padStart(2, '0') : '00';
			let hour = jsonData.B23 !== undefined ? jsonData.B23.toString().padStart(2, '0') : '00';
			let minute = jsonData.B24 !== undefined ? jsonData.B24.toString().padStart(2, '0') : '00';
			let second = jsonData.B25 !== undefined ? jsonData.B25.toString().padStart(2, '0') : '00';
			
			// 构建标准时间格式：YYYY-MM-DD HH:mm:ss
			// 年份加上2000，假设B20表示21世纪的年份
			let fullYear = 2000 + year;
			this.energyData.currentTime = `${fullYear}-${month}-${day} ${hour}:${minute}:${second}`;
		}
	}



	getStatusData(jsonData) {

	}

}
class EnergyData {

	// 新增的充电相关能源数据
	dcVoltage = "--"; // 直流电压 B0
	dcCurrent = "--"; // 直流电流 B2
	dcPower = "--"; // 直流功率 B4
	dcChargeAmount = "--"; // 直流充电量 B8
	batteryLevel = "--"; // 电池电量 B10
	remainingChargeTime = "--"; // 充电剩余时间 B12
	remainingDuration = "--"; // 充电剩余时间，兼容页面使用的字段
	connectorStatus = "--"; // 连接器状态 B16
	workStatus = "--"; // 工作状态 B17
	startChargeCmd = "--"; // 启动充电命令 B18
	stopChargeCmd = "--"; // 停止充电命令 B19
	currentTime = "--"; // 当前时间 B20-B25
}

class StateData {}

export {
	Model3003
};