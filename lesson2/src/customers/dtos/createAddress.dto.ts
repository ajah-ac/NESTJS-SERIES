/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsNotEmpty, IsNumberString } from 'class-validator';

export class createAddressDto {
  @IsNotEmpty()
  line1!: string;
  line2!: string;
  @IsNotEmpty()
  @IsNumberString()
  zip1!: number;
  @IsNumberString()
  zip2!: number;
}
