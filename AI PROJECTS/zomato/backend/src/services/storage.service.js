require("dotenv").config();

const ImageKit = require("imagekit");

const imagekit = new ImageKit({
    publicKey : process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint : process.env.IMAGEKIT_URL_ENDPOINT
});

//service 
//image kit = cloud service provider tum muze image do main tumhe url dunga
//third party application code goes to service folder in future if you want to change the cloud service we can change this imagekit code with other cloud service 

async function uploadFile(file ,fileName) {
    const result = await imagekit.upload({
        file:file,
        fileName:fileName
    })
    return result;
}

module.exports = {uploadFile}