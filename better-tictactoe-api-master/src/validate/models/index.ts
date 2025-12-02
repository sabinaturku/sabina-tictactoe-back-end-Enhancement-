import { UpdateValidateRequest as UpdateValidateRequestInterface } from '../interfaces/index2';
import { IsDateString,  IsNotEmpty, IsNumber, IsString, MaxLength, MinLength, IsIn, Min,Max, ValidateIf } from 'class-validator';
import {Type} from 'class-transformer';
export class UpdateValidateRequest implements UpdateValidateRequestInterface {
  @IsNotEmpty()
  @IsString()
  @MinLength(5)
  @MaxLength(50)
  name: string;

  //age
  @IsNotEmpty()
  @Type(()=>Number)
  @IsNumber()
  @Min(1)
  @Max(150)
  age:number;


  //date of birth
  @IsNotEmpty()
  @IsDateString()
  dateOfBirth: string;


  //married
  @ValidateIf((o)=> o.age>18)
  @IsNotEmpty()
  @IsString()
  @IsIn(["married", "single"])
  married:"married" | "single";

}
