const {Roles} = require('../models/models')
const ApiError = require('../error/ApiError')


class RolesController{
    async create(req, res, next){
        try{
            const {name} = req.body
            const compareRole = await Roles.findOne({where:{name}})
            if(compareRole){
                return next(ApiError.badRequest('Такая роль уже существует'))
            }
            const role = await Roles.create({name})
            return res.json(role)
        }catch(e){
            return next(ApiError.badRequest('Ошибка при создании роли'))
        }
        
    }
    
    async getAll(req, res, next){
        try{
            const roles = await Roles.findAll()
            return res.json(roles)
        }catch(e){
            return next(ApiError.badRequest('Роли не найдены'))
        }
    }

    async delete(req, res, next){
        try{
            const {id} = req.params;
            const delRole = await Roles.destroy({where:{id}})

            if(!delRole){
                return next(ApiError.notFound('Роль не найден для удаления'))
            }
            return res.json({message:'Роль  успешно удалена'})
        }catch(e){
            console.error(e)
            return next(ApiError.internal('Ошибка при получении роли'))
        }
    }
}

module.exports = new RolesController()