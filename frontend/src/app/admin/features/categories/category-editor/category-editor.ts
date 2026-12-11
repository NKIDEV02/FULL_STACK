import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Category } from '../../../../core/services/category';
import { ActivatedRoute, Router } from '@angular/router';
import { Icategory } from '../../../../core/interfaces/models/category.model.interface';

@Component({
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule
  ],
  selector: 'app-category-editor',
  styleUrl: './category-editor.css',
  templateUrl: './category-editor.html',
})
export class CategoryEditor {
private cdr = inject(ChangeDetectorRef); // En haut de la classe
  
  fb = inject(FormBuilder);
  categoryService = inject(Category);
  router = inject(Router);
  route = inject(ActivatedRoute);
  category: Icategory | undefined;

  form = this.fb.group({
    name: ['', Validators.required],
    id: ['']
  })


  constructor(){
    this.route.params.subscribe((data) => {
      const slug = data['slug'];
      if(slug){
        this.categoryService.getCategoryBySlug(slug).subscribe((category) => {
          this.category = category;
          this.form.patchValue({
            id: category.id+'',
            name: category.name
          })
          this.form.updateValueAndValidity();
          this.cdr.detectChanges(); // Force la mise à jour immédiate du titre
        });
      }
    });
  }


  create(){
    if(this.form.invalid)return;

    this.categoryService.addCategory({name: this.form.value.name!}).subscribe(() => {
      this.router.navigate(['/admin/categories'])
    })
  }


  update(){
    if(this.form.invalid)return;

    this.categoryService.updateCategory({
      id: parseInt(this.form.value.id!),
      name: this.form.value.name!
    }).subscribe(() => {
      alert('Category updated')
    })
  }


}
