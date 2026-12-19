import { SelectionModel } from '@angular/cdk/collections';
import { Component, inject } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import moment from 'moment';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { lastValueFrom } from 'rxjs';
import { RouterModule } from '@angular/router';
import { Post } from '../../../../core/services/post';
import { Ipost } from '../../../../core/interfaces/models/post.model.interface';


@Component({
  imports: [
            MatTableModule, 
            MatCheckboxModule, 
            MatButtonModule, 
            MatIcon,
            RouterModule
  ],
  selector: 'app-posts-list',
  styleUrl: './posts-list.css',
  templateUrl: './posts-list.html',
})
export class PostsList {
  moment = moment;
  displayedColumns: string[] = [
    'select','id', 'title','totalComments','categoryId', 'createdAt', 'updatedAt', 'actions'
  ];
  dataSource = new MatTableDataSource<Ipost>([]);
  selection = new SelectionModel<Ipost>(true, []);
  postService = inject(Post);

constructor(){
  this.loadPosts();
}


  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }

    this.selection.select(...this.dataSource.data);
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: Ipost): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} `;
  }


  // call Backend data to Frontend
loadPosts(){
  this.postService.getPosts({}).subscribe(posts => {
    this.dataSource.data = posts
  })
}

// Delete Posts
deleteSelectedPosts(){
  const selectedPosts = this.selection.selected;
  const selectedPostIds = selectedPosts.map(post => post.id);
  let promises = 
  selectedPostIds.map((id)=>{
    let ob = this.postService.deletePost(id);
    // convert into 
    return lastValueFrom(ob)
  });

  Promise.all(promises).then(()=>{
    this.loadPosts();
  });
    
}
}
 