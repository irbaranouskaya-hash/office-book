import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Office } from '../../office/entities/office.entity';
import { Booking } from '../../booking/entities/booking.entity';

@Entity()
export class Room {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  capacity: number;

  @Column()
  floor: number;

  @ManyToOne(() => Office, (office) => office.rooms)
  office: Office;

  @OneToMany(() => Booking, (booking) => booking.room)
  bookings: Booking[];
}
