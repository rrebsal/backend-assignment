const express = require('express');
const asyncHandler = require('../middlewares/async-handler');
const validateId = require('../middlewares/validate-id');
const {
  getUsers,
  getUserById,
  postUser,
  putUser,
  deleteUser,
  login
} = require('../controllers/user-controller');

const router = express.Router();
router.param('id', validateId);

/**
 * @api {post} /api/users/login Log in
 * @apiName Login
 * @apiGroup Users
 * @apiDescription Checks the password against the stored bcrypt hash.
 * Rate limited to 10 requests per 15 minutes per IP.
 *
 * @apiBody {String} username Username
 * @apiBody {String} password Plain text password
 *
 * @apiSuccess {String} message Login successful
 * @apiSuccess {Number} user_id Id of the logged in user
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "message": "Login successful",
 *       "user_id": 5
 *     }
 *
 * @apiError (400) BadRequest username or password missing
 * @apiError (401) Unauthorized Invalid username or password
 * @apiError (429) TooManyRequests Too many attempts, try again later
 * @apiErrorExample {json} Error-Response:
 *     HTTP/1.1 401 Unauthorized
 *     {
 *       "message": "Invalid username or password"
 *     }
 */
router.post('/login', asyncHandler(login));

/**
 * @api {get} /api/users List all users
 * @apiName GetUsers
 * @apiGroup Users
 * @apiDescription Returns all users. The password hash is never included.
 *
 * @apiSuccess {Object[]} users List of users
 * @apiSuccess {Number} users.user_id User id
 * @apiSuccess {String} users.username Username
 * @apiSuccess {String} users.email Email address
 * @apiSuccess {Number} users.user_level_id User level id
 * @apiSuccess {String} users.created_at Creation timestamp
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     [
 *       {
 *         "user_id": 5,
 *         "username": "testuser",
 *         "email": "test@example.com",
 *         "user_level_id": 2,
 *         "created_at": "2026-12-01T01:43:00.000Z"
 *       }
 *     ]
 */

/**
 * @api {post} /api/users Register a user
 * @apiName PostUser
 * @apiGroup Users
 * @apiDescription Creates a user. The password is hashed with bcrypt before
 * it is stored.
 *
 * @apiBody {String} username Username
 * @apiBody {String} password Password, at least 8 characters
 * @apiBody {String} email Email address
 * @apiBody {Number} [user_level_id=2] User level id
 *
 * @apiSuccess {String} message User added
 * @apiSuccess {Object} user The created user (without password)
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 201 Created
 *     {
 *       "message": "User added",
 *       "user": {
 *         "user_id": 5,
 *         "username": "testuser",
 *         "email": "test@example.com",
 *         "user_level_id": 2,
 *         "created_at": "2026-12-01T01:43:00.000Z"
 *       }
 *     }
 *
 * @apiError (400) BadRequest Missing fields or password shorter than 8 characters
 * @apiErrorExample {json} Error-Response:
 *     HTTP/1.1 400 Bad Request
 *     {
 *       "message": "Password must be at least 8 characters"
 *     }
 */
router.route('/').get(asyncHandler(getUsers)).post(asyncHandler(postUser));

/**
 * @api {get} /api/users/:id Get one user
 * @apiName GetUserById
 * @apiGroup Users
 *
 * @apiParam {Number} id User id
 *
 * @apiSuccess {Number} user_id User id
 * @apiSuccess {String} username Username
 * @apiSuccess {String} email Email address
 * @apiSuccess {Number} user_level_id User level id
 * @apiSuccess {String} created_at Creation timestamp
 *
 * @apiError (404) NotFound User not found
 * @apiErrorExample {json} Error-Response:
 *     HTTP/1.1 404 Not Found
 *     {
 *       "message": "User not found"
 *     }
 */

/**
 * @api {put} /api/users/:id Modify a user
 * @apiName PutUser
 * @apiGroup Users
 *
 * @apiParam {Number} id User id
 * @apiBody {String} [username] New username
 * @apiBody {String} [email] New email address
 *
 * @apiSuccess {String} message User updated
 * @apiSuccess {Object} user The updated user
 *
 * @apiError (400) BadRequest Neither username nor email given
 * @apiError (404) NotFound User not found
 */

/**
 * @api {delete} /api/users/:id Delete a user
 * @apiName DeleteUser
 * @apiGroup Users
 *
 * @apiParam {Number} id User id
 *
 * @apiSuccess {String} message User deleted
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "message": "User deleted"
 *     }
 *
 * @apiError (404) NotFound User not found
 */
router
  .route('/:id')
  .get(asyncHandler(getUserById))
  .put(asyncHandler(putUser))
  .delete(asyncHandler(deleteUser));

module.exports = router;