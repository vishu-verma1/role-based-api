import { UUIDV4 } from 'sequelize';
import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Role } from 'src/enums/role.enums';
import { User } from 'src/user/entities/user.entity';

@Table
export class Task extends Model<Task> {
  @Column({
    type: DataType.UUID,
    defaultValue: UUIDV4,
    primaryKey: true,
  })
  declare id: string;

  @AllowNull(false)
  @Column({
    type: DataType.STRING,
  })
  declare name: string;

  @AllowNull(false)
  @Column({
    type: DataType.STRING,
  })
  declare description: string;

  @Column({
    type: DataType.UUID,
  })
  @ForeignKey(() => User)
  declare userId: string;

  @BelongsTo(() => User)
  user: User;
}
