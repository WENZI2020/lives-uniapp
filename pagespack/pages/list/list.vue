<template>
	<view id="list">
		<my-search class="search" bgcolor="#f8f8f8" @click="searchClick"></my-search>
		<van-notify id="van-notify" />
		<navigator v-for="item in shopsList" :key="item.id" :url="'/pagespack/pages/detail/detail?item='+item.id">
			<van-card :thumb="item.images[0]||empty" thumb-mode="aspectFill" lazy-load
				:title="item.name" :tag="item.tags[0]||'无标签'" :num="item.score"
				:origin-price="item.supportService">
				<template slot="desc">
					<view v-text="'电话：'+item.phone"></view>
					<view v-text="'地址：'+item.address"></view>
					<view v-text="'营业时间：'+item.businessHours"></view>
				</template>
			</van-card>
		</navigator>
		<van-divider contentPosition="center">
			<van-loading size="17px" v-show="!status">正在加载 ...</van-loading>{{status}}
		</van-divider>
	</view>
</template>

<script>
	import Notify from '@/wxcomponents/vant-weapp/notify/notify'
	export default {
		data: () => ({
			cid: null,
			queryInfo: {
				q: '',
				_page: 1,
				_limit: 10
			},
			shopsList: [],
			total: 0,
			status: '上拉显示更多',
			isLoading: false,
			empty: 'https://img01.yzcdn.cn/vant/empty-image-default.png'
		}),
		methods: {
			async getShopsList(callback) {
				this.isLoading = true
				this.status = ''
				uni.showNavigationBarLoading()
				var data = null
				if (this.cid instanceof Array) {
					var shopsList1 = []
					var total1 = 0
					for (let item of this.cid) {
						data = await uni.$http.get(`categories/${item}/shops`, this.queryInfo)
						shopsList1 = [...shopsList1, ...data.data]
						total1 += Number(data.header['x-total-count'])
					}
					this.shopsList = [...this.shopsList, ...shopsList1]
					this.total = total1
				} else {
					data = await uni.$http.get(`categories/${this.cid}/shops`, this.queryInfo)
					console.log(data.data)
					this.shopsList = [...this.shopsList, ...data.data]
					this.total = data.header['x-total-count']
				}
				this.isLoading = false
				this.status = '上拉显示更多'
				uni.hideNavigationBarLoading()
				uni.showToast({
					title: '渲染完成',
					icon: 'none'
				})
				callback && callback()
			},
			searchClick() {
				uni.navigateTo({
					url: '/pagespack/pages/search/search'
				})
			}
		},
		onLoad: function(options) {
			uni.setNavigationBarTitle({
				title: options.name ? `"${options.name}"` : options.query
			})
			this.cid = options.cat || [1, 2, 3, 4, 5, 6, 7, 8, 9]
			this.queryInfo.q = options.query || ''
			this.getShopsList()
		},
		onPullDownRefresh: function() {
			this.isLoading = false
			this.queryInfo._page = 1
			this.shopsList = []
			this.total = 0
			this.getShopsList(() => {
				uni.stopPullDownRefresh()
				uni.showToast({
					title: '页面刷新了'
				})
			})
		},
		onReachBottom: function() {
			if (!this.isLoading) {
				this.queryInfo._page += 1
				this.getShopsList()
			}
			if (this.total <= this.queryInfo._page * this.queryInfo._limit) {
				this.status = '没有更多数据'
				uni.showToast({
					title: '页面到底了'
				})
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
	#list {
		position: relative;

		.search {
			position: sticky;
			top: 0;
			left: 0;
			z-index: 999;
		}

		/deep/ .van-card__tag {
			position: absolute;
			left: 0;
		}

		/deep/ .van-card__img {
			background: #ffffff;
		}

		/deep/ .van-divider {
			margin: 0px auto;
			padding: 16px 0;
		}
	}
</style>
