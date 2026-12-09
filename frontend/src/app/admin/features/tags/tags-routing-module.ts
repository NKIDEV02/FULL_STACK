import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TagsList } from './tags-list/tags-list';

const routes: Routes = [
  {
    path:'', component: TagsList
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TagsRoutingModule {}
