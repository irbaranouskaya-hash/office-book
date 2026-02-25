import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { City } from '../../city/entities/city.entity';
import { Room } from '../../room/entities/room.entity';

@Entity()
export class Office {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  address: string;

  @ManyToOne(() => City, (city) => city.offices)
  city: City;

  @OneToMany(() => Room, (room) => room.office)
  rooms: Room[];
}
