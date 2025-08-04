import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { AuthGuard } from 'src/auth/guard/jwt.guard';
import { RolesGuard } from 'src/auth/Roles/role.guard';
import { Roles } from 'src/decorators/role.decorator';
import { Role } from 'src/enums/role.enums';
import { TaskDto } from 'src/task/dto/task.dto';
import { createTaskSchema } from 'src/schemas/task.shcema';
import { Request } from 'express';

@UseGuards(AuthGuard,RolesGuard)
@Controller('task')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Post('create')
  @Roles(Role.SUPERADMIN, Role.ADMIN) // only super admin and admin will be able to create task
  // @UseGuards(RolesGuard, AuthGuard)
  async create(@Body() createTaskDto: TaskDto) {
    const validation = createTaskSchema.safeParse(createTaskDto);
    if (!validation.success) {
      throw new BadRequestException(validation.error.errors);
    }

    return await  this.taskService.createTask(createTaskDto);
  }

  @Get('get-task/:taskId')
  @Roles(Role.USER, Role.ADMIN, Role.SUPERADMIN) // super admin, admin and user can fetch task
  getTasks(@Req() req: Request) {
    const taskId = req.params.taskId;
    if (!taskId) {
      throw new BadRequestException('Task ID is required');
    }
    return this.taskService.getTask(taskId);
  }

  @Get('getAll-task')
  @Roles(Role.USER, Role.ADMIN, Role.SUPERADMIN) // super admin, admin and user can fetch all task
  async getAllTasks(@Req() req: Request) {
    return await this.taskService.getAllTasks();
  }

  @Delete('delete-task/:taskId')  // only super Admin can Delete Task 
  @Roles(Role.SUPERADMIN)
  async deleteTask(@Req() req: Request) {
    const taskId = req.params.taskId;
    if (!taskId) {
      throw new BadRequestException('Task ID is required');
    }
     return await this.taskService.deleteTask(taskId);
  }
}
