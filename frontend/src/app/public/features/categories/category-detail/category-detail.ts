import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PostsList } from '../../posts/posts-list/posts-list';
import { Category } from '../../../../core/services/category';
import { Icategory } from '../../../../core/interfaces/models/category.model.interface';

@Component({
  imports: [
    PostsList
  ],
  selector: 'app-category-detail',
  styleUrl: './category-detail.css',
  templateUrl: './category-detail.html',
})

export class CategoryDetail {
  route = inject(ActivatedRoute);
  categoryService = inject(Category);

  category = signal<Icategory | null>(null);

  constructor() {
    this.route.params.subscribe((params) => {
      if (params['slug']) {
        this.loadCategory(params['slug']);
      }
    });
  }

  loadCategory(slug: string) {
    this.categoryService.getCategoryBySlug(slug).subscribe((data) => {
      this.category.set(data);
    });
  }
}

