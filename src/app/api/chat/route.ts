import { NextRequest, NextResponse } from 'next/server';
import { v0 } from 'v0-sdk';

export async function POST(request: NextRequest) {
  try {
    const { message, chatId } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 },
      );
    }

    // Check if API key is configured
    if (!process.env.V0_API_KEY) {
      return NextResponse.json(
        { error: 'V0 API key not configured' },
        { status: 500 },
      );
    }

    console.log('API Key present:', !!process.env.V0_API_KEY);
    console.log('API Key prefix:', process.env.V0_API_KEY?.substring(0, 10) + '...');

    let chat;

    if (chatId) {
      // continue existing chat
      chat = await v0.chats.sendMessage({
        chatId: chatId,
        message,
      });
    } else {
      // create new chat
      chat = await v0.chats.create({
        message,
      });
    }

    return NextResponse.json({
      id: chat.id,
      demo: chat.latestVersion?.demoUrl || chat.demo,
    });
  } catch (error) {
    console.error('V0 API Error:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 },
    );
  }
}