import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {AccountsService} from '../services/accounts.service';
import {catchError, Observable, throwError} from 'rxjs';
import {AccountDetails} from '../model/accounts.model';
import {AuthService} from '../services/auth.service';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './accounts.component.html',
  styleUrl: './accounts.component.css'
})
export class AccountsComponent implements OnInit{
  accountFormGroup !: FormGroup;
  currentPage : number= 0;
  pageSize : number=5;
  accountObservable !: Observable<AccountDetails>
  operationFormGroup! : FormGroup;
  errorMessage !: string
  constructor(private fb:FormBuilder, private accountService: AccountsService, public authService:AuthService) {}

  ngOnInit() {
    this.accountFormGroup=this.fb.group({
      accountId : this.fb.control((''))
    });
    this.operationFormGroup=this.fb.group({
      operationType: this.fb.control(null),
      amount : this.fb.control(0),
      description : this.fb.control(null),
      accountDestination: this.fb.control(null)
    })
  }
  handleSearchAccount(){
    let accountId : string= this.accountFormGroup.value.accountId;
   this.accountObservable =this.accountService.getAccount(accountId,this.currentPage,this.pageSize).pipe(
     catchError(err => {
       this.errorMessage=err.message;
       return throwError(err);
     })
   );
  }

  gotoPge(page: number) {
    this.currentPage=page;
    this.handleSearchAccount();

  }
  handleAccountOperation() {
        let accountId : string =this.accountFormGroup.value.accountId;
        let operationType=this.operationFormGroup.value.operationType;
        let amount:number=this.operationFormGroup.value.amount;
        let description : string=this.operationFormGroup.value.description;
        let accounDestination:string=this.operationFormGroup.value.accountDestination;

        if (operationType=='DEBIT'){
            this.accountService.debitAccount(accountId,amount,description).subscribe({
              next:(data)=>{
                alert("Success DEBIT");
                this.operationFormGroup.reset();
                this.handleSearchAccount();
              },
              error:err => {
                 console.log(err);      }
            });
        }else if (operationType=='CREDIT'){
          this.accountService.creditAccount(accountId,amount,description).subscribe({
            next:(data)=>{
              alert("Success CREDIT");
              this.operationFormGroup.reset();
              this.handleSearchAccount();
            },
            error:err => {
              console.log(err);      }
          });

        }
        else if (operationType=='TRANSFER'){
          this.accountService.Transfer(accountId,accounDestination,amount,description).subscribe({
            next:(data)=>{
              alert("Success TRANSFER");
              this.operationFormGroup.reset();
              this.handleSearchAccount();
            },
            error:err => {
              console.log(err);      }
          });
        }
  }
}
