const Router = require('express')
const filesController = require('../controllers/filesController')
const router = new Router()


router.post('/,',filesController.create)
router.get('/',filesController.getAll)
router.get('/:id',filesController.getOne)
router.delete('/',filesController.delete)

module.exports = router