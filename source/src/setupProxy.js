const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'http://localhost:8080',
      changeOrigin: true,
      pathRewrite: { '^/api': '' }, // 去掉 /api 前缀
      logLevel: 'debug', // 可选：开启调试日志
    })
  );
};
