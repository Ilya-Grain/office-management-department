const {Document_Types} = require('../models/models')
const ApiError = require('../error/ApiError');
const { where } = require('sequelize');

class TypesController{
    async create(req, res){
        const {name} = req.body
        const type = await Document_Types.create({name})
        return res.json(type)
    }
    
    async getAll(req, res){
        const types = await Document_Types.findAll()
        return res.json(types)
    }

    async getOne(req, res){
        const {id} = req.params;
        const type = await Document_Types.findOne({where:{id}})
        return res.json(type)
    }

    async delete(req, res,next){
        const {id} = req.params;
        const type = await Document_Types.findOne({where:{id}})
        if(!type){
            return next(ApiError.badRequest('Тип не найден'))
        }
        await Document_Types.destroy({where:{id}})
        return res.json(`Тип - ${type.name}, успешно удален`)
    }
}

module.exports = new TypesController()