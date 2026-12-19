import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Icomment } from '../interfaces/models/comment.model.interface';
import { Auth } from './auth';


@Injectable({
    providedIn: 'root'
})


export class Comment {
    baseUrl = environment.BACKEND_API_URL+'/api/comments';
    httpClient = inject(HttpClient);
    authService = inject(Auth)

    getComments(postId: string){
        return this.httpClient.get<Icomment[]>(`${this.baseUrl}/${postId}`);
    }

    createComment(content: string, postId: number){
        return this.httpClient.post<Icomment[]>(`${this.baseUrl}`, {content, postId});
    }

    deleteComment(commentId: number){
    const ob = this.httpClient.delete<Icomment>(`${this.baseUrl}`, {
        body: {commentId}
    });

    return ob;
}
}
