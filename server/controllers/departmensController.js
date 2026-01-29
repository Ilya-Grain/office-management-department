const {Departamens} = require('../models/models')
const ApiError = require('../error/ApiError');
const { where } = require('sequelize');

class DepartmensController{
     async create(req, res){
        const {name} = req.body
        const dep = await Departamens.create({name})
        return res.json(dep)
    }
    
    async getAll(req, res){
        const dep = await Departamens.findAll()
        return res.json(dep)
    }    

    async delete(req, res){
        const {id} = req.params;
        const dep = await Departamens.destroy({where:{id}})
        return res.json(dep)
    }
}

module.exports = new DepartmensController()