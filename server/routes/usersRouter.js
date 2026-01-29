const Router = require('express')
const router = new Router()
const usersController = require('../controllers/usersController')
const authMidlleware = require('../middleware/authMiddleware')

router.post('/registration',usersController.registration)
router.post('/login',usersController.login)
router.get('/auth',authMidlleware, usersController.check)

module.exports = router
