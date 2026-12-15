import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  health()  {
    return { success: true, message: 'API RS Husada berjalan' };
  }
}
