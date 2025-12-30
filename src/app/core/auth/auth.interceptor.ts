// import {
//   HttpInterceptorFn
// } from '@angular/common/http';
// import {AuthService} from './auth';
//
//
// @Injectable()
// export class AuthInterceptor implements HttpInterceptorFn {
//
//   constructor(private authService: AuthService) {}
//
//   intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
//     // console.log(req);
//     alert('Inceptor');
//     const  authToken = this.authService.getToken();
//     const authReq= req.clone( {
//       headers: req.headers.set('Authorization',authToken)
//     })
//
//     return next.handle(authReq).pipe(
//       tap( {
//         next: (event  ) => {
//           if (event instanceof HttpResponse) {
//             console.log(event);
//             // alert('Inceptor');
//           }
//         }
//       })
//     );
//   }
// }



import {HttpInterceptorFn} from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Добавляем заголовок Authorization ко всем запросам
  const authToken = 'your-auth-token-here'; // замените на реальный токен


  const clonedRequest = req.clone({
    headers: req.headers.set('Authorization', `Bearer ${authToken}`)
  });
     console.log(clonedRequest);
  // Передаём изменённый запрос дальше по цепочке
  return next(clonedRequest);
};
