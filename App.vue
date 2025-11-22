<script>
	import {
		mapMutations
	} from 'vuex'
	export default {
		methods: {
			...mapMutations('Release', ['updateSheet'])
		},
		onLaunch: function() {
			uni.onTabBarMidButtonTap(() => {
				this.updateSheet(true)
			})
		}
	}
</script>

<style>
	@import "@/wxcomponents/vant-weapp/common/index.wxss";
</style>
