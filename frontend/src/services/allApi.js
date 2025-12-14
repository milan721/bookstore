import { commomApi } from "./commonApi"
import { serverURL } from "./serverURL"

// register - content type - application/json
export const registerAPI = async(reqBody)=>{
    return await commomApi(`POST`,`${serverURL}/register`,reqBody)
}


// login
export const loginAPI = async(reqBody)=>{
    return await commomApi(`POST`,`${serverURL}/login`,reqBody)
}


// google login
export const googleLoginAPI = async(reqBody)=>{
    return await commomApi(`POST`,`${serverURL}/google-login`,reqBody)
}


// get home books
export const homeBookApi = async()=>{
    return await commomApi('GET',`${serverURL}/all-home-book`)
}


// ------------------users------------------------------

// upload a book (user specific stuffs)
export const uploadBookApi = async(reqBody,reqHeader)=>{
    return await commomApi('POST',`${serverURL}/add-book`,reqBody,reqHeader)
}


// get all books
export const allBookApi = async(searchKey,reqHeader)=>{
    return await commomApi('GET',`${serverURL}/all-book? search=${searchKey}`,"",reqHeader)
}

// get a view book
export const viewBookAPI = async(id)=>{

return await commomApi(`GET`,`${serverURL}/view-book/${id}`)

}

// api to update user profile
export const updateUserProfileApi = async(reqbody,reqHeader)=>{
return await commomApi(`PUT`,`${serverURL}/user-profile-update `,"",reqbody,reqHeader)
}



// --------------------------------------admin-------------------------------
// api to get all book-admin
export const allBookAdminApi = async(reqHeader)=>{
    return await commomApi('GET',`${serverURL}/admin-all-book`,"",reqHeader)
}

// api to approve book-
export const approveBookApi = async(reqBody,reqHeader)=>{
return await commomApi(`PUT`,`${serverURL}/approve-books` ,reqBody, reqHeader)
}

// api to get all users
export const getAllUsersApi = async(reqHeader)=>{
return await commomApi(`GET`,`${serverURL}/all-users `,"",reqHeader)
}

// api to update admin profile
export const updateProfileApi = async(reqbody,reqHeader)=>{
return await commomApi(`PUT`,`${serverURL}/profile-update `,"",reqbody,reqHeader)
}


