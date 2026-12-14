import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TagsList } from './tags-list/tags-list';
import { TagsEditor } from './tags-editor/tags-editor';

const routes: Routes = [
  {
    path:'', component: TagsList
  },
   {
      path:'add', component: TagsEditor
    },
      {
      path:':slug', component: TagsEditor
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TagsRoutingModule {}
