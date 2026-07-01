const { ImageKit } = require('@imagekit/nodejs');
const dotenv = require('dotenv');
dotenv.config();  

const ImagekitClient = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY, 
});



async function uploadFile(file) {

    const result = await ImagekitClient.files.upload({
        file ,
        fileName: "music_" + Date.now() ,
        folder: "Spotify/music"

    })


    return result ;

}



module.exports = {uploadFile}