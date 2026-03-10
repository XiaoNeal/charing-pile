/**
 * 用户相关api
 */
import request from '@/utils/request'
import store from '@/store'
import md5 from "@/utils/md5.min.js";
export const userLogin1 = (userName, password) => {
	let paramData = JSON.stringify({
		"userName": userName,
		"password": password
	});
	return new Promise((resolve, reject) => {
		uni.request({
			url: 'https://serviceiems.gree.com/appletAPI/user/login',
			// url: 'http://172.17.160.46/homecommunity/login',
			method: 'POST',
			header: {
				'Content-Type': 'application/json'
			},
			data: {
				"userName": userName,
				"password": password
			},
			success: res => {
				resolve(res.data);
			},
			fail: res => {
				reject(res);
			}
		});
	});
};


export const userLogin = (userName, password) => {
	let paramData = JSON.stringify({
		"userName": userName,
		"password": password
	});
	const systemInfo = uni.getSystemInfoSync();
	let deviceId = `${systemInfo.brand}-${systemInfo.model}-${systemInfo.screenWidth}x${systemInfo.screenHeight}`;
	let deviceHash = md5(deviceId);
	const requestData = {
		username: userName,
		password: password,
		hashIP: deviceHash
	};

	return request({
		url: `/SsoServer/app/LoginByJson`,
		method: 'post',
		data: JSON.stringify(requestData),
		header: {
			'Content-Type': 'application/json'
		}
	})



	return new Promise((resolve, reject) => {
		uni.request({
			url: 'https://serviceiems.gree.com/SsoServer/app/LoginByJson',
			// url: 'http://172.17.160.46/homecommunity/login',
			method: 'POST',
			header: {
				'Content-Type': 'application/json'
			},
			data: JSON.stringify(requestData),
			success: res => {
				resolve(res.data);
			},
			fail: res => {
				reject(res);
			}
		});
	});
};



export const getUserInfoApi = (roleId) => {
	return request.get(`/api/energyStation/relation/userDetails/${roleId}`)
}



export const appLogin = (userName, password) => {
	let paramData = JSON.stringify({
		"userName": userName,
		"password": password
	});
	return new Promise((resolve, reject) => {
		uni.request({
			url: 'https://serviceiems.gree.com/appletAPI/Login',
			// url: 'http://172.17.160.46/homecommunity/login',
			method: 'POST',
			header: {
				'Content-Type': 'application/json'
			},
			data: {
				"userName": userName,
				"password": password
			},
			success: res => {
				resolve(res.data);
			},
			fail: res => {
				reject(res);
			}
		});
	});
};



export const userRegister = (formdata) => {
	let paramData = JSON.stringify({
		"data": formdata
	})
	return request({
		url: `/appletAPI/user/register`,
		method: 'post',
		data: paramData,
		header: {
			'content-type': 'application/json;'
		}
	})
}

export const appRegister = (formdata) => {
	return request({
		url: `/appletAPI/Register`,
		method: 'post',
		data: formdata,
		header: {
			'content-type': 'application/json;'
		}
	})
}

// H5/Android/IOS 手机短信验证码登录
export function login(username, password) {
	let paramData = JSON.stringify({
		username: username,
		password: password
	})
	return uni.request({
		url: '/api/token/authorization',
		method: 'POST',
		data: {
			data: paramData
		}
	})
}


export function logout() {
	return uni.request({
		url: '/youlai-auth/oauth/logout',
		method: 'delete',
		headers: {
			'auth': true // 需要认证，通过
		}
	})
}

export function getUserInfo() {
	return uni.request({
		url: 'https://serviceiems.gree.com/api/userLogin2',
		method: 'POST',
		data: {

		},
		header: {
			'content-type': 'application/json;charset:utf-8'
		}
	})
}

export function loginByPhone1(phone, verificationCode) {
	let paramData = JSON.stringify({
		"phone": phone,
		"verificationCode": verificationCode
	})
	return request({
		// url: '/youlai-auth/oauth/token',
		url: `/appletAPI/user/loginByPhone`,
		method: 'POST',
		data: {
			data: paramData
		},
		header: {
			'content-type': 'application/json;charset:utf-8'
		}
	})
}



export function loginByPhone(phone, verificationCode) {
	const systemInfo = uni.getSystemInfoSync();
	let deviceId = `${systemInfo.brand}-${systemInfo.model}-${systemInfo.screenWidth}x${systemInfo.screenHeight}`;
	let deviceHash = md5(deviceId);
	const requestData = {
		tel: phone,
		code: verificationCode,
		hashIP: deviceHash
	};
	// return new Promise((resolve, reject) => {
	return request({
		url: '/SsoServer/app/LoginByTelJson',
		method: 'POST',
		header: {
			'Content-Type': 'application/json'
		},
		data: JSON.stringify(requestData),
	});



	return request.post('https://serviceiems.gree.com/SsoServer/app/LoginByTel', params, {
		headers: {
			"Content-Type": 'application/x-www-form-urlencoded'
		}
	});
}

// export function sendSmsCode(phoneNumber) {
// 	return uni.request({
// 		url: '/youlai-auth/sms-code',
// 		method: 'post',
// 		params: {
// 			phoneNumber: phoneNumber
// 		}
// 	})
// }
// export function sendSmsCode(phoneNumber) { //获取验证码
// 	return request({
// 		url: `/appletAPI/user/getVerificationCode?phone=${phoneNumber}`,
// 		method: 'GET',
// 	})
// }

// export function sendSmsCode(phoneNumber) { //获取验证码
// 	return request({
// 		url: `/appletAPI/GetVerificationCode?phone=${phoneNumber}`,
// 		method: 'GET',
// 	})
// }

export function sendSmsCode(phoneNumber) { //获取验证码
	return request({
		url: `/SsoServer/app/getVerificationCode?tel=${phoneNumber}`,
		method: 'GET',
	})
}

export function updateUserInfo(formData) { //更改用户信息

	if (store.state.currentTemplate == 2) {
		return request({
			// url: '/youlai-auth/oauth/token',
			url: `/user/updateUserInfo`,
			method: 'POST',
			data: {
				data: formData
			},
			header: {
				'content-type': 'application/json;charset:utf-8'
			}
		})
	} else {
		return request({
			// url: '/youlai-auth/oauth/token',
			url: `/appletAPI/user/updateUserInfo`,
			method: 'POST',
			data: {
				data: formData
			},
			header: {
				'content-type': 'application/json;charset:utf-8'
			}
		})
	}

}


export const downloadAPK = (version, osName) => {
	// let deviceId = 0
	// let type = 0
	return request({
		url: `/appletAPI/downloadAPK?version=${deviceId}&osName=${type}`,
		method: 'get'
	})
}

export const UpdatePasswordBySms = (data) => {
	return request({
		url: '/SsoServer/app/ForgetPasswordByTel',
		method: 'POST',
		header: {
			'Content-Type': 'application/json'
		},
		data: data,
	});
	// return request.post('/SsoServer/app/ForgetPasswordByTel', data)
}

export const loginPermission = (data) => {
	return request({
		url: "/SsoServer/homeCommunity/loginPermission",
		method: 'post',
		header: {
			'Content-Type': 'application/json'
		},
		data: data,
	})
}

export const wxLoginApi = (code) => {
	// let deviceId = 0
	// let type = 0
	return request({
		url: `/SsoServer/wechatLogin?code=${code}&key=0`,
		method: 'get'
	})
}

export const wxRegisterApi = (data) => {
	return request({
		url: "/SsoServer/wechatRegister",
		method: 'post',
		header: {
			// 移除application/json，让浏览器自动处理multipart/form-data
		},
		data: data,
	})
}

export const wechatLoginByTel = (phoneNumber, verifyCode) => {
	return request({
		url: "/SsoServer/wechatLoginByTel",
		method: 'post',
		header: {
			'Content-Type': 'application/json'
		},
		data: { tel: phoneNumber, code: verifyCode },
	})
}


// 更改用户信息
// 注：根据需求，现在专门用于修改昵称
// 新接口：https://iems.neiic.com/SsoServer/UpdateWXUserName/imageByCodeId
// 请求方式：POST JSON
// 请求参数：wxNickName(新昵称), id(用户ID)
export function updateWxUserInfo(wxNickName, userId) {
	// 构造新的请求参数
	const requestData = {
		wxNickName: wxNickName, // 将传入的nickname转换为wxNickName
		id: userId // 使用用户ID作为id参数
	};

	return request({
		url: '/SsoServer/UpdateWXUserNameByCodeId',
		method: 'POST',
		data: requestData, // 直接传递JSON对象，不需要额外包装
		header: {
			'content-type': 'application/json;charset:utf-8'
		}
	})
}

// 获取微信客服二维码
export function getWechatCustomerServiceQrCode(userId) {
	return request({
		url: '/chargePile/handleWechatImageFile',
		method: 'GET',
		params: {
			userId: userId
		}
	})
}

// 获取所有充电桩用户信息
export function getAllPileUserInfo(areaId) {
	return request({
		url: '/chargePile/piles/GetAllPileUserInfo',
		method: 'GET',
		params: {
			areaId: areaId
		}
	})
}

// 批量添加用户
export function customerInsert(data) {
	return request({
		url: '/chargePile/customerInsert',
		method: 'POST',
		data: data,
		header: {
			'Content-Type': 'application/json'
		}
	})
}

// 为用户充值
export function addUserBalance(userId, money, message = '') {
	return request({
		url: '/chargePile/piles/AddUserBalance',
		method: 'GET',
		params: {
			userId: userId,
			money: money,
			message: message || ''
		}
	})
}

// 上传图片
export function uploadImage(filePath) {
	return new Promise((resolve, reject) => {
		uni.uploadFile({
			url: 'https://iems.neiic.com/chargePile/uploadImage',
			filePath: filePath,
			name: 'file',
			header: {
				'Authorization': uni.getStorageSync('token') || ''
			},
			success: (uploadFileRes) => {
				try {
					const data = JSON.parse(uploadFileRes.data);
					if (data.code === 200 || data.success) {
						resolve(data);
					} else {
						reject(new Error(data.message || '上传失败'));
					}
				} catch (e) {
					reject(new Error('解析响应失败'));
				}
			},
			fail: (error) => {
				reject(error);
			}
		});
	});
}



