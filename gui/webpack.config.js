/**
 * DuckyMod GUI - Webpack Configuration
 */

const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    mode: process.env.NODE_ENV || 'development',

    entry: './src/index.js',

    output: {
        path:     path.resolve(__dirname, 'build'),
        filename: 'duckymod-gui.[contenthash].js',
        publicPath: '/',
    },

    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env', '@babel/preset-react'],
                    },
                },
            },
            {
                test: /\.css$/,
                use: [
                    'style-loader',
                    {
                        loader: 'css-loader',
                        options: { modules: true },
                    },
                ],
            },
            {
                test: /\.(png|jpg|gif|svg|ico)$/,
                use: 'file-loader',
            },
            {
                test: /\.(mp3|wav|ogg)$/,
                use: 'file-loader',
            },
        ],
    },

    resolve: {
        extensions: ['.js', '.jsx'],
        alias: {
            'duckymod-vm':     path.resolve(__dirname, '../vm/src'),
            'duckymod-blocks': path.resolve(__dirname, '../blocks/src'),
        },
    },

    plugins: [
        new HtmlWebpackPlugin({
            template: './src/index.html',
            title:    'DuckyMod Editor',
            favicon:  './src/assets/duck-favicon.ico',
        }),
    ],

    devServer: {
        port:               8601,
        hot:                true,
        historyApiFallback: true,
        open:               true,
    },

    devtool: process.env.NODE_ENV === 'production' ? false : 'source-map',
};
