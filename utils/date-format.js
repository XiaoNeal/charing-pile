
export function dateStandardFormat(date) {
	let yy = date.getFullYear();
	let mm = (date.getMonth() + 1) < 10 ? "0" + (date.getMonth() + 1) : (date.getMonth() + 1);
	let dd = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
	return yy + "-" + mm + "-" + dd;
}

export function dateFormatTime(date) {
	let year = date.getFullYear().toString();
	let months
	let month = (date.getMonth() + 1);
	let days
	let day = date.getDate();
	let hour = date.getHours();
	let hours;
	let minute = date.getMinutes();
	let minutes;
	let second = date.getSeconds();
	let seconds;
	if (month >= 10) {
		months = month.toString()
	} else {
		months = '0' + month.toString()
	}
	if (day >= 10) {
		days = day.toString()
	} else {
		days = '0' + day.toString()
	}
	if (hour >= 10) {
		hours = hour.toString();
	} else {
		hours = '0' + hour.toString();
	}
	if (minute >= 10) {
		minutes = minute.toString();
	} else {
		minutes = '0' + minute.toString();
	}
	if (second >= 10) {
		seconds = second.toString();
	} else {
		seconds = '0' + second.toString();
	}

	return year + '-' + months + '-' + days + ' ' + hours + ":" + minutes + ":" + seconds;
}

export function dateMonthFormat(date) {
	let yy = date.getFullYear();
	let mm = (date.getMonth() + 1) < 10 ? "0" + (date.getMonth() + 1) : (date.getMonth() + 1);
	return yy + "-" + mm;
}

export const formatDurationInMinutes = (minutes, seconds) => {
	// 确保minutes和seconds是数字类型
	let totalMinutes = Number(minutes) || 0;
	const secs = Number(seconds) || 0;

	// 计算小时、分钟和秒
	const hours = Math.floor(totalMinutes / 60);
	const mins = totalMinutes % 60;

	// 构建中文描述格式
	let timeDescription = '';
	// 只有当小时大于0时才显示小时
	if (hours > 0) {
		timeDescription += `${hours}小时`;
	}
	// 当有小时或者分钟大于0时显示分钟
	if ((hours > 0 || mins > 0)) {
		timeDescription += `${mins}分`;
	}
	// 只有当秒大于0时才显示秒
	if (secs > 0) {
		timeDescription += `${secs}秒`;
	}
	// 如果所有值都为0，返回默认显示
	if (timeDescription === '') {
		timeDescription = '0分钟';
	}

	return timeDescription;
}

export const  formatDuration = (seconds) =>{
      try {
        // 确保输入为数字类型
        const totalSeconds = Number(seconds) || 0;
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;

        // 使用padStart确保两位数格式
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      } catch (error) {
        console.error('时间格式化错误:', error);
        return '00:00:00';
      }
    }

	// export function   formatDuration(seconds) {
    //   if (typeof seconds !== 'number' || isNaN(seconds)) {
    //     return '00:00:00';
    //   }

    //   const hours = Math.floor(seconds / 3600);
    //   const minutes = Math.floor((seconds % 3600) / 60);
    //   const remainingSeconds = seconds % 60;

    //   return [
    //     hours.toString().padStart(2, '0'),
    //     minutes.toString().padStart(2, '0'),
    //     remainingSeconds.toString().padStart(2, '0')
    //   ].join(':');
    // }

// 	   // 将分钟和秒格式化为MM:SS格式
//    export function formatDuration(minutes, seconds) {
//       // 类型转换和非空处理
//       const mins = Number(minutes) || 0;
//       const secs = Number(seconds) || 0;
      
//       // 计算小时（如果分钟数大于60）
//       const hours = Math.floor(mins / 60);
//       const remainingMinutes = mins % 60;

//       // 确保格式化为两位数，不足补零
//       const formattedHours = String(hours).padStart(2, '0');
//       const formattedMinutes = String(remainingMinutes).padStart(2, '0');
//       const formattedSeconds = String(secs).padStart(2, '0');

//       // 构建中文描述格式
//       let timeDescription = '';
      
//       // 有小时时显示小时
//       if (hours > 0) {
//         timeDescription += `${hours}小时`;
//       }
      
//       // 有小时或分钟大于0时显示分钟
//       if (hours > 0 || remainingMinutes > 0) {
//         timeDescription += `${remainingMinutes}分钟`;
//       }
      
//       // 秒大于0时显示秒
//       if (secs > 0) {
//         timeDescription += `${secs}秒`;
//       }
      
//       // 默认显示逻辑，确保总是返回有效字符串
//       return timeDescription || '0分钟';
//     }


