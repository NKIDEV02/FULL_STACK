import { inject, Injectable } from '@angular/core'; // Note : @Injectable({ providedIn: 'root' }) est le décorateur standard d'Angular
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Ipost } from '../interfaces/models/post.model.interface';

@Injectable({ providedIn: 'root' })
export class Post {

    baseUrl = environment.BACKEND_API_URL + '/api/posts';
    httpClient = inject(HttpClient);

    getPosts(filters: { categoryId?: number, tagId?: number }) {
        let url = this.baseUrl;

        const params = new URLSearchParams();
        if (filters.categoryId) {
            params.set('categoryId', filters.categoryId.toString());
        }

        if (filters.tagId) {
            params.set('categoryId', filters.tagId.toString());
        }

        const queryString = params.toString();
        if (queryString) {
            url += '?' + queryString;
        } 

        // <-- ICI : passez `url` au lieu de `this.baseUrl` !
        return this.httpClient.get<Ipost[]>(url);
    }

    getPostBySlug(slug: string) {
        return this.httpClient.get<Ipost>(`${this.baseUrl}/slug/${slug}`);
    }

    
    deletePost(id: number){
    const ob = this.httpClient.delete(`${this.baseUrl}`, {
        body: {id}
    });

    return ob;
}    



// from tag edit

addPost({title, content, categoryId, tagIds}:{title: string, content: string, categoryId: number, tagIds: number[]}) {
    return this.httpClient.post<Ipost>(this.baseUrl, {title, content, categoryId, tagIds});
}


updatePost({id, title, content, categoryId, tagIds}:{id: number, title: string, content: string, categoryId: number, tagIds: number[]}) {
    return this.httpClient.put<Ipost>(this.baseUrl, {id, title, content, categoryId, tagIds});
}


}
