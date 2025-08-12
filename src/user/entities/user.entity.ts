import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from 'base.entity';

@Entity('User')
export class User extends BaseEntity {
  @Column()
  name: string;
  @Column()
  password: string;
  @Column()
  email: string;
  @Column()
  phone: string;
  @Column({ nullable: true })
  address: string
  @Column({ nullable: true })
  role: Role;
  

 
}

export enum Role {
  SUPPLIER = 'supplier',
  ADMIN = 'admin',
  CUSTOMER = 'customer',
}
