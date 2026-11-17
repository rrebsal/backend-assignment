const express = require('express');
const asyncHandler = require('../middlewares/async-handler');
const validateId = require('../middlewares/validate-id');
const { upload } = require('../middlewares/upload');
const {
  getMedia,
  getMediaById,
  postMedia,
  putMedia,
  deleteMedia
} = require('../controllers/media-controller');

const router = express.Router();
router.param('id', validateId);

router
  .route('/')
  .get(asyncHandler(getMedia))
  .post(upload.single('file'), asyncHandler(postMedia));

router
  .route('/:id')
  .get(asyncHandler(getMediaById))
  .put(asyncHandler(putMedia))
  .delete(asyncHandler(deleteMedia));

module.exports = router;