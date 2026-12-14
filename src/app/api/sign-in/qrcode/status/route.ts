import { NextResponse } from 'next/server';
import { getQrcodeStatus } from '@/db/query/QRCodeLogin';

export const PUT = async (request: Request) => {
  try {
    const { qrcodeId } = await request.json();
    if (!qrcodeId) {
      return NextResponse.json(
        { error: 'QR code ID is required' },
        { status: 400 },
      );
    }

    const { status } = await getQrcodeStatus(qrcodeId);
    return NextResponse.json({ status });
  } catch (error) {
    console.error('Error checking QR code status:', error);
    return NextResponse.json(
      { error: 'Failed to check QR code status' },
      { status: 500 },
    );
  }
};
