import { Component, inject, input, Input, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Post } from '../../../../core/services/post';
import { Ipost } from '../../../../core/interfaces/models/post.model.interface';

@Component({
    selector: 'app-posts-list',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './posts-list.html',
    styleUrl: './posts-list.css'
})
export class PostsList implements OnInit {

  @Input() categoryId?: number; 
  @Input() tagId?: number;

  posts = signal<Ipost[]>([]);
  postService = inject(Post);

  ngOnInit(): void {
    this.loadPosts()
  }
    ;

  loadPosts(): void {
  this.postService.getPosts({
    categoryId: this.categoryId,
    tagId: this.tagId
  }).subscribe((data) => {
    this.posts.set(data);
  });
}

}
