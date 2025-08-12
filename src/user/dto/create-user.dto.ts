import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../entities/user.entity';
import { IsOptional } from 'class-validator';

export class CreateUserDto {
@ApiProperty()
  name: string;

@ApiProperty()
  password: string;

@ApiProperty()
email: string;

@ApiProperty()
phone: string;

@ApiProperty()
address: string;


}
