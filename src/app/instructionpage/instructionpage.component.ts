// import { Component, OnInit } from '@angular/core';
// import { ActivatedRoute , Router } from '@angular/router';
// import { ExamServiceService } from '../exam-service.service';

// @Component({
//   selector: 'app-instructionpage',
//   templateUrl: './instructionpage.component.html',
//   styleUrls: ['./instructionpage.component.css']
// })
// export class InstructionpageComponent implements OnInit {

//   tid:any;

//   constructor( private actRouter: ActivatedRoute, private examService: ExamServiceService , private router:Router ) { }

//   ngOnInit(): void {
//     this.tid = this.actRouter.snapshot.paramMap.get('tid');
//     alert(this.tid)
//     console.log('this is topic id in instruction page', this.actRouter.snapshot.paramMap);
//   }

//   gotoExam() {
//     alert(this.tid)
//     this.router.navigate(['exampage'],{
//       queryParams: {
//         tid:this.tid,
//         level:1,
//         m:0
//       }
//     })
//   } 

// }
