import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ExamServiceService } from '../exam-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reportcard',
  templateUrl: './reportcard.component.html',
  styleUrls: ['./reportcard.component.css'],
})
export class ReportcardComponent implements OnInit {

  userid: any;
  reportuserid: any;
  showNextLevel: boolean = false;
  tlevel: any;
  tid: any;
  remarks: any;
  qmarks: any;
  nextLevel: any;

  constructor(
    private actRouter: ActivatedRoute,
    private service: ExamServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.tid = this.actRouter.snapshot.queryParamMap.get('topic');
    this.tlevel = this.actRouter.snapshot.queryParamMap.get('level');
    this.remarks = this.actRouter.snapshot.queryParamMap.get('remarks');
    this.qmarks = this.actRouter.snapshot.queryParamMap.get('m');

    this.nextLevel = parseInt(this.tlevel) + 1;

    if (this.remarks == 'Pass' && parseInt(this.tlevel) != 3) {
      this.showNextLevel = true;
    }

    // ✅ Get userid from session storage
    this.userid = sessionStorage.getItem('userid');

    // ✅ Single API call
    this.service.getSingleReportcard(this.userid).subscribe(
      (data) => {
        this.reportuserid = data;
        console.log("All Reports: ", this.reportuserid);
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