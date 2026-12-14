import { NextResponse } from 'next/server';
import { confirmQrcodeLogin } from '@/db/query/QRCodeLogin';

export const PUT = async (request: Request) => {
  try {
    const { qrcodeId, userId } = await request.json();
    if (!qrcodeId || !userId) {
      return NextResponse.json(
        { error: 'QR code ID and user ID are required' },
        { status: 400 },
      );
    }

    await confirmQrcodeLogin(qrcodeId, userId);
    return NextResponse.json({ status: 'success' });
  } catch (error) {
    console.error('Error confirming QR code:', error);
    return NextResponse.json(
      { error: 'Failed to confirm QR code' },
      { status: 500 },
    );
  }
};