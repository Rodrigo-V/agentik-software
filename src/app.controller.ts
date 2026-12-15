import { Controller, Get } from '@nestjs/common';

@Controller('api')
export class AppController {
  @Get('health')
  health() {
    return {
      ok: true,
      company: 'Agentik Software SPA',
      service: 'agentik-web',
      timestamp: new Date().toISOString(),
    };
  }
}
