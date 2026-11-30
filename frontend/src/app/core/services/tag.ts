import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { IpostTag } from '../interfaces/models/post-tag.model.interface';
import { Itag } from '../interfaces/models/tag.model.interface';

@Service()
export class Tag {

     baseUrl = environment.BACKEND_API_URL+'/api/tags';
    httpClient = inject(HttpClient)

    getPostTags(id: number){
        return this.httpClient.get<IpostTag[]>(this.baseUrl + '/getPostTagRelations/' + id);
    }
    

    getTags(slug: string){
            return this.httpClient.get<Itag>(this.baseUrl + `/getTagBySlug/` + slug);
        }
}
