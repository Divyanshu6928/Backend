import { chatModel } from "../models/chat.model.js";
import { messageModel } from "../models/message.model.js";
import { generateResponse , generateChatTitle } from "../services/ai.service.js";

export async function sendmessageContoller(req, res) {
    const { message, chatId } = req.body;

    let title = null;
    let chat = null;

    if (!chatId) {
        title = await generateChatTitle(message);

        chat = await chatModel.create({
            user: req.user.id,
            title
        });
    }

    const currentChatId = chatId || chat._id;

    const userMessage = await messageModel.create({
        chatId: currentChatId,
        content: message,
        role: "user"
    });

    const messages = await messageModel.find({
        chatId: currentChatId
    });

    const result = await generateResponse(messages);

    const aiMessage = await messageModel.create({
        chatId: currentChatId,
        content: result,
        role: "ai"
    });

    return res.status(201).json({
        title,
        chat,
        userMessage,
        aiMessage
    });
}

export async function getChatsController(req, res) {
    const user = req.user

    const chats = await chatModel.find({ user: user.id })

    res.status(200).json({
        message: "Chats retrieved successfully",
        chats
    })
}

export async function getMessageController(req, res) {
    const chatId = req.params.chatId;

    const chat = await chatModel.findOne({
        _id: chatId,
        user: req.user.id
    });

    if (!chat) {
        return res.status(404).json({
            message: "Chat with this chatId not found",
            success: false
        });
    }

    const messages = await messageModel.find({chatId});

    return res.status(200).json({
        message: "Messages fetched successfully",
        success: true,
        messages
    });
}

export async function deleteChatController(req,res){
    const chatId = req.params.chatId
    const chat = await chatModel.findOneAndDelete({
        _id:chatId,
        user:req.user.id
    })

    if(!chat){
        return res.status(404).json({
            message:"Chat not found",
            success:false
        })
    }

    const message = await messageModel.deleteMany({
        chatId
    })

    res.status(200).json({
        message:"Chats deleted successfuly",
        success:true
    })

}