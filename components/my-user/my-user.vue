<template>
	<view class="my-user">
		<view class="logo">
			<image class="avatarurl" :src="user.avatarUrl || img" mode="widthFix" lazy-load webp></image>
			<text class="nickname" v-text="user.nickName || '游客'"></text>
		</view>
		<view class="panel-1">
			<view class="panel-item" v-for="(item, i) in panel1Opts" :key="i">
				<text class="first" v-text="item.info"></text>
				<text v-text="item.text"></text>
			</view>
		</view>
		<view class="panel-2">
			<view class="title">
				<text>我的订单</text>
				<text class="right">全部</text>
			</view>
			<view class="content">
				<view class="panel-item" v-for="(item, i) in panel2Opts" :key="i">
					<image :src="item.icon" lazy-load webp></image>
					<text v-text="item.text"></text>
				</view>
			</view>
		</view>
		<view class="panel-3">
			<view class="panel-item" v-for="(item, i) in panel3Opts" :key="i" @click="logout">
				<van-icon :name="item.type" />
				<text class="text" v-text="item.text"></text>
				<van-icon class="right" name="arrow" />
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mapState,
		mapMutations
	} from 'vuex'
	export default {
		data: () => ({
			img: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
			panel1Opts: [{
				info: 0,
				text: '商家收藏'
			}, {
				info: 0,
				text: '打卡签到'
			}, {
				info: 0,
				text: '浏览记录'
			}],
			panel2Opts: [{
				icon: '/static/img/my_icons/icon3.png',
				text: '待付款'
			}, {
				icon: '/static/img/my_icons/icon2.png',
				text: '待发货'
			}, {
				icon: '/static/img/my_icons/icon2.png',
				text: '待收货'
			}, {
				icon: '/static/img/my_icons/icon4.png',
				text: '待评价'
			}, {
				icon: '/static/img/my_icons/icon3.png',
				text: '退款中'
			}],
			panel3Opts: [{
				type: 'flag-o',
				text: '收货地址'
			}, {
				type: 'question-o',
				text: '常见问题'
			}, {
				type: 'info-o',
				text: '关于我们'
			}]
		}),
		methods: {
			...mapMutations('User', ['updateToken', 'updateUser', 'updateAddr']),
			logout() {
				uni.showModal({
					title: '提示',
					content: '是否需要登出?',
					success: (res) => {
						if (res.confirm) {
							this.updateToken('')
							this.updateUser({})
							this.updateAddr({})
						}
					}
				})
			}
		},
		computed: {
			...mapState('User', ['user'])
		},
		onLoad: function(options) {}
	}
</script>

<style lang="scss">
	.my-user {
		position: relative;
		padding-bottom: 50px;
		background: #f4f4f4;

		.logo {
			display: flex;
			flex-direction: column;
			align-items: center;
			height: 400upx;
			padding-top: 30upx;
			background: #00c000;

			.avatarurl {
				width: 100px;
				height: 100px;
				margin: 4px 0;
				box-shadow: 0 1px 5px #666;
				border: 2px solid #fff;
				border-radius: 50px;
			}

			.nickname {
				margin-top: 20upx;
				color: #fff;
				font-size: 32upx;
				font-weight: bold;
			}
		}

		.panel-1 {
			display: flex;
			position: relative;
			top: -70upx;
			margin: 0 10px 16upx;
			border-radius: 4px;
			background: #fff;

			.panel-item {
				flex-grow: 1;
				padding: 20upx 0;
				text-align: center;

				text {
					display: block;
					font-size: 26upx;
				}

				.first {
					font-size: 38upx;
				}
			}
		}

		.panel-2 {
			margin: 0 10px 16upx;
			border-radius: 4px;
			background: #fff;

			.title {
				padding: 0 10px;
				font-size: 30upx;
				line-height: 90upx;
				border-bottom: 2upx solid #f4f4f4;

				.right {
					float: right;
				}
			}

			.content {
				display: flex;

				.panel-item {
					flex-grow: 1;
					padding: 20upx 0;
					text-align: center;

					image {
						width: 35px;
						height: 35px;
					}

					text {
						display: block;
						font-size: 26upx;
					}
				}
			}
		}

		.panel-3 {
			margin: 0 10px 16upx;
			border-radius: 4px;
			background: #fff;

			.panel-item {
				padding: 0 10px;
				font-size: 30upx;
				line-height: 90upx;
				border-bottom: 2upx solid #f4f4f4;

				.text {
					padding-left: 6px;
				}

				.right {
					float: right;
				}

				/deep/ .van-icon {
					font-size: 17px;
					line-height: 90upx;
				}
			}
		}
	}
</style>
