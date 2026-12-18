import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PostEditor } from './post-editor/post-editor';
import { PostsList } from './posts-list/posts-list';

const routes: Routes = [
  {
    path: '', component: PostsList
  },
  {
    path:'add', component: PostEditor
  },
  {
    path:'edit/:slug', component: PostEditor
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PostsRoutingModule {}
