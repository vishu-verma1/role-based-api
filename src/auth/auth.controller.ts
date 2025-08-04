import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
  Put,
  Query,
} from '@nestjs/common';

import { createUserSchema, signInSchema } from 'src/schemas/user.schema';
import { AuthService } from './auth.service';
import { ApiBody } from '@nestjs/swagger';
import { SignInUserDto, UserDto } from 'src/user/dto/user.dto';


@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async signUp(@Body() userDto: UserDto) {
    const validation = createUserSchema.safeParse(userDto);
    if (!validation.success) {
      throw new BadRequestException(validation.error.errors);
    }

    return this.authService.registerUser(userDto);
  }

  @Post('login')
  async signIn(@Body() userSignInDto: SignInUserDto) {
    const validation = signInSchema.safeParse(userSignInDto);
    if (!validation.success) {
      throw new BadRequestException(validation.error.errors);
    }

    return this.authService.validateUser(userSignInDto);
  }
}
