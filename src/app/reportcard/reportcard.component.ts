import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ExamServiceService } from '../exam-service.service';
import { Reportcard } from '../reportcard';
import { Router } from '@angular/router';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-reportcard',
  templateUrl: './reportcard.component.html',
  styleUrls: ['./reportcard.component.css'],
})
export class ReportcardComponent implements OnInit {
  rid: any;
  userid: any;
  reportrid: any;
  reportuserid: any;
  showNextLevel: boolean = false;
  tlevel: any;
  tid: any;
  remarks: any;
  showReportCard: any;
  qmarks: any;
  nextLevel: any;
  constructor(
    private actRouter: ActivatedRoute,
    private service: ExamServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.rid = this.actRouter.snapshot.paramMap.get('rid');
    console.log(this.rid);

    this.tid = this.actRouter.snapshot.queryParamMap.get('topic');
    console.log('this is topic in report card page component', this.tid);

    this.tlevel = this.actRouter.snapshot.queryParamMap.get('level');
    console.log('this is level in report card page component', this.tlevel);
    this.nextLevel = parseInt(this.tlevel) +1;

    this.remarks = this.actRouter.snapshot.queryParamMap.get('remarks');
    console.log('this is remarks in report card page component', this.remarks);

    this.qmarks = this.actRouter.snapshot.queryParamMap.get('m');
    console.log('this is marks in report page component', this.qmarks);

    if (this.remarks == 'Pass' && this.tlevel !=3) {
      this.showReportCard = true;
      this.showNextLevel = true;
    }
    else{
      this.service.getReportCard(this.rid).subscribe(
        (data) => {
          console.log('data inside getReportCard ' + data);
          this.reportrid = data;
          console.log('this is reportrid' + this.reportrid);
          console.log('this is reesult --- ', this.reportrid);
          
          // for(let d of this.reportrid)
          // {
          //   console.log("Inside rid");
          //   console.log(d);
          // }
        },
        (error) => {
          console.log(error);
        }
      );
    }

    

    this.userid = this.actRouter.snapshot.paramMap.get('userid');
    console.log('ths.userid inside report card ' + this.userid);

    this.service.getSingleReportcard(this.userid).subscribe(
      (data) => {
        console.log('data inside getSingleReportCard - ' + data);
        this.reportuserid = data;
        //console.log(this.report);
        for (let d of this.reportuserid) {
          console.log('Inside userid');
          console.log(d);
        }
      },
      (error) => {
        console.log(error);
      }
    );
  }
  goToNxt() {
    this.router.navigate(['exampage', this.tid], {
      queryParams: {
        level: parseInt(this.tlevel) + 1,
        m: this.qmarks
      },
    });
  }
  goHome(){
    this.service.logoutButton();
    this.router.navigate(['homepage']);
  }
}
