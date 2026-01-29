const Router = require('express')
const approvalsController = require('../controllers/approvalsController')
const router = new Router()


router.post('/,',approvalsController.create)
router.get('/',approvalsController.getAll)
router.get('/:id',approvalsController.getOne)
router.delete('/:id',approvalsController.delete)

module.exports = router