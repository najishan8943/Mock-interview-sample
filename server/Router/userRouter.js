const { register, login, profile } = require('../Component/userRegister')
const verifyToken = require('../Middleware/verify')
const router = require ('express').Router()

router.post('/registeruser', register)
router.post('/loginuser',login)
router.get('/profile',verifyToken,profile)

module.exports= router