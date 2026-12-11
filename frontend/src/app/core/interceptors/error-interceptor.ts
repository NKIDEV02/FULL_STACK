import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(Auth);
 

 return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if(error.status === 401){
        console.log('Unauthorized access detected. Logging out...');
      authService.logout();
      }

      return throwError(() =>error);
    })
 )
};
