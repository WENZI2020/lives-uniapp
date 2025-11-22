import Vue from 'vue'
import Vuex from 'vuex'
import release from './release.js'
import user from './user.js'

Vue.use(Vuex)
const store = new Vuex.Store({
	modules: {
		Release: release,
		User: user
	}
})
export default store
