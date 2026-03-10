// src/utils/common.js
/**
 * 防抖函数
 * @param {Function} fn - 要防抖的函数
 * @param {Number} delay - 防抖延迟时间（毫秒）
 * @returns {Function} 防抖后的函数（含cancel方法）
 */
export function debounce(fn, delay) {
    let timer = null;
    const debounced = function(...args) {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
            fn.apply(this, args);
            timer = null;
        }, delay);
    };
    // 取消防抖
    debounced.cancel = function() {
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
export function throttle(fn, interval) {
    let lastTime = 0;
    return function(...args) {
        const now = Date.now();
        if (now - lastTime >= interval) {
            fn.apply(this, args);
            lastTime = now;
        }
    };
}