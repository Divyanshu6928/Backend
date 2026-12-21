import { Router } from "express";
import {sendmessageContoller,getChatsController,getMessageController,deleteChatController} from '../controllers/chat.controller.js'
import {validateUser} from '../middlewares/auth.middleware.js'

const chatRoute = Router();

chatRoute.post('/message',validateUser,sendmessageContoller)

chatRoute.get('/',validateUser,getChatsController)

chatRoute.get('/:chatId/message',validateUser,getMessageController)

chatRoute.delete('/delete/:chatId',validateUser,deleteChatController)

export default chatRoute