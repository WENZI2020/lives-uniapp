<template>
	<view id="profile">
		<my-login v-if="!token"></my-login>
		<my-user v-else></my-user>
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
	import {
		mapState,
		mapMutations
	} from 'vuex'
	export default {
		data: () => ({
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
			sheetClose() {
				this.updateSheet(false)
			}
		},
		computed: {
			...mapState('User', ['token']),
			...mapState('Release', ['sheet'])
		},
		onLoad: function(options) {}
	}
</script>

<style lang="scss">
	#profile {
		position: relative;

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
