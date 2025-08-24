const path = require("path");
const fs = require("fs");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CopyPlugin = require("copy-webpack-plugin");

// Automatically find all HTML files in src/
const htmlFiles = fs.readdirSync(path.resolve(__dirname, "src"))
  .filter(file => file.endsWith(".html"));

// Create HtmlWebpackPlugin instances for each HTML file
const htmlPlugins = htmlFiles.map(file => 
  new HtmlWebpackPlugin({
    template: path.resolve(__dirname, "src", file),
    filename: file,
    minify: false
  })
);

// Safely copy a file (only copy if folder)
function safeCopy(from, to) {
  return fs.existsSync(path.resolve(__dirname, from))
    ? [{ from, to }]
    : [];
}

const copyPatterns = [
  ...safeCopy("src/images", "images"),
  ...safeCopy("src/videos", "videos"),
  // Repeat to add more folders to be copied in the final dist
];

module.exports = {
    mode: "development",
    entry:{
        bundle: path.resolve(__dirname, "src/js/main.js")
    },
    output:{
        path: path.resolve(__dirname, "dist"),
        filename: "js/main.js",
        clean: true,
        assetModuleFilename: "assets/[name][ext]"
    },
    devtool: "source-map", // Generate source maps for easier debugging.
    devServer: {        
        static: {
        directory: path.join(__dirname, "dist"),
        },
        compress: true,
        port: 3000,
    },
    module: {
        rules: [
        {
            test: /\.scss$/,
            use: [
            MiniCssExtractPlugin.loader,
            "css-loader",
            "postcss-loader",
            {
                loader: "sass-loader",
                options:{
                    sassOptions:{
                        silenceDeprecations:[
                            'mixed-decls',
                            'color-functions',
                            'global-builtin',
                            'import'
                        ],
                        quietDeps: true
                    }
                }
            }                        
            ],
        },
        {
            test: /\.js$/,
            exclude: /node_modules/,
            use: {
            loader: "babel-loader",
            options: {
                presets: ["@babel/preset-env"],
            },
            },
        },
        {
            test: /\.(png|svg|jpg|jpeg|gif)$/i, // Process image files with "asset/resource" type.
            type: "asset/resource",
            generator: {
                filename: "images/[name][ext]" // puts images in dist/images/
            },
        },
        ],
    },
    plugins: [
        ...htmlPlugins,
        new MiniCssExtractPlugin({
        filename: "css/main.css",
        }),        
        // Only add CopyPlugin if there are any patterns
        ...(copyPatterns.length > 0 ? [new CopyPlugin({ patterns: copyPatterns })] : []),
    ],
}