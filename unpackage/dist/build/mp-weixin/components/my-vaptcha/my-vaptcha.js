(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["components/my-vaptcha/my-vaptcha"],{"0727":function(t,e,n){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var a={name:"vaptcha",props:{vid:{type:String},scene:{type:Number,default:0},lang:{type:String,default:"zh-CN"},area:{type:String,default:"cn"}},data:function(){return{webViewSrc:""}},created:function(){""!==this.vid&&this.showWebView()},mounted:function(){},methods:{showWebView:function(){var t="auto"===this.area?"cn":this.area;this.webViewSrc="https://v-"+t+".vaptcha.com/uniapp/view.html?vid="+this.vid+"&scene="+this.scene+"&lang="+this.lang+"&area="+t},reciveMessage:function(t){console.log("回调成功")}}};e.default=a},9541:function(t,e,n){"use strict";var a;n.d(e,"b",(function(){return i})),n.d(e,"c",(function(){return r})),n.d(e,"a",(function(){return a}));var i=function(){var t=this,e=t.$createElement;t._self._c},r=[]},b327:function(t,e,n){"use strict";n.r(e);var a=n("9541"),i=n("d549");for(var r in i)"default"!==r&&function(t){n.d(e,t,(function(){return i[t]}))}(r);var u,c=n("f0c5"),o=Object(c["a"])(i["default"],a["b"],a["c"],!1,null,null,null,!1,a["a"],u);e["default"]=o.exports},d549:function(t,e,n){"use strict";n.r(e);var a=n("0727"),i=n.n(a);for(var r in a)"default"!==r&&function(t){n.d(e,t,(function(){return a[t]}))}(r);e["default"]=i.a}}]);
;(global["webpackJsonp"] = global["webpackJsonp"] || []).push([
    'components/my-vaptcha/my-vaptcha-create-component',
    {
        'components/my-vaptcha/my-vaptcha-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('543d')['createComponent'](__webpack_require__("b327"))
        })
    },
    [['components/my-vaptcha/my-vaptcha-create-component']]
]);
