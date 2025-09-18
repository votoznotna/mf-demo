const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = {
  entry: path.resolve(__dirname, 'src/index.tsx'),
  output: {
    publicPath: 'auto',
    clean: true,
    uniqueName: 'host18',
  },
  resolve: { extensions: ['.tsx', '.ts', '.js'] },
  module: {
    rules: [{ test: /\.tsx?$/, use: 'ts-loader', exclude: /node_modules/ }],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'host18',
      remotes: {
        remote18: 'remote18@http://localhost:3018/remoteEntry.js',
        remote19: 'remote19@http://localhost:3019/remoteEntry.js',
      },
      shared: {
        react: { singleton: false, requiredVersion: '18.x' },
        'react-dom': { singleton: false, requiredVersion: '18.x' },
      },
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, 'public/index.html'),
    }),
  ],
  devServer: {
    port: 4018,
    headers: { 'Access-Control-Allow-Origin': '*' },
    historyApiFallback: true,
  },
};
