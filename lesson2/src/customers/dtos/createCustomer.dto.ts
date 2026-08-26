import { IsEmail, IsInt, IsNotEmpty, IsNotEmptyObject, ValidateNested } from 'class-validator';
import { createAddressDto } from './createAddress.dto';
import { Type } from 'class-transformer';

export class CreateCustomerDto {
  @IsInt()
  id: number;
  @IsNotEmpty()
  name: string;
  @IsEmail()
  email: string;
  @ValidateNested()
  @Type(() => createAddressDto)
  @IsNotEmptyObject()
  address: createAddressDto;
}
