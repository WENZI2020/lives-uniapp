<template>
	<view id="detail">
		<van-tabs @change="tabsClickI" :active="current" animated swipeable border line-width="40px">
			<van-tab v-for="(v,i) in shops_title" :key="i" :title="v"></van-tab>
		</van-tabs>
		<van-notify id="van-notify" />
		<swiper class="swiper" indicator-dots autoplay circular :style="'height:'+uheight+'px'">
			<swiper-item v-for="(v,i) in shops_info.images" :key="i">
				<view @click="swiperClick(i)">
					<image :src="v" @load="imgLoad" mode="widthFix" lazy-load webp></image>
				</view>
			</swiper-item>
		</swiper>
		<view class="main">
			<view class="main-item-1">金牌</view>
			<view class="main-item-2">
				<view>
					<van-tag color="#ffe1e1" text-color="#ad0000">{{shops_info.tags[0]}}</van-tag>
					<text v-text="'\t'+shops_info.name"></text>
					<view v-text="shops_info.introduction"></view>
				</view>
				<view :class="isCollect?'right ra':'right rb'" @click="setCollect">
					<van-icon :name="isCollect?'star':'star-o'" />
					<text :style="isCollect?'color:#0000c0':'color:#888'">收藏</text>
				</view>
			</view>
			<view class="main-item-3">
				<text v-text="shops_info.supportService"></text>
			</view>
		</view>
		<van-cell-group>
			<van-cell icon="phone-o" title="电话" :label="shops_info.phone" required center clickable is-link />
			<van-cell icon="location-o" title="地址" :label="shops_info.address" required center clickable is-link />
			<van-cell icon="tosend" title="营业时间" :label="shops_info.businessHours" required center clickable is-link />
			<van-cell class="list" title="其他" value="查看全部" :border="false" clickable is-link />
		</van-cell-group>
		<view class="more">
			<text class="text" space="emsp">——— 点评({{shops_info.comments.length}}) ———</text>
			<view class="more-item-1">
				<van-rate :value="shops_info.score|toFraction" readonly />
			</view>
			<view class="more-item-2" v-for="(v,i) in shops_info.comments" :key="i">
				<view class="title">
					<text v-text="v.name"></text>
					<text v-text="(v.rating||'0%')+'(+1)'" class="title-2"></text>
					<text v-text="v.date" class="title-3"></text>
					<van-rate :value="(v.rating||'0%').replace('%','')|toFraction" readonly size="26rpx" />
				</view>
				<view class="content" v-text="v.content"></view>
				<van-grid column-num="3">
					<van-grid-item v-for="(v1,i1) in v.images" :key="i1" use-slot>
						<image :src="v1.replace('w.h', '1080.1080')" mode="widthFix" lazy-load webp></image>
					</van-grid-item>
				</van-grid>
			</view>
		</view>
		<van-goods-action>
			<van-goods-action-button text="查看页面" :url="'/pagespack/pages/link/link?item='+shops_info.id"
				link-type="redirectTo" />
		</van-goods-action>
	</view>
</template>

<script>
	import Notify from '@/wxcomponents/vant-weapp/notify/notify'
	import {
		mapState
	} from 'vuex'
	export default {
		data: () => ({
			value: 3,
			uheight: 0,
			utop: 0,
			utop1: 0,
			current: 0,
			isCollect: false,
			shops_title: ['商家', '点评', '其他'],
			shops_info: {
				name: '',
				introduction: '',
				supportService: '未知的服务支持',
				tags: ['无标签'],
				images: [],
				comments: []
			}
		}),
		methods: {
			async getShopsDetail(id) {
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
			imgLoad(e) {
				uni.createSelectorQuery().select('.swiper').boundingClientRect((rect) => {
					var uheight = rect.width * e.detail.height / e.detail.width
					this.uheight < uheight ? this.uheight = uheight : ''
				}).exec()
			},
			swiperClick(i) {
				uni.previewImage({
					current: i,
					loop: true,
					indicator: 'number',
					urls: this.shops_info.images
				})
			},
			tabsClickI(e) {
				if (e.detail.index === 0) {
					uni.pageScrollTo({
						scrollTop: 0
					})
				} else if (e.detail.index === 1) {
					uni.pageScrollTo({
						scrollTop: this.utop
					})
				} else if (e.detail.index === 2) {
					uni.pageScrollTo({
						scrollTop: this.utop1
					})
				}
			},
			setCollect() {
				if (!this.token) {
					uni.showToast({
						title: '未注册登录',
						icon: 'none'
					})
				} else {
					this.isCollect = !this.isCollect
				}
			}
		},
		computed: {
			...mapState('User', ['token'])
		},
		filters: {
			toFraction(num) {
				return Number(num) * 5 / 100
			}
		},
		onLoad: function(options) {
			this.uid = options.item
			this.getShopsDetail(options.item)
		},
		onPageScroll: function(e) {
			if (e.scrollTop < this.utop) {
				this.current = 0
			} else if (e.scrollTop >= this.utop) {
				this.current = 1
			}
		},
		onShareAppMessage: function() {
			return {
				title: '积点生活',
				path: '/pagespack/pages/detail/detail?item=' + this.uid
			}
		},
		mounted: function() {
			uni.createSelectorQuery().select('.more').boundingClientRect((rect) => {
				this.utop = rect.width + rect.top
			}).exec()
			uni.createSelectorQuery().select('.list').boundingClientRect((rect) => {
				this.utop1 = rect.width + rect.top
			}).exec()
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
	#detail {
		position: relative;
		padding-bottom: 50px;

		image {
			width: 100%
		}

		.swiper {
			background: #f7f7f7;
		}

		/deep/ .van-tabs {
			position: sticky;
			top: 0;
			left: 0;
			z-index: 999;
		}

		/deep/ .van-goods-action {
			position: fixed;
			left: auto;
			right: auto;
			bottom: 0;
			z-index: 999;
			width: 100%;
			max-width: 540px;
		}

		/deep/ .van-button {
			width: 100%;
		}

		.main {
			padding: 10px;

			.main-item-1 {
				font-size: 36upx;
				color: #c00000;
				padding: 20upx 0;
			}

			.main-item-2 {
				display: flex;
				justify-content: space-between;
				font-size: 26upx;

				.right {
					display: flex;
					flex-shrink: 0;
					flex-direction: column;
					align-items: center;
					justify-content: center;
					font-size: 24upx;
					width: 240upx;
					margin-left: 10px;
					border-left: 2upx solid #efefef;
				}

				.ra {
					/deep/ .van-icon {
						font-size: 17px;
						color: #0000c0;
					}
				}

				.rb {
					/deep/ .van-icon {
						font-size: 17px;
						color: #888888;
					}
				}
			}

			.main-item-3 {
				display: flex;
				font-size: 24upx;
				justify-content: center;
				color: #444444;
				padding: 20upx 0;
			}
		}

		.more {
			background: #f7f7f7;

			.text {
				display: block;
				font-size: 24upx;
				text-align: center;
				color: #444444;
				padding: calc(20upx + 10px) 0;
			}

			.more-item-1 {
				height: 44px;
				line-height: 44px;
				text-align: center;
				background: #ffffff;
				border-width: 1px 0;
			}

			.more-item-2 {
				padding: 10px;
				background: #ffffff;
				border-top: 1px solid #ebedf0;

				.title {
					display: flex;
					flex-wrap: wrap;
					justify-content: space-between;
					font-size: 26upx;

					text {
						display: block;
						width: 50%;
					}

					.title-2 {
						text-align: right;
						color: #ee0a24;
					}

					.title-3 {
						color: #888888;
					}
				}

				.content {
					padding: 20upx 0;
					font-size: 26upx;
				}
			}
		}
	}
</style>
