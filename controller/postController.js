import { postModel } from "../models/post.js";

export const createPost = async (req, res) => {
    try {
        const { des } = req.body;
        const userId = req.user.id;
        
        if (!des)
            res.status(400).json({
                message: "description is required",
                status: false
            })

        if (!userId)
            res.status(400).json({
                message: "userId is required",
                status: false
            })

        const imageBufferData = req.file ? req.file.buffer : null

        const imageType = req.file ? req.file.mimetype : null

        const postData = await postModel.create({ des, imageData: imageBufferData, imageType, author: userId })

        if (!postData)
            res.status(400).json({
                message: "not  created",
                status: false
            })


        res.status(200).json({
            message: "post created ",
            status: false,
            data: postData
        })

    } catch (error) {
        res.status(500).json({
            message: "server errror",
            status: false
        })
    }
}