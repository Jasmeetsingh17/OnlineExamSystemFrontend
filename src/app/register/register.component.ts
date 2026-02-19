import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { ExamServiceService } from '../exam-service.service';
import { Users } from '../users';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  registerForm!: FormGroup;
  user: Users = new Users();

  constructor(
    private fb: FormBuilder,
    private userService: ExamServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      fullname: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      mobile_number: ['', Validators.required],
      dob: ['', Validators.required],
      state: ['', Validators.required],
      city: ['', Validators.required],
      college: ['', Validators.required],
      yearofcompletion: ['', Validators.required]
    });
  }

  saveUser() {
    if (this.registerForm.invalid) return;

    this.user = this.registerForm.value;

    this.userService.saveUser(this.user).subscribe(
      () => {
        Swal.fire('Thank you...', 'Register successful!', 'success');
        this.router.navigate(['login']);
      },
      error => console.log(error)
    );
  }
}
