import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { StudentsService } from './students.service';

@Controller('students')
export class StudentsController {

constructor(private service: StudentsService){}

@Get()
getStudents(){
return this.service.findAll();
}

@Post()
addStudent(@Body() student){
return this.service.create(student);
}

@Put(':id')
updateStudent(@Param('id') id, @Body() student){
return this.service.update(id, student);
}

@Delete(':id')
deleteStudent(@Param('id') id){
return this.service.remove(id);
}

}