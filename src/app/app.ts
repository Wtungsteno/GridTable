import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Student } from '../interfaces/studentInterface';
import { StudentService } from '../services/student-service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy{
  protected readonly title = signal('TabellaGriglia');
  
  getStudentSubscription: Subscription | null;
  students: Student[];
  
  constructor(private studentService: StudentService) {
    this.getStudentSubscription = null;
    this.students = [];
  }

  ngOnInit(): void {
    this.getStudentSubscription = this.loadStudents();
  }

  loadStudents(): Subscription {
    return this.getStudentSubscription = this.studentService.getStudents().subscribe({
      next: (data: Student[]) => {
        this.students = data;
      }
    });
  }

  ngOnDestroy(): void {
    if( this.getStudentSubscription) {
      this.getStudentSubscription.unsubscribe();
    }
  }
}
