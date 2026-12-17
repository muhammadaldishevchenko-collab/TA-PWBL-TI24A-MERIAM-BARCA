import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('mcu_packages')
export class McuPackage {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 150 }) name: string;
  @Column({ length: 160, unique: true }) slug: string;
  @Column({ type: 'int' }) price: number;
  @Column({ type: 'text' }) description: string;
  @Column({ type: 'jsonb', default: () => "'[]'" }) items: string[];
  @Column({ type: 'text', nullable: true }) preparation: string | null;
  @Column({ default: true }) isActive: boolean;
}
