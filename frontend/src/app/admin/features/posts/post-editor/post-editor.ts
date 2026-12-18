import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router } from '@angular/router';
import { Post } from '../../../../core/services/post';
import { Ipost } from '../../../../core/interfaces/models/post.model.interface';
import { Icategory } from '../../../../core/interfaces/models/category.model.interface';
import { Category } from '../../../../core/services/category';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { Itag } from '../../../../core/interfaces/models/tag.model.interface';
import { Tag } from '../../../../core/services/tag';


@Component({
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    MatSelectModule,
    MatChipsModule,
    MatIconModule
  ],
  selector: 'app-post-editor',
  styleUrl: './post-editor.css',
  templateUrl: './post-editor.html',
})
export class PostEditor {
  private cdr = inject(ChangeDetectorRef); // En haut de la classe
  
  fb = inject(FormBuilder);
  postService = inject(Post);
  categoryService = inject(Category);
  tagService = inject(Tag);
  router = inject(Router);
  route = inject(ActivatedRoute);
  post: Ipost | undefined;
  categories: Icategory[] = [];
  tags: Itag[] = [];
  showTagsDropdown = false;


  form = this.fb.group({
    title: ['', Validators.required],
    id: [''],
    content: ['', Validators.required],
    categoryId: ['', Validators.required],
    tagIds: this.fb.array([]),
  })


  get selectedTags(){
    return this.tags.filter((tag) =>{
      return this.form.value.tagIds?.includes(tag.id);
    });
  }



  constructor(){

    this.loadCategories();
    this.loadTags();

    this.route.params.subscribe((data) => {
      const slug = data['slug'];
      if(slug){
        this.postService.getPostBySlug(slug).subscribe((post) => {
          this.post = post;
          this.form.patchValue({
            id: post.id+'',
            title: post.title,
            content: post.content,
            categoryId: post.categoryId as any,
          })

          this.form.updateValueAndValidity();
          this.cdr.detectChanges(); // Force la mise à jour immédiate du titre

          this.tagService.getPostTags(post.id).subscribe((tags) => {
            const tagIds = tags.map(tag=>tag.tagId);

            const tagIdsFormArray = this.form.get('tagIds') as FormArray;
            // tagIdsFormArray.clear(); // Évite les doublons
            tagIds.forEach((tagId)=>{
              tagIdsFormArray.push(this.fb.control(tagId));
            });

            this.cdr.detectChanges(); // Force la mise à jour immédiate du titre

          });
        });
      }
    });
  }


loadCategories(){
  this.categoryService.getCategories().subscribe((categories) =>{
    this.categories = categories;
  })
}


loadTags(){
  this.tagService.getTags().subscribe((tags) =>{
    this.tags = tags;
  })
}

create() {
  if (this.form.invalid) return;

  this.postService.addPost({
    title: this.form.value.title!,
    content: this.form.value.content!,
    categoryId: Number(this.form.value.categoryId!), // <-- Converti en number
    tagIds: (this.form.value.tagIds || []).map(Number),
  }).subscribe(() => {
    this.router.navigate(['/admin/posts']);
  });
}

update() {
  if (this.form.invalid) return;

  this.postService.updatePost({
    id: parseInt(this.form.value.id!),
    title: this.form.value.title!,
    content: this.form.value.content!,
    categoryId: Number(this.form.value.categoryId!), // <-- Converti en number
    tagIds: (this.form.value.tagIds || []).map(Number),
  }).subscribe(() => {
    alert('Post updated');
  });
}


addTag(tagId:number){
  const tagIdsFormArray = this.form.get('tagIds') as FormArray;
  tagIdsFormArray.push(this.fb.control(tagId));

  // hide tags dropdown
  this.showTagsDropdown = false;
}


removeTag(tagId:number){
  const tagIdsFormArray = this.form.get('tagIds') as FormArray;
  const index = tagIdsFormArray.controls.findIndex((
    control
  ) => {
    return control.value === tagId;
  });


  tagIdsFormArray.removeAt(index);


}

}
 