import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { ExamServiceService } from '../exam-service.service';
import { Topic } from '../topic';

@Component({
  selector: 'app-select-exam',
  templateUrl: './select-exam.component.html',
  styleUrls: ['./select-exam.component.css']
})
export class SelectExamComponent implements OnInit {

  tid: any;
  topics:any;

  constructor(private exameService:ExamServiceService,private router:Router) { 
    
  }

  ngOnInit(): void {

    if(sessionStorage.getItem('userid') == null)
    {
      this.router.navigate(['homepage']);
    }

    this.exameService.getTopics().subscribe(
      (data)=>{
        console.log(data);
        this.topics = data;
        console.log(this.topics)
      },
      (error)=>{
        console.log(error);
      }
    )
  }
    selBtnClicked(tid:string)
    { 
    //   console.log("tid to inspage", tid)
    //   // this.router.navigate(['instructionpage', tid])
    //   // this.router.navigate(['instructionpage']);
    //   alert(tid);
    //   this.router.navigate(['instructionpage'], {
    //     queryParams: {
    //       tid:tid
    //     }
    // })
    

      this.router.navigate(['exampage',tid], {
        queryParams: {
            level:1,
            m:0
        }
    })
  }

}
