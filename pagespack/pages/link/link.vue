<template>
	<view id="link">
		<!-- #ifndef MP -->
		<van-nav-bar title="商家页面" left-text="首页" right-text="我的" @click-left="leftClick" @click-right="rightClick" />
		<!-- #endif -->
		<van-notify id="van-notify" />
		<web-view class="web-view" :src="shops_info.link||error"></web-view>
	</view>
</template>

<script>
	import Notify from '@/wxcomponents/vant-weapp/notify/notify'
	export default {
		data: () => ({
			shops_info: {},
			error: 'https://cangzhou.meituan.com/error/404'
		}),
		methods: {
			async getShopsLink(id) {
				const {
					data
				} = await uni.$http.get(`shops/${id}`)
				console.log(data)
				this.shops_info = data
				uni.showToast({
					title: '渲染完成',
					icon: 'none'
				})
			},
			leftClick() {
				uni.switchTab({
					url: '/pages/home/home'
				})
			},
			rightClick() {
				uni.switchTab({
					url: '/pages/profile/profile'
				})
			}
		},
		onLoad: function(options) {
			this.getShopsLink(options.item)
		},
		onShareAppMessage: function() {
			return {
				title: '积点生活',
				path: '/pagespack/pages/link/link?item=1'
			}
		},
		updated: function() {
			Notify({
				color: '#ad0000',
				background: '#ffe1e1',
				message: '欢迎光临'
			})
		}
	}
</script>

<style lang="scss">
	#link {
		position: relative;

		.web-view {
			position: absolute;
			top: 46px;
			left: 0;
			width: 100%;
			height: 100vh;
		}
	}
</style>
