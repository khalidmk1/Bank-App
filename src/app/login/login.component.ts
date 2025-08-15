import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {AuthService} from '../services/auth.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit{
  formLogin !: FormGroup;
constructor(private fb:FormBuilder,private authservice:AuthService ,private router :Router ) {}
ngOnInit() {
  this.formLogin=this.fb.group({
    username : this.fb.control(""),
    password : this.fb.control("")
  })
}
  handleLogin() {
    let username = this.formLogin.value.username;
    let pwd = this.formLogin.value.password;
    this.authservice.login(username, pwd).subscribe({
      next: (data: any) => {
        const token = data.token || data['access-token'] || data.access_token;
        if (token && typeof token === 'string') {
          this.authservice.loadProfile(token);
          this.router.navigateByUrl("/admin");
        } else {
          console.error('Token JWT non trouvé dans la réponse:', data);
        }
      },
      error: err => {
        console.log(err);
      }
    });

  }

}
