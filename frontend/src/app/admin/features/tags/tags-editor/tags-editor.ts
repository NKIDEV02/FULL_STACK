import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router } from '@angular/router';
import { Tag } from '../../../../core/services/tag';
import { Itag } from '../../../../core/interfaces/models/tag.model.interface';


@Component({
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule
  ],
  selector: 'app-tags-editor',
  styleUrl: './tags-editor.css',
  templateUrl: './tags-editor.html',
})
export class TagsEditor {
  private cdr = inject(ChangeDetectorRef); // En haut de la classe
  
  fb = inject(FormBuilder);
  tagService = inject(Tag);
  router = inject(Router);
  route = inject(ActivatedRoute);
  tag: Itag | undefined;

  form = this.fb.group({
    name: ['', Validators.required],
    id: ['']
  })


  constructor(){
    this.route.params.subscribe((data) => {
      const slug = data['slug'];
      if(slug){
        this.tagService.getTag(slug).subscribe((tag) => {
          this.tag = tag;
          this.form.patchValue({
            id: tag.id+'',
            name: tag.name
          })
          this.form.updateValueAndValidity();
          this.cdr.detectChanges(); // Force la mise à jour immédiate du titre
        });
      }
    });
  }


  create(){
    if(this.form.invalid)return;

    this.tagService.addTag({name: this.form.value.name!}).subscribe(() => {
      this.router.navigate(['/admin/tags'])
    })
  }


  update(){
    if(this.form.invalid)return;

    this.tagService.updateTag({
      id: parseInt(this.form.value.id!),
      name: this.form.value.name!
    }).subscribe(() => {
      alert('Tag updated')
    })
  }

}
