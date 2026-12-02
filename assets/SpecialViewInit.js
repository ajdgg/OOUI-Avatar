window.addEventListener('load', () => {
    const vue = require('vue');
    const SpecialViewComponent = require('../components/SpecialView.vue');
    vue.createMwApp( SpecialViewComponent ).mount( '#SpecialViewApp' );
})