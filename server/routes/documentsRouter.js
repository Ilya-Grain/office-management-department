const Router = require('express')
const documentsController = require('../controllers/documentsController')
const router = new Router()


router.post('/', documentsController.create)
router.get('/',documentsController.getAll)
router.get('/:id',documentsController.getOne)
router.delete('/:id',documentsController.delete)

module.exports = router
