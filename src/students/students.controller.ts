import { Controller } from "@nestjs/common";
import { MessagePattern, Payload } from "@nestjs/microservices";
import { CreateStudentDto } from "./dto/create-student.dto";
import { UpdateStudentDto } from "./dto/update-student.dto";
import { StudentsService } from "./students.service";

@Controller()
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @MessagePattern({ cmd: "students.findAll" })
  findAll() {
    return this.studentsService.findAll();
  }

  @MessagePattern({ cmd: "students.create" })
  create(@Payload() dto: CreateStudentDto) {
    return this.studentsService.create(dto);
  }

  @MessagePattern({ cmd: "students.findOne" })
  findOne(@Payload("id") id: string) {
    return this.studentsService.findOne(id);
  }

  @MessagePattern({ cmd: "students.update" })
  update(@Payload() payload: { id: string; dto: UpdateStudentDto }) {
    return this.studentsService.update(payload.id, payload.dto);
  }

  @MessagePattern({ cmd: "students.remove" })
  remove(@Payload("id") id: string) {
    return this.studentsService.remove(id);
  }
}
