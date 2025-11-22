export default {
	state: () => ({
		sheet: false,
	}),
	getters: {},
	mutations: {
		updateSheet(state, sheet) {
			state.sheet = sheet
		}
	},
	actions: {},
	namespaced: true
}
