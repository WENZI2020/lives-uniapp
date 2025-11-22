<template>
	<view class="my-search" :style="'background:'+bgcolor">
		<view @click="$emit('click')">
			<van-icon name="search" />
			<text>搜索</text>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			bgcolor: {
				type: String,
				default: "#c00000"
			}
		},
		data: () => ({}),
		methods: {},
		onLoad: function(options) {}
	}
</script>

<style lang="scss">
	.my-search {
		position: relative;
		height: 72upx;
		padding: 14upx 10px;

		view {
			display: flex;
			justify-content: center;
			align-items: center;
			height: inherit;
			border-radius: 36upx;
			background: #ffffff;

			/deep/ .van-icon {
				font-size: 17px;
			}

			text {
				margin-left: 5px;
				font-size: 15px;
			}
		}
	}
</style>
