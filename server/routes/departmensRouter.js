const Router = require('express')
const departmensController = require('../controllers/departmensController')
const router = new Router()


router.post('/', departmensController.create)
router.get('/',departmensController.getAll)
router.delete('/:id',departmensController.delete)

module.exports = router