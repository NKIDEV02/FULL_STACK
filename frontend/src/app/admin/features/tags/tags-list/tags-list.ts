import { SelectionModel } from '@angular/cdk/collections';
import { Component, inject } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import moment from 'moment';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { lastValueFrom } from 'rxjs';
import { RouterModule } from '@angular/router';
import { Itag } from '../../../../core/interfaces/models/tag.model.interface';
import { Tag } from '../../../../core/services/tag';


@Component({
  imports: [
            MatTableModule, 
            MatCheckboxModule, 
            MatButtonModule, 
            MatIcon,
            RouterModule
  ],
  selector: 'app-tags-list',
  styleUrl: './tags-list.css',
  templateUrl: './tags-list.html',
})
export class TagsList {
  moment = moment;
  displayedColumns: string[] = [
    'select','id', 'name','createdAt', 'updatedAt', 'actions'
  ];
  dataSource = new MatTableDataSource<Itag>([]);
  selection = new SelectionModel<Itag>(true, []);
  tagService = inject(Tag);

constructor(){
  this.loadTags();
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
  checkboxLabel(row?: Itag): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} `;
  }


  // call Backend data to Frontend
loadTags(){
  this.tagService.getTags().subscribe(tags => {
    this.dataSource.data = tags
  })
}

// Delete Tags
deleteSelectedTags(){
  const selectedTags = this.selection.selected;
  const selectedTagIds = selectedTags.map(tag => tag.id);
  let promises = 
  selectedTagIds.map((id)=>{
    let ob = this.tagService.deleteTag(id);
    // convert into 
    return lastValueFrom(ob)
  });

  Promise.all(promises).then(()=>{
    this.loadTags();
  });
    
}
}
