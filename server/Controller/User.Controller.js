const {UserData}=require('../Model/User.js')
const { mongoReady } = require('../lib/db')
const fileStore = require('../lib/fileStore')

const handleInsertUserData=async(req,res)=>{
    try{
        const data=req.body;
        console.log("data:",data);
        if(!(data.email && data.password)){
            return res.status(400).json({Message:"Missing Fields",Success:false});
        }
        if (mongoReady()) {
            const existing = await UserData.findOne({ email: data.email });
            if (existing) {
                return res.status(409).json({ Message: "User already exists. Please login.", Success: false });
            }
            await UserData.create(data);
            return res.status(200).json({ Message: "Data saved successfully", Success: true });
        }
        fileStore.createUser(data);
        return res.status(200).json({ Message: "Data saved successfully", Success: true });
    }catch (error) {
    if (error.code === 'EXISTS' || error.code === 11000) {
      return res.status(409).json({ Message: "User already exists. Please login.", Success: false });
    }
    return res.status(500).json({ Message: error.message, Success: false });
  }
}
const handleCheckUserData=async(req,res)=>{
    try{
        const data=req.body;
        const user = mongoReady()
          ? await UserData.findOne({email:data.email})
          : fileStore.findUser(data.email);

    if (!user) {
      return res.status(404).json({ Message: "User not found", Success: false });
    }

    if (user.password !== data.password) {
      return res.status(401).json({ Message: "Incorrect password", Success: false });
    }

    res.status(200).json({ Message: "Login successful", Success: true });
    }catch (error) {
    return res.status(500).json({ Message: error.message, Success: false });
  }
}


module.exports={handleInsertUserData,handleCheckUserData};
