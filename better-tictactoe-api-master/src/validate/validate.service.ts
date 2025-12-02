import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { UpdateValidateRequest as UpdateValidateRequestInterface } from './interfaces/index2';
import { BaseResponse } from '../interfaces';
import { UpdateValidateRequest } from './models';

@Injectable()
export class ValidateService{
    async validateS(
        rawData:UpdateValidateRequestInterface,

    ): Promise <BaseResponse>{
        const data=plainToInstance(UpdateValidateRequest,rawData);
        
        //validazione standard 
        const validationErrors=await validate(data);
        if(validationErrors.length>0){
            return {
                success:false,
                errors:validationErrors,
            };
        }

        const {name, age, dateOfBirth,married}=data;
         //controllo del nome
        if(name.length<5 || name.length>50){
            return{
                success:false,
                message:"il nome deve essere lungo minimo 5 e max 50 caratteri",
                errors:[]
            };
        }

        //controllo del età
        if(age<1 || age >150){
        return {
          success:false,
          message:"L'età deve essere compresa tra 1 e 150",
          errors:[]
        };
      }

      //età inserita deve corrispondere alla data inserita

      const realAge=calcolaAge(new Date(dateOfBirth));
      if(realAge !==age){
        return {
          success: false,
          message:"età inserità è diversa",
          errors:[]
        };
      }

     

        return {
            success: true,
            data,
        };
       
    

    //funzione per calcolare l'età
    function calcolaAge(dateOfBirth: Date): number {
        const today=new Date();
        const birthDate= new Date(dateOfBirth);

        let age=today.getFullYear()- birthDate.getFullYear();
        const hasBirthdayPassed= today.getMonth()>birthDate.getMonth() ||
        (today.getMonth() === birthDate.getMonth() &&
        today.getDate() >= birthDate.getDate());

        if(!hasBirthdayPassed){
            age--;
        }
        return age;


    };

}
    

 

    
}