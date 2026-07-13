import { Module } from '@nestjs/common';
import { GreetCommand } from './command/greet.command';
import { BasicCommand } from './command/basic.command';

@Module({
  imports: [],
  controllers: [],
  providers: [GreetCommand, BasicCommand],
})
export class AppModule { }
