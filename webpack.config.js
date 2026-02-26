const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
module.exports = {
    mode:'development',
    devServer:{
        port:8082 //port where our container will run
    },
    plugins:[
        new HtmlWebpackPlugin({
            template:'./public/index.html' //index.html where our container will be injected
        }),
        new ModuleFederationPlugin({
            name:'cart', //name of our container
            filename:'remoteEntry.js', //file where our mfe will be exposed
            exposes:{
                './Cart':'./src/bootstrap' //exposing our Cart component to be used in our container
            },
            shared:['faker']
            // shared:{
            //     faker:{singleton:true} //sharing faker as a singleton to avoid multiple versions of faker in our app
            // }
            // shared:{
            //     react:{singleton:true}, //sharing react as a singleton to avoid multiple versions of react in our app
            //     "react-dom":{singleton:true}
            // }
        })
    ]
}