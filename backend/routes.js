// import the express
const express = require('express')

// import usercontroller
const userController = require('./controller/userController')

// importbookcontroller
const bookController = require('./controller/bookController')
const jwtMiddleware = require('./middleware/jwtMiddleware')

const jwtAdminMiddleware = require('./middleware/jwtAdminMiddleware')


// import multerconfig
const multerConfig = require('./middleware/multerMiddleware')

// create an instance ie object
const route = new express.Router()



// path for register....
route.post('/register',userController.registerController)


// path for login....
route.post('/login',userController.loginController)



// path for google login....
route.post('/google-login',userController.googleLoginController)



// path for get home book....
route.get('/all-home-book', bookController.getHomeBookController)



// ............................user....................
// path for add book....
route.post('/add-book',jwtMiddleware, multerConfig.array('uploadImages',3), bookController.addBookController)

// path for all book....
route.get('/all-book', jwtMiddleware, bookController.getAllBookController)

// path to view a book....
route.get('/view-book/:id', bookController.getABookController)

// path for update user Profile .....
route.put('/user-profile-update',jwtMiddleware,multerConfig.single('profile'), userController.editUserProfileController)


// --------------------------------------Admin--------------------------------------
// path for admin all books....
route.get('/admin-all-book',jwtAdminMiddleware, bookController.getAllBookAdminController)

// path for approve books....
route.put('/approve-book',jwtAdminMiddleware, bookController.approveBookController)

// path for Admin All Users .....
route.get('/all-users',jwtAdminMiddleware, userController.getAllUsersController)

// path for update admin users .....
route.put('/profile-update',jwtAdminMiddleware,multerConfig.single('profile'), userController.editAdminProfileController)



// routes export
module.exports = route