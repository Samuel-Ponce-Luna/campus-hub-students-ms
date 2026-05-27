import { HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { isUniqueViolation, rpcError } from "../common/rpc-error";
import { CreateStudentDto } from "./dto/create-student.dto";
import { UpdateStudentDto } from "./dto/update-student.dto";
import { Student } from "./entities/student.entity";

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private readonly studentsRepository: Repository<Student>,
  ) {}

  findAll() {
    return this.studentsRepository.find({
      order: {
        lastName: "ASC",
        firstName: "ASC",
      },
    });
  }

  async create(dto: CreateStudentDto) {
    try {
      const student = this.studentsRepository.create(dto);
      return await this.studentsRepository.save(student);
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw rpcError(
          HttpStatus.CONFLICT,
          "A student with that email or DNI already exists",
          "Conflict",
        );
      }

      throw error;
    }
  }

  async findOne(id: string) {
    const student = await this.studentsRepository.findOneBy({ id });

    if (!student) {
      throw rpcError(HttpStatus.NOT_FOUND, "Student not found", "Not Found");
    }

    return student;
  }

  async update(id: string, dto: UpdateStudentDto) {
    const student = await this.findOne(id);

    try {
      Object.assign(student, dto);
      return await this.studentsRepository.save(student);
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw rpcError(
          HttpStatus.CONFLICT,
          "A student with that email or DNI already exists",
          "Conflict",
        );
      }

      throw error;
    }
  }

  async remove(id: string) {
    const student = await this.findOne(id);
    await this.studentsRepository.remove(student);

    return {
      id,
      deleted: true,
    };
  }
}
