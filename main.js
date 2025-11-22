import Vue from 'vue'
import App from './App.vue'
import store from './store/store.js'
import {
	$http
} from '@escook/request-miniprogram'

Vue.config.productionTip = false
App.mpType = 'app'
uni.$http = $http
$http.baseUrl = 'https://locally.uieee.com/'
$http.beforeRequest = function(options) {
	uni.showLoading({
		title: '数据加载中...'
	})
}
$http.afterRequest = function() {
	uni.hideLoading()
}
const app = new Vue({
	...App,
	store
})
app.$mount()
