// vue.config.js
module.exports = {
  css: { extract: false },
  configureWebpack: {
    // With css.extract off, vue-loader 15 imports a default export that
    // vue-style-loader does not provide. Harmless: styles are still injected.
    ignoreWarnings: [/export 'default' \(imported as 'style\d+'\) was not found/],
  },
}
