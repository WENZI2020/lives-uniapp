(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["components/my-addtips/my-addtips"],{"4eab4":function(t,e,n){"use strict";n.r(e);var u=n("a2e3"),i=n("e0dd");for(var a in i)"default"!==a&&function(t){n.d(e,t,(function(){return i[t]}))}(a);n("508a");var r,o=n("f0c5"),d=Object(o["a"])(i["default"],u["b"],u["c"],!1,null,"5fabd218",null,!1,u["a"],r);e["default"]=d.exports},"508a":function(t,e,n){"use strict";var u=n("7752"),i=n.n(u);i.a},7752:function(t,e,n){},a2e3:function(t,e,n){"use strict";var u;n.d(e,"b",(function(){return i})),n.d(e,"c",(function(){return a})),n.d(e,"a",(function(){return u}));var i=function(){var t=this,e=t.$createElement;t._self._c},a=[]},e0dd:function(t,e,n){"use strict";n.r(e);var u=n("ed01"),i=n.n(u);for(var a in u)"default"!==a&&function(t){n.d(e,t,(function(){return u[t]}))}(a);e["default"]=i.a},ed01:function(t,e,n){"use strict";(function(t){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var n="SHOW_TIP",u={data:function(){return{showTip:!1}},mounted:function(){var e=this;this.showTip=!t.getStorageInfoSync().keys.includes(n),setTimeout((function(){e.showTip=!1}),1e3*this.duration)},props:{tip:{type:String,default:"点击「添加小程序」，下次访问更便捷",required:!1},duration:{type:Number,default:5,required:!1}},methods:{hideTip:function(){t.setStorageSync(n,!0),this.showTip=!1}}};e.default=u}).call(this,n("543d")["default"])}}]);
;(global["webpackJsonp"] = global["webpackJsonp"] || []).push([
    'components/my-addtips/my-addtips-create-component',
    {
        'components/my-addtips/my-addtips-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('543d')['createComponent'](__webpack_require__("4eab4"))
        })
    },
    [['components/my-addtips/my-addtips-create-component']]
]);
