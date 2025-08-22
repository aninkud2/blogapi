const {postTable} = require("../models")
//create Table 
exports. createPost = async(req,res)=>{
    try {
const {email ,title,description,author} = req.body
const data ={
    email,
    title,
    description,
    author
}
const createInfo = await postTable.create(data)

res.status(201).json({
    message:'Post succesfully Created',
    data:createInfo
})
        
    } catch (error) {
        console.log(error.errors[0].message)
        res.status(500).json(
            {
              message:"Internal Server Error"  ,
              error:error.errors[0].message || error.message
            }
        )
    }
}