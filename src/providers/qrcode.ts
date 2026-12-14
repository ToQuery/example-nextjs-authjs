import Credentials from 'next-auth/providers/credentials';
import { db } from '@/db';
import { qrcodeLogin } from '@/db/schema';
import { eq } from 'drizzle-orm';

export const QrcodeProvider = Credentials({
  id: 'qrcode',
  name: 'qrcode',
  credentials: {
    qrcodeId: { label: 'QrcodeId', type: 'text' },
  },
  async authorize(credentials) {
    if (!credentials?.qrcodeId) {
      return null;
    }
    const qrcodeId = credentials?.qrcodeId as string;

    const qrcode = await db
      .select()
      .from(qrcodeLogin)
      .where(eq(qrcodeLogin.qrcodeId, qrcodeId))
      .execute();

    if (qrcode.length === 0) {
      return null;
    }

    const qrcodeData = qrcode[0];
    if (qrcodeData.status !== 'confirmed' || !qrcodeData.userId) {
      return null;
    }

    if (qrcodeData.expires < Date.now()) {
      return null;
    }

    return {
      id: qrcodeData.userId,
    };
  },
});
