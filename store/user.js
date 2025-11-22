export default {
	state: () => ({
		token: uni.getStorageSync('token') || '',
		user: JSON.parse(uni.getStorageSync('user') || '{}'),
		address: JSON.parse(uni.getStorageSync('addr') || '{}'),
		redirect: JSON.parse(uni.getStorageSync('redir') || '{}')
	}),
	getters: {
		addrInfo(state) {
			const {
				provinceName,
				cityName,
				countyName,
				detailInfo
			} = state.address
			return provinceName + cityName + countyName + detailInfo
		}
	},
	mutations: {
		updateUser(state, user) {
			state.user = user
			uni.setStorageSync('user', JSON.stringify(state.user))
		},
		updateToken(state, token) {
			state.token = token
			uni.setStorageSync('token', state.token)
		},
		updateAddr(state, addr) {
			state.address = addr
			uni.setStorageSync('addr', JSON.stringify(state.address))
		},
		updateRedir(state, redir) {
			state.redirect = redir
			uni.setStorageSync('redir', JSON.stringify(state.redirect))
		}
	},
	actions: {},
	namespaced: true
}
