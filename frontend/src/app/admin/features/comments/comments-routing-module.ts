import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommentsList } from './comments-list/comments-list';

const routes: Routes = [
  {
    path:':postId', component: CommentsList
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CommentsRoutingModule {}
