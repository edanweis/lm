import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import vuetify from './plugins/vuetify';

import Cloudinary from 'cloudinary-vue';
import AsyncComputed from 'vue-async-computed'


import VueMasonry from 'vue-masonry-css'
Vue.use(VueMasonry);

// import Lazyload from "vue-lazyload-img"
// Vue.use(Lazyload,{
//     // default false, recommand true
//     fade: true,
//     // it's better not set the speed now (because cellphones perfomance is better)
//     // this option make images show slower
//     // but if you open it, it does save network traffic data
//     // speed: 20,
//     // default 300, mostly, it's not necessary to set it
//     time: 300,
//     // unit:px, default 0, it allows the lazyload manager loads images(vertical) before an image appeard in screen
//     preload: 500,
// })

// import AutoResponsive from 'autoresponsive-vue';

// Vue.use(AutoResponsive);


import VueResizeText from 'vue-resize-text';

Vue.use(VueResizeText)

Vue.use(AsyncComputed)

Vue.use(Cloudinary, {	
  configuration: {
    cloudName: "edan",
    api_key: process.env.VUE_APP_cloudinary
  }
});

Vue.config.productionTip = false

new Vue({
  router,
  store,
  vuetify,
  render: h => h(App)
}).$mount('#app')
