import { ApiProperty } from '@nestjs/swagger';

export class TaskDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  description: string;
}