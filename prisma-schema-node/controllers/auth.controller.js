//auth.controller.js

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../prismaClient.js";
import { generateAccessToken,generateRefreshToken } from "../token.js";

export const register = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "please provide mail & password" });
    }

    const emailExists = await prisma.user.findUnique({
      where: { email },
    });

    if (emailExists) {
      return res.status(409).json({ message: "email already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashed,
        role: role || "ADMIN",
      },
    });

    res.status(201).json({
      message: "user registered successfully",
      userId: user.id,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// export const login=async(req,res)=>{
//     try{
//         const {email,password}=req.body;
//         if(!email||!password)return res.status(400).json({message:"email *& password req"})
        
//         const user=await prisma.user.findUnique({
//             where:{email},
//         });
//         if(!user)return res.status(401).json({message:"Invalid credentials....."});
//         const comp=await bcrypt.compare(password,user.password);
//         if(!comp)return res.status(401).json({message:"invalid password"});
//         const token=jwt.sign(
//             {
//             userId:user.id,
//             email:user.email,
//             role:user.role,
//             },
//             process.env.JWT_SECRET,
//             {
//                 expiresIn:process.env.JWT_EXPIRES_IN,
//             }
//         );
//         res.json({
//             message:"login succesful",
//             token,
//         })
//     }
//     catch(err){
//         return res.status(500).json({message:"serevr errrrr........."});
//     }
// }




export const login=async(req,res)=>{
  try{
    const {email,password}=req.body;
    const user=await prisma.user.findUnique({
      where:{email},
    })
    if(!user){
      return res.status(401).json({message:"invalid credentails"});
    }
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch)return res.status(401).json({message:"invalid creden.."});
    //generate tokens
    const accessToken=generateAccessToken(user);
    const refreshToken=generateRefreshToken(user);

    //store refresh tokens in db
    await prisma.user.update({
      where:{id:user.id},
      data:{refreshToken}
    })
    res.json({
      accessToken,refreshToken
    });

  }catch(err){res.status(500).json({message:"server errr..."})}
}





export const refreshAccessToken = async (req, res) => {
  const { refreshToken } = req.body;
  console.log(refreshToken);
  if (!refreshToken)
    return res.status(401).json({ message: "Refresh token required" });

  try {
    // Verify refresh token
    const decoded = jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET
    );
    console.log(decoded);
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
    });

    if (!user || user.refreshToken !== refreshToken)
      return res.status(403).json({ message: "Invalid refresh token" });

    // Generate new access token
    const newAccessToken = generateAccessToken(user);
    console.log(newAccessToken);
    res.json({ accessToken: newAccessToken });
  } catch (err) {
    res.status(403).json({ message: "Token expired or invalid" });
  }
};




/*{
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwicm9sZSI6InVzZXIiLCJpYXQiOjE3NjU5NjYwMTIsImV4cCI6MTc2NTk2NjA0Mn0.nvK-UhEJ-nWp2A1R544kWeKt_gq-OTholMrcbopnH08",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzY1OTY2MDEyLCJleHAiOjE3NjY1NzA4MTJ9.J3QkOg-ueokf7IHOVbuxp5T3-CLOoOR5LhWhuaNfx0A"
}*/