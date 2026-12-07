import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Post } from '../../../../core/services/post';
import { Ipost } from '../../../../core/interfaces/models/post.model.interface';
import moment from 'moment';
import { Tag } from '../../../../core/services/tag';
import { IpostTag } from '../../../../core/interfaces/models/post-tag.model.interface';
import { Icomment } from '../../../../core/interfaces/models/comment.model.interface';
import { Comment } from '../../../../core/services/comment';
import { Auth } from '../../../../core/services/auth';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [
    RouterLink,
    ReactiveFormsModule
  ],
  templateUrl: './post-detail.html',
  styleUrl: './post-detail.css'
})
export class PostDetail {

  moment: any = moment


  route = inject(ActivatedRoute);
  tagsService = inject(Tag);
  postService = inject(Post);
  commentService = inject(Comment);
  authService = inject(Auth);
  fb = inject(FormBuilder);

   form = this.fb.group({
    content: ['']
  })


  post = signal<Ipost | null>(null);

  postTags = signal<IpostTag[]>([]);

  comments = signal<Icomment[]>([]);

  constructor() {
    this.route.params.subscribe((params) => {
      
      this.loadPost(params['slug']);

    });
  }


  loadPost(slug: string){
    this.postService.getPostBySlug(slug).subscribe((data) => {
        // ✅ Utilise .set(data) pour mettre à jour la valeur du signal
        this.post.set(data);

       this.loadTags();
       this.loadComments();
      });
  }



  loadTags() {
  const postId = this.post()?.id; // 👈 On récupère l'ID depuis le signal

  if (postId) {
    this.tagsService.getPostTags(postId).subscribe((tags) => {
      this.postTags.set(tags);
    });
  }
}


loadComments(){
  const postId = this.post()?.id; // 👈 On récupère l'ID depuis le signal

  if (postId) {
    this.commentService.getComments(String(postId)).subscribe((data) => {
      console.log('✅ Commentaires reçus :', data);
      this.comments.set(data);

      
    });
  }
}

submitComment() {
 
  this.commentService.createComment( this.form.value.content!, this.post()!.id).subscribe({
    next: () => {
      this.loadComments();
      this.form.reset();
    },
    error: (err) => {
      if (err && err.error && err.error.message) {
        alert(err.error.message);
      }
      console.error(err);
    }
  });
}


}

