import { Component, inject, signal } from '@angular/core';
import { PostsList } from '../../posts/posts-list/posts-list';
import { ActivatedRoute } from '@angular/router';
import { Tag } from '../../../../core/services/tag';
import { Itag } from '../../../../core/interfaces/models/tag.model.interface';

@Component({
  imports: [PostsList],
  selector: 'app-tag-detail',
  styleUrl: './tag-detail.css',
  templateUrl: './tag-detail.html',
})
export class TagDetail {

  route = inject(ActivatedRoute);
  tag = signal<Itag | null>(null);

  tagService = inject(Tag);


  constructor(){
    this.route.params.subscribe(params=>{
     const slug = params['tag'];

      this.loadTag(slug)
    });
  }


  loadTag(tag: string){
    //const postId = this.post()?.id; // 👈 On récupère l'ID depuis le signal

    this.tagService.getTags(tag).subscribe((data) => {
      this.tag.set(data);

      
    });
  }
  
 
}
