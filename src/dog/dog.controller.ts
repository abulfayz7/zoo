import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { DogService } from './dog.service';
import { Request, Response } from 'express';

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}
  
    @Get()
    public getHello(): string {
      return this.dogService.getHello();
    }
  
    @Get("greet/:id")
    //public introduce(@Req() request: Request, @Res() response: Response) { // this how we used get req and res
    public introduce(@Param() params: any, @Query() query: any): string {
      console.log("Params:", params);
      console.log("Query:", query);
      // console.log("Req query is:", request.params);
      // console.log("Req query is:", request.query);
      // // const result = this.dogService.introduce();
      // response.status(200).send(result);
      return this.dogService.introduce(); // this how we will response in NestJS
    }

    @Post("edit")
    public modifyDetail(@Body() body: any ): string {
      console.log("Body:", body);
      return this.dogService.modifyDetail();
    }
}
