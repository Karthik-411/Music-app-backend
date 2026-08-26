const express = require("express");
const musicController = require("../controllers/music.controller");
const authMiddleware = require("../middleware/auth.middleware");
const multer = require("multer");

const upload = multer({ storage: multer.memoryStorage() });
const route = express();
route.post(
  "/upload",
  authMiddleware.authArtist,
  upload.single("music"),
  musicController.createModel,
);
route.post("/album", authMiddleware.authArtist, musicController.createAlbums);
route.get("/getmusic", musicController.getAllMusic);

route.get("/album", musicController.getAllAlbum);
route.get("/album_by_id/:albumId", musicController.getAlbumById);

module.exports = route;
