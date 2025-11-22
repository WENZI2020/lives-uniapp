<template>
	<view id="home">
		<my-search class="search" bgcolor="#333333" @click="searchClick"></my-search>
		<van-notify id="van-notify" />
		<my-addtips />
		<swiper class="swiper" indicator-dots autoplay circular :style="'height:'+uheight+'px'">
			<swiper-item v-for="item in swiperList" :key="item.id">
				<navigator :url="'/pagespack'+item.link+'&name=沧州宝'">
					<image :src="item.image" @load="imgLoad" @error="imgError('slide')" mode="widthFix" lazy-load webp>
					</image>
				</navigator>
			</swiper-item>
		</swiper>
		<van-row>
			<van-col span="11">
				<image src="/static/img/home_links/link-01.png" mode="widthFix" lazy-load webp></image>
			</van-col>
			<van-col span="11" custom-class="van-col-2">
				<image src="/static/img/home_links/link-02.png" mode="widthFix" lazy-load webp></image>
			</van-col>
		</van-row>
		<van-cell-group>
			<van-cell title="商家推荐" value="更多" size="large" :border="false" clickable />
		</van-cell-group>
		<van-grid column-num="3" clickable>
			<van-grid-item v-for="item in caterList" :key="item.id" :text="item.name"
				:url="'/pagespack/pages/list/list?cat='+item.id+'&name='+item.name">
				<template slot="icon">
					<image :src="item.icon" @error="imgError('cate')" mode="heightFix" lazy-load webp
						style="height:26px"></image>
				</template>
			</van-grid-item>
		</van-grid>
		<van-notice-bar left-icon="volume-o" mode="link" scrollable :text="noticeText" />
		<!-- #ifdef MP -->
		<view class="mid-button" @click="updateSheet(true)">
			<image src="/static/img/tab_icons/release.png" mode="widthFix" lazy-load webp></image>
		</view>
		<!-- #endif -->
		<van-share-sheet :show="sheet" :options="options" cancel-text="╳" title="积点生活" description="填写新内容"
			@close="sheetClose" />
	</view>
</template>

<script>
	import Notify from '@/wxcomponents/vant-weapp/notify/notify'
	import {
		mapState,
		mapMutations
	} from 'vuex'
	export default {
		data: () => ({
			uheight: 0,
			swiperList: [],
			caterList: [],
			noticeText: '美食,洗浴足疗,结婚啦,卡拉OK,找工作,辅导班,汽车保养,租房,装修',
			options: [
				[{
					name: '文字',
					description: '编辑文字',
					icon: 'https://img01.yzcdn.cn/vant/custom-icon-fire.png'
				}, {
					name: '图片',
					description: '上传图片',
					icon: 'poster'
				}, {
					name: '附件',
					description: '插入附件',
					icon: 'link'
				}],
				[{
					name: '微信',
					description: '微信好友',
					icon: 'wechat',
					openType: 'share'
				}, {
					name: '朋友圈',
					description: '微信圈子',
					icon: 'wechat-moments',
					openType: 'share'
				}, {
					name: 'QQ',
					description: 'QQ好友',
					icon: 'qq',
					openType: 'share'
				}, {
					name: '微博',
					description: '微博发布',
					icon: 'weibo',
					openType: 'share'
				}]
			]
		}),
		methods: {
			...mapMutations('Release', ['updateSheet']),
			async getSwiperList() {
				const {
					data
				} = await uni.$http.get('slides')
				console.log(data)
				this.swiperList = data
				uni.showToast({
					title: '渲染完成',
					icon: 'none'
				})
			},
			async getCaterList() {
				const {
					data
				} = await uni.$http.get('categories')
				console.log(data)
				this.caterList = data
				uni.showToast({
					title: '渲染完成',
					icon: 'none'
				})
			},
			imgLoad(e) {
				uni.createSelectorQuery().select('.swiper').boundingClientRect((rect) => {
					this.uheight = rect.width * e.detail.height / e.detail.width
				}).exec()
			},
			imgError(i) {
				if (i === 'slide') {
					this.swiperList.map((item) => {
						item.image = '/static/img/home_slides/slide-' + item.id + '.jpg'
					})
				}
				if (i === 'cate') {
					this.caterList.map((item) => {
						item.icon = '/static/img/home_cates/cate-' + item.id + '.jpg'
					})
				}
			},
			searchClick() {
				uni.navigateTo({
					url: '/pagespack/pages/search/search'
				})
			},
			sheetClose() {
				this.updateSheet(false)
			}
		},
		computed: {
			...mapState('Release', ['sheet'])
		},
		onLoad: function(options) {
			this.getSwiperList()
			this.getCaterList()
		},
		onShareAppMessage: function() {
			return {
				title: '积点生活',
				path: '/pages/home/home'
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
	#home {
		position: relative;

		image {
			width: 100%;
		}

		.search {
			position: sticky;
			top: 0;
			left: 0;
			z-index: 999;
		}

		.swiper {
			background: #f7f7f7;
		}

		.mid-button {
			position: fixed;
			left: 0;
			right: 0;
			bottom: calc(var(--window-bottom) - 45px);
			z-index: 999;
			width: 80px;
			height: 60px;
			max-width: 540px;
			margin: 0 auto;
			text-align: center;

			image {
				width: 41px;
				height: 41px;
			}
		}

		/deep/ .van-col {
			margin: 26upx 16upx;
		}

		/deep/ .van-col-2 {
			float: right;
		}

		/deep/ .van-popup {
			position: fixed;
			left: auto;
			right: auto;
			bottom: var(--window-bottom);
			z-index: 996;
			width: 100%;
			max-width: 540px;

			image {
				width: 48px;
			}
		}
	}
</style>
