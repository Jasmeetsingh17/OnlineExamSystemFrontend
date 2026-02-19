import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ExamServiceService } from '../exam-service.service';
import { Questions } from '../questions';
import { Reportcard } from '../reportcard';

@Component({
  selector: 'app-exam-page',
  templateUrl: './exam-page.component.html',
  styleUrls: ['./exam-page.component.css'],
})
export class ExamPageComponent implements OnInit {
  tid: any;
  tlevel: any;
  questions: any;

  timeLeft: number = 1500;
  secs: number = 0;
  mins: number = 0;
  interval: any;

  qArray = new Array<Questions>();
  q: Questions;
  selected_option: any;
  counter = 1;
  b = false;
  marks = 0;
  qmarks:any;
  passingmarks: any;
  remarks = 'Fail';
  rid: any;
  report: Reportcard;

  constructor(
    private actRouter: ActivatedRoute,
    private service: ExamServiceService,
    private router: Router
  ) {
    this.q = new Questions();
    this.report = new Reportcard();
  }

  startTimer() {
    this.interval = setInterval(() => {
      if(this.timeLeft > 0) {
        this.timeLeft--;
        this.mins = Math.round(this.timeLeft/60);
        this.secs = this.timeLeft%60;
      } else {
        //this.timeLeft = 10;
        clearInterval(this.interval);
        this.submitButton();
      }
    },1000)
  }

  ngOnInit(): void {
    this.startTimer();
    this.tid = this.actRouter.snapshot.paramMap.get('tid');
    console.log('this is topic id in exam page component', this.tid);

    this.tlevel = this.actRouter.snapshot.queryParamMap.get('level');
    console.log('this is level in exam page component', this.tlevel);

    this.qmarks = this.actRouter.snapshot.queryParamMap.get('m');
    console.log('this is marks in exam page component', this.qmarks);

    this.service.getQuestions(this.tid, this.tlevel).subscribe(
      (data) => {
        this.questions = data;
        this.qArray = this.questions;
        this.passingmarks = this.qArray.length;
        console.log(this.qArray);
        this.q = this.qArray[0];
      },
      (error) => {
        console.log(error);
      }
    );
  }

  nextQuestion() {
    console.log('Selected option ' + this.selected_option);
    console.log('Correct option ' + this.q.correct_Ans);

    if (this.selected_option == this.q.correct_Ans) {
      this.marks++;
    }

    if (this.counter < this.qArray.length) {
      this.q = this.qArray[this.counter];
      this.counter++;
    } else {
      console.log('End');
      this.b = true;
    }
  }
  
  submitButton() {
    //alert("Test Submitted");
    debugger;
    this.qmarks = parseInt(this.qmarks)+ this.marks;
    alert('You have scored ' + this.marks + ' out of ' + this.passingmarks);
    if (this.marks > this.passingmarks / 2) {
      //alert("You've passed the test with " +this.marks +" and the passing marks where " +this.passingmarks/2);
      this.remarks = 'Pass';
    } else {
      alert("You've failed the test");
    }

    if (this.remarks == 'Fail' || this.tlevel == 3) {
      //this.rid = prompt('Enter your report card unique id');
      this.rid = Math.floor(Math.random() * 10000);
      this.report.rid = this.rid;
      this.report.userid = sessionStorage.getItem('userid');
      this.report.tid = this.q.tid;
      this.report.marks = this.qmarks;
      this.report.remarks = this.remarks;

      console.log('this is the report got from user', this.report);

      let responce = this.service.postReportCard(this.report).subscribe(
        (data) => {
          console.log(data);
          console.log('Data added');
        },
        (error) => {
          console.log(error);
        }
      );

      console.log("Responce in exam page", responce);

      this.router.navigate(['reportcard', this.rid], {
        queryParams: {
          level: this.tlevel,
          topic: this.tid,
          remarks: this.remarks,
          m: this.qmarks
        },
      }).then(() => {
        window.location.reload();
      });
    }
    else{
      this.router.navigate(['reportcard',this.tid], {
        queryParams: {
          level: this.tlevel,
          topic: this.tid,
          remarks: this.remarks,
          m: this.qmarks
        }
    }).then(() => {
      window.location.reload();
    });
    }
    // this.router.navigate(['reportcard',{report:JSON.stringify(this.report)}]);
  }

  logout() {
    this.service.logoutButton();
  }
}
