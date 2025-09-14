import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { Mandolphin } from './decorators/mandolphin.decorator';


@Mandolphin()
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }


  



}
