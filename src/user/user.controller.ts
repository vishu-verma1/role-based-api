import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, BadRequestException } from '@nestjs/common';
import { UserService } from './user.service';
import { AuthGuard } from 'src/auth/guard/jwt.guard';
import { UserDto } from './dto/user.dto';
import { Roles } from 'src/decorators/role.decorator';
import { Role } from 'src/enums/role.enums';
import { RolesGuard } from 'src/auth/Roles/role.guard';
import { TaskDto } from '../task/dto/task.dto';
import { createTaskSchema } from 'src/schemas/task.shcema';


@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('get')
  @Roles(Role.USER)
  @UseGuards(RolesGuard, AuthGuard )
  findAll() {
    console.log("geting")
    // return this.userService.findAll();
  }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.userService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
  //   return this.userService.update(+id, updateUserDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.userService.remove(+id);
  // }
}
