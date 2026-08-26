const ImageKit = require("@imagekit/nodejs");

require("dotenv").config();

const imagekitClient = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATEKEY,
});

async function uploadFile(file) {
  const result = imagekitClient.files.upload({
    file,
    fileName: "music" + Date.now(),
    folder: "backend_music_file",
  });

  return result;
}

module.exports = { uploadFile };
