import { Injectable, Logger } from '@nestjs/common';
import { App, getApps, initializeApp, cert } from 'firebase-admin/app';

@Injectable()
export class FirebaseAdminService {
  private readonly app: App | null;

  constructor() {
    this.app = this.init();
  }

  private init(): App | null {
    if (getApps().length > 0) {
      return getApps()[0];
    }

    const projectId = process.env.FIREBASE_PROJECT_ID;
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
    const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

    if (!projectId || !clientEmail || !privateKey) {
      Logger.warn('Firebase Admin env vars are not fully set; auth is disabled.');
      return null;
    }

    return initializeApp({
      credential: cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    });
  }

  getApp(): App | null {
    return this.app;
  }
}
