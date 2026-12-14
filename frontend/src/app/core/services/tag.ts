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
    

    getTag(slug: string){
            return this.httpClient.get<Itag>(this.baseUrl + `/getTagBySlug/` + slug);
        }
    

   getTags(){
           return this.httpClient.get<Itag[]>(this.baseUrl);
       }
   

    deleteTag(id: number){
    const ob = this.httpClient.delete(`${this.baseUrl}`, {
        body: {id}
    });

    return ob;
}    

// from tag edit

    addTag({name}:{name: string}) {
        return this.httpClient.post<Itag>(this.baseUrl, {name});
    }


    updateTag({id, name}:{id: number, name: string}) {
        return this.httpClient.put<Itag>(this.baseUrl, {id, name});
    }

}
