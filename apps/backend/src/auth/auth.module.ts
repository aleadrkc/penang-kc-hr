import { Module } from '@nestjs/common';
import { FirebaseAdminService } from './firebase-admin.service';
import { AuthGuard } from './auth.guard';

@Module({
  providers: [FirebaseAdminService, AuthGuard],
  exports: [FirebaseAdminService, AuthGuard],
})
export class AuthModule {}
