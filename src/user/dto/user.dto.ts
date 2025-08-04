import { ApiProperty } from '@nestjs/swagger';
import { Role } from 'src/enums/role.enums';

export class UserDto {
  @ApiProperty()
  username: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  password: string;

  @ApiProperty({ enum: Role, default: Role.USER })
  role: Role;
}

export class SignInUserDto {
  @ApiProperty()
  email: string;

  @ApiProperty()
  password: string;
}
