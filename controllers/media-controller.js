const fs = require('fs/promises');
const path = require('path');
const mediaModel = require('../models/media-model');
const { uploadDir } = require('../middlewares/upload');

const removeFile = filePath => fs.unlink(filePath).catch(() => {});

const getMedia = async (req, res) => {
  res.json(await mediaModel.listAll());
};

const getMediaById = async (req, res) => {
  const item = await mediaModel.findById(req.params.id);
  if (!item) {
    return res.status(404).json({ message: 'Media item not found' });
  }
  res.json(item);
};

const postMedia = async (req, res) => {
  if (!req.file) {
    return res
      .status(400)
      .json({ message: 'A file is required (multipart field "file")' });
  }
  const { title, description, user_id } = req.body;
  if (!title || !user_id) {
    await removeFile(req.file.path);
    return res.status(400).json({ message: 'title and user_id are required' });
  }
  try {
    const id = await mediaModel.add({
      user_id,
      filename: req.file.filename,
      filesize: req.file.size,
      media_type: req.file.mimetype,
      title,
      description
    });
    const item = await mediaModel.findById(id);
    res.status(201).json({ message: 'Media item added', item });
  } catch (err) {
    await removeFile(req.file.path);
    throw err;
  }
};

const putMedia = async (req, res) => {
  const { title, description } = req.body;
  if (title === undefined && description === undefined) {
    return res.status(400).json({ message: 'title or description is required' });
  }
  const item = await mediaModel.findById(req.params.id);
  if (!item) {
    return res.status(404).json({ message: 'Media item not found' });
  }
  await mediaModel.update(req.params.id, { title, description });
  res.json({
    message: 'Media item updated',
    item: await mediaModel.findById(req.params.id)
  });
};

const deleteMedia = async (req, res) => {
  const item = await mediaModel.findById(req.params.id);
  if (!item) {
    return res.status(404).json({ message: 'Media item not found' });
  }
  await mediaModel.remove(req.params.id);
  await removeFile(path.join(uploadDir, path.basename(item.filename)));
  res.json({ message: 'Media item deleted' });
};

module.exports = { getMedia, getMediaById, postMedia, putMedia, deleteMedia };