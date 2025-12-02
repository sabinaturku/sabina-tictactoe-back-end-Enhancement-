import { Controller, Post, Body } from '@nestjs/common';
import {ValidateService} from './validate.service';
import { UpdateValidateRequest } from './interfaces/index2';
import { BaseResponse } from '../interfaces';


@Controller('validate')
export class ValidateController{
    constructor(private readonly ValidateService: ValidateService){
      
    }
    @Post('newForm')
      getConfig(@Body() bodyRequest: UpdateValidateRequest): Promise<BaseResponse> {
        return this.ValidateService.validateS(bodyRequest);
      }

    }

    