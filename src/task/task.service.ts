import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CreationAttributes } from 'sequelize';
import { TaskDto } from 'src/task/dto/task.dto';
import { Task } from './entities/task.entity';

@Injectable()
export class TaskService {
  constructor(@InjectModel(Task) private taskModel: typeof Task) {}

  async createTask(createTaskDto: TaskDto) {
    try {
      const task = await this.taskModel.create({
        name: createTaskDto.name,
        description: createTaskDto.description,
      } as CreationAttributes<Task>);

      return { message: 'Task Created Sucessfully ', task };
    } catch (error) {
      console.log("In UserService's creatTask Error", error);
      throw new HttpException(
        'An error occurred while creating the task',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getTask(taskId: string) {
    try {
      const task = await this.taskModel.findByPk(taskId);

      if (!task) {
        throw new HttpException('Task not found', HttpStatus.NOT_FOUND);
      }
      return task;
    } catch (error) {
      console.log("In UserService's getting Task Error", error);
      throw new HttpException(
        'An error occurred while fetching the task',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getAllTasks() {
    try {
      return await this.taskModel.findAll();
    } catch (error) {
      console.log("In TaskService's getAllTasks Error", error);
      throw new HttpException(
        'An error occurred while fetching all tasks',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async deleteTask(taskId: string) {
    try {
      const task = await this.taskModel.findByPk(taskId);
      if (!task) {
        throw new HttpException('Task not found', HttpStatus.NOT_FOUND);
      }
      await task.destroy();
      return { message: 'Task is deletd successfuly' };
    } catch (error) {
      console.log("In TaskService's deleteTask Error", error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'An error occurred while deleting the task',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
