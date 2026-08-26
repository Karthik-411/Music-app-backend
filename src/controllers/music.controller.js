const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const jwt = require("jsonwebtoken");

const { uploadFile } = require("../services/storage.service");

async function createModel(req, res) {
  const { title } = req.body;

  const file = req.file;

  const result = await uploadFile(file.buffer.toString("base64"));

  const music = await musicModel.create({
    uri: result.url,
    title,
    artist: req.user.id,
  });

  res.status(201).json({
    message: "music Uploaded sucessfully",
    title: music.title,
    uri: music.uri,
    artist: music.artist,
  });
}

// creating album

async function createAlbums(req, res) {
  const { title, music } = req.body;
  const album = await albumModel.create({
    title,
    music: music,
    artist: req.user.id,
  });

  res.status(201).json({
    message: "album uploaded sucessfully",
    title: album.title,
    artist: album.artist,
    music: album.music,
  });
}

// get music

async function getAllMusic(req, res) {
  const music = await musicModel
    .find()
    .skip(0)
    .limit(10)
    .populate("artist", "userName email");
  res.status(200).json({
    message: "music fetched sucessfully",
    music,
  });
}

//get album
async function getAllAlbum(req, res) {
  const album = await albumModel
    .find()
    .select("title artist")
    .populate("artist", "userName email");
  res.status(200).json({
    message: "album fetched sucessfully",
    album,
  });
}

//get album by id

async function getAlbumById(req, res) {
  const albumId = req.params.albumId;
  const album = await albumModel
    .findById(albumId)
    .populate("artist", "userName email")
    .populate("music");
  res.status(200).json({
    message: "album fetched sucessfully",
    album: album,
  });
}

module.exports = {
  createModel,
  createAlbums,
  getAllMusic,
  getAllAlbum,
  getAlbumById,
};
