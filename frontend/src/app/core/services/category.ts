import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Icategory } from '../interfaces/models/category.model.interface';
import { Auth } from './auth';

@Service()
export class Category {
    baseUrl = environment.BACKEND_API_URL+'/api/categories';
    httpClient = inject(HttpClient);
    authService = inject(Auth)

    getCategoryBySlug(slug: string){
        return this.httpClient.get<Icategory>(`${this.baseUrl}/slug/${slug}`);
    }


    getCategories(){
        return this.httpClient.get<Icategory[]>(this.baseUrl);
    }

    deleteCategory(id: number){
        const ob = this.httpClient.delete(`${this.baseUrl}`, {
            body: {id}
        });

        return ob;
    }


    addCategory({name}:{name: string}) {
        return this.httpClient.post<Icategory>(this.baseUrl, {name});
    }


    updateCategory({id, name}:{id: number, name: string}) {
        return this.httpClient.put<Icategory>(this.baseUrl, {id, name});
    }
}
