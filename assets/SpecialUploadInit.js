window.addEventListener('load', () => {
    const vue = require('vue');
    const SpecialUploadComponent = require('../components/SpecialUpload.vue');
    vue.createMwApp( SpecialUploadComponent ).mount( '#SpecialUploadApp' )
})    