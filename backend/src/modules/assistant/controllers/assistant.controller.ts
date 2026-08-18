import { Request, Response } from 'express';
import { AIOrchestrator } from '../../../shared/services/ai/AIOrchestrator';
import { ConversationModel } from '../models/Conversation';
import { MessageModel } from '../models/Message';
import { ContextSnapshotModel } from '../models/ContextSnapshot';
import { sendResponse } from '../../../utils/response';

export const chat = async (req: Request, res: Response) => {
  try {
    const prompt = req.body.prompt || req.body.message;
    const conversationId = req.body.conversationId;
    const userId = (req as any).user?.id;
    const workspaceId = (req.headers['x-workspace-id'] as string) || (req as any).user?.workspaceId || 'default';

    if (!userId) {
      return sendResponse({
        res,
        status: 401,
        success: false,
        message: 'Authentication required'
      });
    }

    if (!prompt || typeof prompt !== 'string') {
      return sendResponse({
        res,
        status: 400,
        success: false,
        message: 'Prompt is required and must be a string.'
      });
    }

    // 1. Ensure conversation exists
    let convId = conversationId;
    if (!convId) {
      const conv = await ConversationModel.create({
        userId,
        workspaceId,
        title: prompt.slice(0, 30) || 'New Conversation',
        activeModel: 'default'
      });
      convId = conv._id;
    }

    // 2. Save User Message
    await MessageModel.create({
      conversationId: convId,
      role: 'user',
      content: prompt
    });

    // 3. Orchestrate AI Response
    const aiResponse = await AIOrchestrator.processRequest(userId, prompt, { workspaceId });

    // 4. Save Assistant Message
    const assistantMsg = await MessageModel.create({
      conversationId: convId,
      role: 'assistant',
      content: aiResponse.text
    });

    // 5. Save Context Snapshot (Transparent Memory)
    try {
      await ContextSnapshotModel.create({
        messageId: assistantMsg._id,
        payload: {
          contextSources: aiResponse.contextSources,
          reasoningSummary: aiResponse.reasoningSummary,
          suggestedFollowUps: aiResponse.suggestedFollowUps
        },
        toolsExecuted: aiResponse.toolsUsed,
        providerUsed: aiResponse.providerUsed,
        promptVersion: '1.0.0',
        graphVersion: '1.0.0'
      });
    } catch (snapshotErr) {
      console.warn('[AssistantController] Context snapshot save skipped:', snapshotErr);
    }

    // Update conversation last active timestamp
    await ConversationModel.updateOne({ _id: convId }, { lastActiveAt: new Date() });

    return sendResponse({
      res,
      message: 'AI response generated successfully',
      data: {
        response: aiResponse,
        conversationId: convId
      }
    });
  } catch (error: any) {
    console.error('[AssistantController] Chat error:', error);
    return sendResponse({
      res,
      status: 500,
      success: false,
      message: error.message || 'Internal server error while processing assistant request.'
    });
  }
};

export const getConversations = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
    }

    const conversations = await ConversationModel.find({ userId }).sort({ lastActiveAt: -1 }).limit(20);

    return sendResponse({
      res,
      data: conversations
    });
  } catch (error: any) {
    return sendResponse({
      res,
      status: 500,
      success: false,
      message: error.message
    });
  }
};

export const getMessages = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const messages = await MessageModel.find({ conversationId: id }).sort({ timestamp: 1 });

    return sendResponse({
      res,
      data: messages
    });
  } catch (error: any) {
    return sendResponse({
      res,
      status: 500,
      success: false,
      message: error.message
    });
  }
};
