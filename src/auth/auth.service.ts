import {
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/sequelize';
import * as bcrypt from 'bcrypt';
import { CreationAttributes, UniqueConstraintError } from 'sequelize';
import { SignInUserDto, UserDto } from 'src/user/dto/user.dto';
import { User } from 'src/user/entities/user.entity';
@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    @InjectModel(User)
    private userModel: typeof User,
  ) {}

  //login
  async validateUser(userSignInDto: SignInUserDto) {
    try {
      const user = await this.userModel.findOne({
        where: { email: userSignInDto.email },
      });

      if (!user) {
        throw new HttpException(
          'invalid Email and Password',
          HttpStatus.UNAUTHORIZED,
        );
      }

      const comparePassword = bcrypt.compare(
        userSignInDto.password,
        user.password,
      );

      if (!comparePassword) {
        throw new HttpException(
          'invalid Email and Password',
          HttpStatus.UNAUTHORIZED,
        );
      }

      const { password, ...userWithoutPassword } = user.get({ plain: true });
      const payload = { sub: user.id, email: user.email, roles: user.role };
      const access_token = await this.jwtService.signAsync(payload, {
        secret: process.env.JWT_SECRET,
      });
      return {
        message: 'User logged in successfully',
        user: userWithoutPassword,
        access_token,
      };
    } catch (error) {
      throw new HttpException(
        'User Login Failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  //registring User
  async registerUser(
    userDto: UserDto,
  ): Promise<{ message: string; user: Partial<User>; access_token: string }> {
    try {
      const hashedPassword = await bcrypt.hash(userDto.password, 10);
      // console.log(hashedPassword, userDto.username,"====")

      const user = await this.userModel.create({
        username: userDto.username,
        email: userDto.email,
        password: hashedPassword,
        role: userDto.role,
      } as CreationAttributes<User>);

      const { password, ...userWithoutPassword } = user.get({ plain: true });
      // console.log(userWithoutPassword,"---")
      const payload = { sub: user.id, email: user.email, roles:user.role };
      const access_token = await this.jwtService.signAsync(payload);

      return {
        message: 'User registered successfully',
        user: userWithoutPassword,
        access_token,
      };
    } catch (error) {
      // console.log(error, '-----====');
      if (error instanceof UniqueConstraintError) {
        throw new HttpException(
          'Username or email already exists',
          HttpStatus.CONFLICT,
        );
      }
      throw new HttpException(
        'User registration failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
