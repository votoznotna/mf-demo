const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = {
  entry: path.resolve(__dirname, 'src/index.tsx'),
  output: {
    publicPath: 'auto',
    clean: true,
    uniqueName: 'remote18',
  },
  resolve: { extensions: ['.tsx', '.ts', '.js'] },
  module: {
    rules: [{ test: /\.tsx?$/, use: 'ts-loader', exclude: /node_modules/ }],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'remote18',
      filename: 'remoteEntry.js',
      exposes: {
        './mount': './src/bootstrap',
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
    port: 3018,
    headers: { 'Access-Control-Allow-Origin': '*' },
    historyApiFallback: true,
  },
};
