import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller() // localhost:3000
export class AppController {
  constructor(private readonly appService: AppService) {}

  // AppService

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
