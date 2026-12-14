import { NextResponse } from 'next/server';
import { generateQrcode } from '@/db/query/QRCodeLogin';

export const POST = async (request: Request) => {
  try {
    const { qrcodeId } = await generateQrcode();
    return NextResponse.json({ qrcodeId });
  } catch (error) {
    console.error('Error generating QR code:', error);
    return NextResponse.json(
      { error: 'Failed to generate QR code' },
      { status: 500 },
    );
  }
};
