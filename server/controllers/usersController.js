const ApiError = require('../error/ApiError');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const {Users, Roles, Departamens} = require('../models/models');
const { where } = require('sequelize');

const generateJwt = (id, email, role, departamen) =>{
    return jwt.sign(
            {id, email, role, departamen}, 
            process.env.SECRET_KEY,
            {expiresIn: '24h'}
        )
}

class UsersController{
    async registration(req, res, next){
        const {name, email, password, role, departamen} = req.body
        if(!email || !password){
            return next(ApiError.badRequest('Неккоректный email или пароль'))
        }
        const canidate = await Users.findOne({where:{email}})
        if(canidate){
            return next(ApiError.badRequest(
                'Пользователь с таким email уже зарегистрирован'
            ))
        }
        const roleSearch = await Roles.findOne({where:{name: role}})
        if(!roleSearch){
            return next(ApiError.badRequest(`Роль ${role} не найдена`))
        }
        const departamenSearch = await Departamens.findOne({
            where:{name: departamen}
        })
        if(!departamenSearch){
            return next(ApiError.badRequest(`Отдел ${departamen} не найден`))
        }
        const hashPassword = await bcrypt.hash(password, 5)
        const user = await Users.create({
            name, 
            email, 
            password: hashPassword, 
            roleId: roleSearch.id, 
            departamenId: departamenSearch.id
        })
        const token = generateJwt(
            user.id, 
            user.email, 
            roleSearch.name, 
            departamenSearch.name
        )
        return res.json({token})         
    }
    
    async login(req, res, next){
        const {email, password} = req.body
        if(!email || !password){
            return next(ApiError.badRequest('Не введен email или пароль'))
        }

        const user= await Users.findOne({where:{email}})
        if(!user){
            return next(ApiError.internal(
                `Такой ${email} не зарегистрирован`
            ))
        }

         const passwordSearch = await bcrypt.compareSync(
            password,
            user.password
        )
        if(!passwordSearch){
            return next(ApiError.internal('Неверный пароль'))
        }

        const role = await Roles.findByPk(user.roleId)
        const departmen = await Departamens.findByPk(user.departamenId)
        if(!role||!departmen){
            return next(ApiError('Ошибка при получении роли или отдела'))
        }

        const token = generateJwt(
            user.id, 
            user.email, 
            role.name, 
            departmen.name
        )
        return res.json({message:'Пользователь вошел успешно',token})  
    }

    async check(req, res, next){
    try {
        // req.user должен быть установлен (например, middleware для аутентификации)
        const user = req.user;
        if (!user) {
            return next(ApiError.unauthorized('Пользователь не авторизован'));
        }

        const role = await Roles.findByPk(user.roleId);
        const departmen = await Departamens.findByPk(user.departamenId);
        if(!role || !departmen){
            return next(ApiError.internal('Ошибка при получении роли или отдела'));
        }

        const token = generateJwt(
            user.id, 
            user.email, 
            role.name, 
            departmen.name
        );

        return res.json({token});
    } catch(e) {
            console.error(e);
            return next(ApiError.internal('Ошибка проверки токена'));
        }
    }
}

module.exports = new UsersController()
