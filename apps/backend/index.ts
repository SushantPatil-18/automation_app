import express from "express";
import mongoose from "mongoose";
import { UserModel } from "db/client";
import {SignupSchema, SigninSchema} from "common/types";
import jwt from "jsonwebtoken";


mongoose.connect(process.env.MONGO_URL!);
const JWT_SECRET = process.env.JWT_SECRET!;

const app = express();
app.use(express.json());

app.post("/signup", async (req, res) => {
    const { success, data } = SignupSchema.safeParse(req.body);
    if (!success) {
        res.status(403).json({
            message: "Incorrect Inputs"
        })
        return
    }
    try{
        // Hash the password (assignment)
        const user = await UserModel.create({
            username: data.username,
            password: data.password
        });
        res.json({
            id: user._id
        })
    }catch(e){
        res.status(411).json({
            message: "Username already exist"
        })
    }
    
})

app.post("/signin", async (req, res) => {
    const { success, data } = SigninSchema.safeParse(req.body);
    if (!success) {
        res.status(403).json({
            message: "Incorrect Inputs"
        })
        return
    }
    try{
        const user = await UserModel.findOne({
            username: data.username,
            password: data.password
        });
        if(user){
            
            const token = jwt.sign({
                id: user._id
            },JWT_SECRET)

            res.json({
                id: user._id,
                token
            })
        }else{
            res.status(403).json({
                message: "Incorrect credentials"
            })
        }
    }catch(e){
        res.status(411).json({
            message: "User does not exist"
        })
    }
})

app.post("/workflow", (req, res) => {

})

app.put("/workflow", (req, res) => {

})

app.get("/workflow/:workflowId", (req, res) => {

})

app.get("/workflow/executions/:workflowId", (req, res) => {

})

app.post("credentials", (req, res) => {

})

app.get("/credentials", (req, res) => {

})

app.get("nodes", (req, res) => {

})




app.listen(process.env.PORT || 3000, () => {
    console.log(`Listening on port ${process.env.PORT || 3000}`)
})