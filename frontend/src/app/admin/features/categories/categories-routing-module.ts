import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CategoriesList } from './categories-list/categories-list';
import { CategoryEditor } from './category-editor/category-editor';

const routes: Routes = [
  {
    path:'', component: CategoriesList
  },
    {
    path:'add', component: CategoryEditor
  },
    {
    path:'edit/:slug', component: CategoryEditor
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CategoriesRoutingModule {}
