import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('admins')
export class Admin {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 50, unique: true }) username: string;
  @Column({ length: 100 }) passwordHash: string; // hasil bcrypt, BUKAN password asli
}
