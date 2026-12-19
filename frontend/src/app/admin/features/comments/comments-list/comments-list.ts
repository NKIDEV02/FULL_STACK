import { SelectionModel } from '@angular/cdk/collections';
import { Component, inject } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import moment from 'moment';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { lastValueFrom } from 'rxjs';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Icomment } from '../../../../core/interfaces/models/comment.model.interface';
import { Comment } from '../../../../core/services/comment';



@Component({
  imports: [
            MatTableModule, 
            MatCheckboxModule, 
            MatButtonModule, 
            MatIcon,
            RouterModule
  ],
  selector: 'app-comments-list',
  styleUrl: './comments-list.css',
  templateUrl: './comments-list.html',
})
export class CommentsList {
   moment = moment;
  displayedColumns: string[] = [
    'select','id', 'content','createdAt', 'updatedAt'
  ];
  dataSource = new MatTableDataSource<Icomment>([]);
  selection = new SelectionModel<Icomment>(true, []);
  commentService = inject(Comment);
  route = inject(ActivatedRoute);
  postId?: number;

constructor(){
  this.route.params.subscribe(params => {
    this.postId = params['postId'];

    this.loadComments();
  });
 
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
  checkboxLabel(row?: Icomment): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} `;
  }


  // call Backend data to Frontend
loadComments(){
  this.commentService.getComments(
    this.postId as any
  ).subscribe(comments => {
    this.dataSource.data = comments
  })
}

// Delete Comments
deleteSelectedComments(){
  const selectedComments = this.selection.selected;
  const selectedCommentIds = selectedComments.map(comment => comment.id);
  let promises = 
  selectedCommentIds.map((id)=>{
    let ob = this.commentService.deleteComment(id);
    // convert into 
    return lastValueFrom(ob)
  });

  Promise.all(promises).then(()=>{
    this.loadComments();
  });
    
}
}
