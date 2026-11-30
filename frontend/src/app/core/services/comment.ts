import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Icomment } from '../interfaces/models/comment.model.interface';

@Service()
export class Comment {
       baseUrl = environment.BACKEND_API_URL+'/api/comments';
    httpClient = inject(HttpClient);

    getComments(postId: string){
        return this.httpClient.get<Icomment[]>(`${this.baseUrl}/${postId}`);
    }
}
