import { Injectable } from '@angular/core';
import { IRes, Istudent } from '../models/student';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
stdArr : Array<Istudent> =[
  {
    fname: 'jhon',
    lname: 'Doe',
    email: 'jhon@gmai.com',
    contact: 1234567890,
    stdId: '111',
    isActive: false
  },
    {
    fname: 'july',
    lname: 'Doe',
    email: 'july@gmai.com',
    contact: 2345678900,
    stdId: '112',
    isActive: true
  },
   {
    fname: 'march',
    lname: 'Doe',
    email: 'march@gmai.com',
    contact: 1345678900,
    stdId: '113',
    isActive: true
  },
   {
    fname: 'april',
    lname: 'Doe',
    email: 'april@gmai.com',
    contact: 3456789000,
    stdId: '114',
    isActive: false
  }
]

private editStdSub$ : Subject<Istudent> = new Subject()
editStdObs$ : Observable<Istudent> = this.editStdSub$.asObservable()
  constructor() { }


createStudent(student : Istudent) : Observable<IRes<Istudent>> {
  this.stdArr.push(student)
  return of({
    msg : `The Student with id ${student.stdId} added successfully !!!`,
    data : student

  })
}

  emitEditStd(std : Istudent){
    this.editStdSub$.next(std)
  }
  
  fetchStudents() : Observable<Istudent[]> {
    return of(this.stdArr)
  }
 
  updateStudent(updatedStd : Istudent){
    let GET_INDEX = this.stdArr.findIndex(s => s.stdId === updatedStd.stdId)
    this.stdArr[GET_INDEX] = updatedStd
    return of({
      msg : `The Student with id ${updatedStd.stdId} is updated successfully !!!`,
      data : updatedStd
    })

  }


  removeStd(id:string): Observable<IRes<Istudent>>{
    let GET_INDEX = this.stdArr.findIndex(s => s.stdId === id);
    let removeStd = this.stdArr.splice(GET_INDEX, 1)
    return of ({
      msg : `The student with id ${id} removed successfully !!!`,
      data: removeStd[0]
    })
  }

}

