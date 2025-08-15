import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {AccountDetails} from '../model/accounts.model';

@Injectable({
  providedIn: 'root'
})
export class AccountsService {
  backendHost:string="http://localhost:8080";
  constructor(private http :HttpClient) { }

  public getAccount(accountId:string, page:number,size:number):Observable<AccountDetails>{
    return this.http.get<AccountDetails>(`${this.backendHost}/accounts/${accountId}/pageOperations?page=${page}&size=${size}`);

  }
  public debitAccount(accountId:string, amount:number,description:string){
    let data ={accountId:accountId,amount:amount,description:description}
    return this.http.post(`${this.backendHost}/accounts/debitAccount`, data);

  }
  public creditAccount(accountId:string, amount:number,description:string){
    let data ={accountId:accountId,amount:amount,description:description}
    return this.http.post(`${this.backendHost}/accounts/creditAccount`,data);

  }
  public Transfer(accountSource:string,accountDestination:string,amount:number,description:string){
    let data ={accountSource,accountDestination,amount,description}
    return this.http.post(`${this.backendHost}/accounts/transferMoney`,data);

  }
}
