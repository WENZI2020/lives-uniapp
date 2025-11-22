<template>
	<view id="search">
		<van-search show-action label="搜索" shape="round" placeholder="请输入搜索内容" @change="searchChange"
			@search="searchConfirm($event)" @cancel="searchCancel" />
		<view class="hist">
			<view class="title">
				<text>搜索历史</text>
				<van-icon name="delete-o" @click="deleteClick" />
			</view>
			<view class="content">
				<van-tag v-for="(v,i) in histList" :key="i" round size="medium">
					<text @click="searchConfirm(v)" v-text="v"></text>
				</van-tag>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data: () => ({
			words: '',
			histList: [],
			timer: null
		}),
		methods: {
			searchChange(e) {
				clearTimeout(this.timer)
				this.timer = setTimeout(() => {
					this.words = e.detail.trim()
					if (this.words) {
						this.histList.unshift(this.words)
						uni.setStorageSync('history', JSON.stringify(Array.from(new Set(this.histList))))
					}
				}, 500)
			},
			searchConfirm(e) {
				var name = typeof e === 'object' ? e.detail.trim() : e
				uni.navigateTo({
					url: '/pagespack/pages/list/list?query=' + name
				})
			},
			searchCancel() {
				uni.navigateBack()
			},
			deleteClick() {
				this.histList = []
				uni.setStorageSync('history', '[]')
			}
		},
		onLoad: function(options) {
			this.histList = JSON.parse(uni.getStorageSync('history') ||
				'["uni-app","mini program","quick app","h5 website"]')
		}
	}
</script>

<style lang="scss">
	#search {
		position: relative;

		/deep/ .van-search {
			position: sticky;
			top: 0;
			left: 0;
			z-index: 999;
			border-bottom: 2upx solid #efefef;
			background: #ffffff;
		}

		.sug {
			padding: 0 5px;

			view {
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding: 26upx 0;
				border-bottom: 2upx solid #efefef;

				.text {
					font-size: 24upx;
					text-overflow: ellipsis;
					white-space: nowrap;
					overflow: hidden;
					margin-right: 3px;
				}
			}
		}

		.hist {
			padding: 0 5px;

			.title {
				display: flex;
				align-items: center;
				justify-content: space-between;
				font-size: 26upx;
				height: 80upx;
				border-bottom: 2upx solid #efefef;

				/deep/ .van-icon {
					font-size: 17px;
				}
			}

			.content {
				display: flex;
				flex-wrap: wrap;

				/deep/ .van-tag {
					margin: 5px 5px 0 0;
				}
			}
		}
	}
</style>
