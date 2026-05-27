import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity("students")
@Index(["email"], { unique: true })
@Index(["dni"], { unique: true })
export class Student {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ length: 80 })
  firstName: string;

  @Column({ length: 120 })
  lastName: string;

  @Column({ length: 180 })
  email: string;

  @Column({ length: 20 })
  dni: string;

  @Column({ length: 30, nullable: true })
  phone?: string;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
