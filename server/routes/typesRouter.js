const Router = require('express')
const typesController = require('../controllers/typesController')
const router = new Router()
const checkRole = require('../middleware/checkRoleMiddleware')


router.post('/', checkRole('admin'), typesController.create)
router.get('/',typesController.getAll)
router.get('/:id',typesController.getOne)
router.delete('/:id',checkRole('admin'),typesController.delete)

module.exports = router