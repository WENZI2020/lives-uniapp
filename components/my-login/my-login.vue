<template>
	<view class="my-login">
		<view class="logo" :style="'height:'+uheight+'px'">
			<image class="image" src="/static/img/avatar.png" mode="widthFix" lazy-load webp></image>
			<button type="warn" :loading="isloading" size="mini" @login="getUserInfo" @click="getUserInfo">立即登录</button>
			<button type="default" :loading="isloading" size="mini" @click="getTouristInfo" class="last">游客登录</button>
			<my-vaptcha v-if="isvaptcha" :vid="vid" @receive="vaptReceive"></my-vaptcha>
			<text class="text">登录则代表同意《隐私保护政策》</text>
		</view>
		<view class="bgimg"></view>
	</view>
</template>

<script>
	import {
		mapState,
		mapMutations
	} from 'vuex'
	export default {
		data: () => ({
			isloading: false,
			isvaptcha: false,
			vid: '5b4d9c33a485e50410192331&',
			uheight: 0
		}),
		methods: {
			...mapMutations('User', ['updateUser', 'updateToken', 'updateRedir']),
			async getUserInfo() {
				this.isloading = true
				// #ifdef H5
				uni.showModal({
					title: '提示',
					content: '请在非网页载体打开链接',
					complete: () => {
						this.isloading = false
					}
				})
				// #endif
				// #ifndef H5
				var data = null
				var error = null
				if (uni.getUserProfile) {
					[error, data] = await uni.getUserProfile({
						desc: '获取头像昵称',
						lang: 'zh_CN'
					}).catch(err => err)
				} else {
					[error, data] = await uni.getUserInfo({
						withCredentials: true,
						lang: 'zh_CN'
					}).catch(err => err)
				}
				this.isloading = false
				console.log(error, data)
				if (data && (data.errMsg === 'getUserInfo:ok' || data.errMsg === 'getUserProfile:ok')) {
					this.updateUser(data.userInfo)
					this.getAccessToken(data)
				}
				if (error && (error.errMsg === 'getUserInfo:fail auth deny' || error.errMsg ===
						'getUserProfile:fail auth deny')) {
					uni.showToast({
						title: '授权失败',
						icon: 'none'
					})
				}
				// #endif
			},
			async getAccessToken(user) {
				const [error, data] = await uni.login().catch(err => err)
				console.log(error, data)
				if (error && error.errMsg !== 'login:ok') {
					uni.showToast({
						title: '登录异常',
						icon: 'none'
					})
				}
				/* const {
					data: resData
				} = await uni.$http.post('users/wxlogin', {
					code: data.code,
					encryptedData: user.encryptedData,
					iv: user.iv,
					rawData: user.rawData,
					signature: user.signature
				}) */
				uni.showToast({
					title: '授权成功',
					icon: 'none'
				})
				this.updateToken(data.code)
				this.redirect.openType ? this.useRedirect() : ''
			},
			getTouristInfo() {
				this.isloading = true
				this.isvaptcha = true
			},
			vaptReceive(res) {
				this.isloading = false
				this.isvaptcha = false
				if (res.signal === 'error') {
					uni.showToast({
						title: '登录异常',
						icon: 'none'
					})
				} else if (res.signal === 'cancel') {
					uni.showToast({
						title: '验证失败',
						icon: 'none'
					})
				} else if (res.signal === 'pass') {
					uni.showToast({
						title: '验证成功',
						icon: 'none'
					})
					console.log(res.data)
					this.updateToken(res.data.token)
					this.redirect.openType ? this.useRedirect() : ''
				}
			},
			useRedirect() {
				uni[this.redirect.openType]({
					url: this.redirect.url,
					delta: this.redirect.delta,
					complete: () => {
						this.updateRedir({})
					}
				})
			}
		},
		computed: {
			...mapState('User', ['redirect'])
		},
		onLoad: function(options) {},
		mounted: function() {
			this.uheight = uni.getSystemInfoSync().windowHeight - 65
		}
	}
</script>

<style lang="scss">
	.my-login {
		position: relative;
		padding-bottom: 50px;

		.logo {
			display: flex;
			flex-direction: column;
			align-items: center;
			padding-top: 30upx;

			.image {
				width: 100px;
				height: 100px;
				margin: 4px 0;
			}

			button {
				width: 90%;
				margin: 30upx 0;
				border-radius: 50px;
			}

			.last {
				margin-top: 0;
			}

			.text {
				color: #afafaf;
				font-size: 24upx;
			}
		}

		.bgimg {
			position: fixed;
			left: auto;
			bottom: var(--window-bottom);
			z-index: -1;
			width: 100%;
			max-width: 540px;
			height: 50px;
			overflow: hidden;

			&::after {
				content: '';
				display: block;
				height: 100px;
				border-radius: 100%;
				background: #afafaf;
			}
		}
	}
</style>
