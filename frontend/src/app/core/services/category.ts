import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Icategory } from '../interfaces/models/category.model.interface';

@Service()
export class Category {
        baseUrl = environment.BACKEND_API_URL+'/api/categories';
    httpClient = inject(HttpClient);

    getCategoryBySlug(slug: string){
        return this.httpClient.get<Icategory>(`${this.baseUrl}/slug/${slug}`);
    }
}
