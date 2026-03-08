import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentsService {

students: any[] = [];

findAll(){
return this.students;
}

create(student: any){
this.students.push(student);
return student;
}

update(id: number, student: any){
return student;
}

remove(id: number){
return { message: "Student deleted" };
}

}