<template>
<v-container fluid class="pa-10 wrapper" >
  <v-row >
    <v-col cols="12" sm="12" >
      <p class="text-center titlefont" v-resize-text="{ratio:1.3, minFontSize: '30px', maxFontSize: '60px'}" >CONTEMPORARY JADE SCULPTURE</p>

    </v-col>
  </v-row>

  <v-row align="center">
    <v-col align="center">
      <img style="width: 100%; max-width: 800px" v-preview:scope-a :data-src="'https://res.cloudinary.com/edan/image/upload/c_scale,w_auto,dpr_auto/v1578630977/lauriemiller/jade/2458328_orig_dk441o.jpg'" class="cld-responsive mt-3"/>
      
    </v-col>
  </v-row>
  <v-row>
    <v-col cols="12" >
  <masonry
    :cols="{default: 6, 1000: 5, 700: 4, 600: 3, 500: 2, 400: 2}"
    :gutter="{default: '15px', 700: '15px'}"
     style="">
     <img v-for="p in images" v-preview:scope-a :data-src="p.src" :data-origin="p.origin" sizes="100vw" :title="p.title" :alt="p.title" style="max-width: 100%" class="my-1 cld-responsive"/>
    </masonry>
    </v-col>
  </v-row>
  <v-row >
    <v-col cols="12" md="2"></v-col>
    <v-col cols="12" sm="12" md="8"  class="body-1 font-weight-light bodyfont">

      <p class="title text-left" >Tasmanian and Australian Jade, Nephrite. <br/>Political paintings and artwork</p>

      <p class="">
        Jade [Nephrite] is a semiprecious gem stone and the toughest material found in the universe. Diamonds are  harder, but jade is tougher, in that if you hit a Diamond it will shatter, whereas Jade will not. Jade is unlike any other found material, it is the only stone made of microscopic interlocking fiber, highly compressed with intense heat over one and a half billion years ago, giving the stone its extreme toughness, It is also very hard, and very dense, rendering the stone heavy, resistant to wear, and able to take a high polish.</p>
        <p class="">
        Jade was first discovered in Australia in 1947.  Australia has the largest deposits of the highest quality black [dark green] Jade in the world. however colors  in Australian Jade range from white, through blue greens to dark green, sold as Black Jade.
      </p>
      <p class="">
        This is the one of the few studios working Australian Jade into fine art pieces, and one of the few Jade studios in the world producing fine art pieces in that material. Titanium, complimentary to Jade, is the toughest, lightest, strongest material made by man. It is well suited to sit alongside Jade.</p>
        <p class="">
        These are eminently collectable pieces of art carved from individual rough gemstones of Australian Jade quarried in  South Australia. N.S.W. and Tasmania.
      </p>

      <p>
        Photography by <a href="mailto:charlie.ford5@gmail.com">Charlie Ford</a>
      </p>
        
      <cv-table></cv-table>
    </v-col>
    
  </v-row>
</v-container>
</template>

<script>
import Vuex from 'vuex'
// import {CldImage} from 'cloudinary-vue'
import axios from 'axios'
import CvTable from '../components/CvTable.vue'
import Vue from 'vue'
import createPreviewDirective from "vue-photoswipe-directive";

import PhotoSwipe from 'photoswipe/dist/photoswipe'
import PhotoSwipeUI from 'photoswipe/dist/photoswipe-ui-default'
import 'photoswipe/dist/photoswipe.css'
import 'photoswipe/dist/default-skin/default-skin.css'
import ResizeText from 'vue-resize-text'
import cloudinary from 'cloudinary-core';
var cl = new cloudinary.Cloudinary({cloud_name: "edan", secure: true})
var get = require('lodash.get');

export default {

  name: '',
  props: [''],
  directives: {
    ResizeText,
    preview: createPreviewDirective({
    }, PhotoSwipe, PhotoSwipeUI)
  },
  components: {
    CvTable
  },
  data () {
    return {
      fetched: false,
      cl,
      content: null
    }
  },
  mounted(){
  
  },
  created(){

    if (window.location.href.includes('101jadebowls') || window.location.href.includes('localhost') ) {
      this.content = '101jadebowls'
    } 
    if (window.location.href.includes('lauriemiller') ) {
      this.content = 'lauriemillerjade'
    }

  },
  asyncComputed:{
	
  images: {
    get(){
      var self = this
      return axios.get(this.cl.url(`${this.content}.json`, {type: "list"})).then(res=> {
        self.fetched = Math.random()
        return this.mapResponse(res)
      })
    },
    // default(){
    //   return {thumbnail: require('@/assets/images/duplicates/0 (8).jpg')}
    // }
  },
  
  },
  computed:{

  },
  watch:{
    fetched(val){
      if(val){
        Vue.nextTick()
          .then(()=>{
            this.cl.responsive();
          })        
      }
    }

  },
  methods:{
	...Vuex.mapMutations([]), 
	...Vuex.mapActions([]), 

  mapResponse(res){
    return res.data.resources.map(e=>{
      console.log(get(e, 'context.custom.caption', ''))
      var w_small = (this.$vuetify.breakpoint.width*.1).toFixed(0)
      var w = this.$vuetify.breakpoint.width.toFixed(0)
      return {
        origin: `http://res.cloudinary.com/edan/image/upload/c_scale,w_iw,dpr_auto/v1/${e.public_id}`,
        src: `http://res.cloudinary.com/edan/image/upload/c_scale,w_auto,dpr_auto/v1/${e.public_id}`,
        publicId: e.public_id,
        title: get(e, 'context.custom.caption', ' ')
      }
    })
  }

  },
  beforeDestroy(){
  
  }
}
</script>

<style>

.wrapper{
  background-color: #171612 !important;
  
}

html{
  background-color: #171612 !important;
}

.pswp__share-tooltip, .pswp__counter{
  font-family: Roboto;
}

.bodyfont{
  font-family: 'Roboto', sans-serif;
  color: #EEEEEE;
}

.pswp__caption__center{
  font-family: 'Roboto', sans-serif;
  font-size: 1.3em;
}

.titlefont{
  font-family: 'CircularStdBook' !important;
}

@font-face {
    font-family: 'CircularStdBook';
    src: url('../assets/CircularStdBook.eot');
    src: url('../assets/CircularStdBook.eot') format('embedded-opentype'),
         url('../assets/CircularStdBook.woff2') format('woff2'),
         url('../assets/CircularStdBook.woff') format('woff'),
         url('../assets/CircularStdBook.ttf') format('truetype'),
         url('../assets/CircularStdBook.svg#CircularStdBook') format('svg');
}

</style>