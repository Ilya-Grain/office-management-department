const {Doc_Approvals} = require('../models/models')
const ApiError = require('../error/ApiError');
const { where } = require('sequelize');

class ApprovalsController{
    async create(req, res){
        const {name} = req.body
        const approvals = await Doc_Approvals.create({name})
        return res.json(approvals)
    }
    
    async getAll(req, res){
        const approvals = await Doc_Approvals.findAll()
        return res.json(approvals)
    }

    async getOne(req, res){
        const {id} = req.params;
        const approvals = await Doc_Approvals.findOne({where:{id}})
        return res.json(approvals)
    }

    async delete(req, res){
        const {id} = req.params;
        const approvals = await Doc_Approvals.destroy({where:{id}})
        return res.json(approvals)
    }
}

module.exports = new ApprovalsController()