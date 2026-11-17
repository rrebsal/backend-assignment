const express = require('express');
const asyncHandler = require('../middlewares/async-handler');
const validateId = require('../middlewares/validate-id');
const {
  getUsers,
  getUserById,
  postUser,
  putUser,
  deleteUser
} = require('../controllers/user-controller');

const router = express.Router();
router.param('id', validateId);

router.route('/').get(asyncHandler(getUsers)).post(asyncHandler(postUser));

router
  .route('/:id')
  .get(asyncHandler(getUserById))
  .put(asyncHandler(putUser))
  .delete(asyncHandler(deleteUser));

module.exports = router;