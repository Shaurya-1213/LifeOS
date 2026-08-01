import { Request, Response } from 'express';
import { AIOrchestrator } from '../../../shared/services/ai/AIOrchestrator';
import { ConversationModel } from '../models/Conversation';
import { MessageModel } from '../models/Message';

export const chat = async (req: Request, res: Response) => {
  try {
    const { prompt, conversationId } = req.body;
    const userId = 'user123'; // Normally from auth

    // 1. Ensure conversation exists
    let convId = conversationId;
    if (!convId) {
      const conv = await ConversationModel.create({ userId, activeModel: 'development' });
      convId = conv._id;
    }

    // 2. Save User Message
    await MessageModel.create({ conversationId: convId, role: 'user', content: prompt });

    // 3. Orchestrate AI Response
    const aiResponse = await AIOrchestrator.processRequest(userId, prompt);

    // 4. Save Assistant Message
    const assistantMsg = await MessageModel.create({ 
      conversationId: convId, 
      role: 'assistant', 
      content: aiResponse.text 
    });

    // 5. Save Context Snapshot (Transparent Memory)
    // Stub: the ContextSnapshot Model handles this logic internally usually.

    res.status(200).json({ success: true, data: { response: aiResponse, conversationId: convId } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getConversations = async (req: Request, res: Response) => {
  try {
    const conversations = await ConversationModel.find({ userId: 'user123' }).sort({ lastActiveAt: -1 });
    res.status(200).json({ success: true, data: conversations });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
