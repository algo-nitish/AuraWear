import jwt from "jsonwebtoken";

const adminAuth = async (req, res, next) => {

    try {
        
      const {token} = req.headers
      if(!token) {
        return res.json({success:false, message: "Not Authroized Login Again"})
      } 
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        const envEmail = String(process.env.ADMIN_EMAIL || "").trim().replace(/^["']|["']$/g, "");
        const envPass = String(process.env.ADMIN_PASSWORD || "").trim().replace(/^["']|["']$/g, "");
        if(token_decode !== envEmail + envPass) {
        return res.json({success:false, message: "Not Authroized Login Again"})

      }
        next()
      } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message})
    }
} 

export default adminAuth;