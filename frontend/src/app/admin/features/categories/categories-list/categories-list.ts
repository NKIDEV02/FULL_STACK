import { SelectionModel } from '@angular/cdk/collections';
import { Component, inject } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Icategory } from '../../../../core/interfaces/models/category.model.interface';
import moment from 'moment';
import { Category } from '../../../../core/services/category';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { lastValueFrom } from 'rxjs';
import { RouterModule } from '@angular/router';



@Component({
  imports: [
            MatTableModule, 
            MatCheckboxModule, 
            MatButtonModule, 
            MatIcon,
            RouterModule
          ],
  selector: 'app-categories-list',
  styleUrl: './categories-list.css',
  templateUrl: './categories-list.html',
})
export class CategoriesList {
  moment = moment;
  displayedColumns: string[] = [
    'select','id', 'name','createdAt', 'updatedAt', 'actions'
  ];
  dataSource = new MatTableDataSource<Icategory>([]);
  selection = new SelectionModel<Icategory>(true, []);
  categoryService = inject(Category)

constructor(){
  this.loadCategories();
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
  checkboxLabel(row?: Icategory): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} `;
  }


  // call Backend data to Frontend
loadCategories(){
  this.categoryService.getCategories().subscribe(categories => {
    this.dataSource.data = categories
  })
}

// Delete Category
deleteSelectedCategories(){
  const selectedCategories = this.selection.selected;
  const selectedCategoryIds = selectedCategories.map(category => category.id);
  let promises = 
  selectedCategoryIds.map((id)=>{
    let ob = this.categoryService.deleteCategory(id);
    // convert into 
    return lastValueFrom(ob)
  });

  Promise.all(promises).then(()=>{
    this.loadCategories();
  });
    
}

}
