import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ExamServiceService } from '../exam-service.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  users: any;

  loginid: any = '';
  password: string = '';
  role: string = '';
  showerrorMsg: Boolean = false;

  constructor(
    private loginservice: ExamServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  validateLogin() {
    if (this.role == 'student') {
      if (this.loginid == '' ) {
       // alert('Enter a login id ');
       Swal.fire('Oops', 'You need to enter a login id !!', 'warning')
      }else if(this.password == ''){
        //alert('Enter a  password');
        Swal.fire('Oops', 'You need to enter a  password !!', 'warning')
      }
       else {
        this.loginservice.loginstudent(this.loginid).subscribe((data) => {
          this.users = data;

          if (this.users == null) {
            console.log(data);
            this.showerrorMsg = true;
          } else if (this.users.password == this.password) {
            sessionStorage.setItem('userid', this.users.userid);
            console.log(data);
            console.log(this.users);
            console.log(this.users.password);
            //alert('Login Successfull');
            Swal.fire('Thank you...', ' login successfull !', 'success')
            this.router.navigate(['homepage']);
          } else this.showerrorMsg = true;
        });
      }
    } else if (this.role == 'admin') {
      if (this.loginid == '' || this.password == '') {
        alert('Invalid UserId or Password');
      } else if (this.password == 'admin') {
        console.log('XYZ');
        this.router.navigate(['adminpage']);
      }
    } else {
     // alert('You need to select admin/student');
     Swal.fire('Oops', 'You need to select admin/student !!', 'warning')
    }
  }
}
