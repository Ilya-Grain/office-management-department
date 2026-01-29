const {Documents, Files} = require('../models/models')
const ApiError = require('../error/ApiError');
const path = require('path')
const uuid = require('uuid')

class DocumentsController{
    async create(req, res, next){
    console.log('req.body:', req.body);
    console.log('req.files:', req.files);

    try {
        const {
            title, 
            content, 
            status, 
            userId, 
            departamenId, 
            documentTypeId                                 
        } = req.body;

        const allowedStatus = Documents.getAttributes().status.values;
        if(!allowedStatus.includes(status)){
            return next(ApiError.badRequest(`Недопустимый статус. Используйте: ${allowedStatus.join(',')}`));
        }

        const doc = await Documents.create({
            title, 
            content, 
            status, 
            userId: userId || null, 
            departamenId: departamenId || null, 
            documentTypeId: documentTypeId || null             
        });

        let fileName = null;

        if(req.files?.file){
            const file = req.files.file;
            fileName = uuid.v4() + path.extname(file.name);
            const filePath = path.resolve(__dirname, '..', 'static', fileName);
            await file.mv(filePath);

            await Files.create({
                file_path: '/' + fileName,
                content: path.parse(file.name).name,
                file_type: path.extname(file.name).slice(1),
                uploaded_at: new Date(),
                documentId: doc.id
            });
        }              
        
        return res.json({document: doc, file: fileName});
        } catch(e) {
            console.error('Ошибка в DocumentsController.create:', e);
            return next(ApiError.internal('Ошибка при создании документа'));
        }
    }

    async getAll(req, res, next){
        try{
            const page = parseInt(req.query.page)|| 1
            const limit = parseInt(req.query.limit)|| 10
            const offset = (page - 1) * limit

            const {status, userId, documentTypeId} = req.query
            const where = {}
            
            if(status) where.status = status
            if(userId) where.userId = userId
            if(documentTypeId) where.documentTypeId = documentTypeId

            const doc = await Documents.findAndCountAll({
                where,
                limit,
                offset,
                order:[['createdAt','DESC']],
                include: [{ model: Files, as: 'files' }],
            })
            return res.json({
                count: doc.count,
                rows: doc.rows,
                currentPages: Math.ceil(doc.count/limit),
            })
        }catch(e){
            console.error(e)
            return next(ApiError.internal('Документов нет'))
        }
    }

    async getOne(req, res, next){
        try{            
            const {id} = req.params;
            const doc = await Documents.findOne({where:{id}})

            if(!doc){
                return next(ApiError.notFound('Документ не найден'))
            }
            return res.json(doc)
        }catch(e){
            console.error(e)
            return next(ApiError.internal('Ошибка при получении документа'))
        }        
    }

    async delete(req, res, next){
        try{
            const {id} = req.params;
            const delDoc = await Documents.destroy({where:{id}})

            if(!delDoc){
                return next(ApiError.notFound('Документ не найден для удаления'))
            }
            return res.json({message:`Документ успешно удален`})
        }catch(e){
            console.error(e)
            return next(ApiError.internal('Ошибка при получении документа'))
        }
        
    }
}

module.exports = new DocumentsController()