import Vue from 'vue'
import App from './App.vue'
import axios from 'axios'
Vue.config.productionTip = false
Vue.prototype.$axios=axios
new Vue({
  el:'#app',
  beforeCreate(){
  Vue.prototype.$bus=this
},
  render: h => h(App),
})

