const Router = require('express')
const historyController = require('../controllers/historyController')
const router = new Router()


router.get('/',historyController.getAll)
router.delete('/',historyController.delete)

module.exports = router