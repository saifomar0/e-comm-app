import { CategoriesService } from './../../../core/services/categories/categories.service';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss'
})
export class CategoriesComponent 
{
  private categoriesService:CategoriesService=inject(CategoriesService)
  categorie=signal<any[]>([])
  ngOnInit()
  {
    this.getAllcategories()
  }
  getAllcategories()
  {
    return this.categoriesService.getAllCategories().subscribe({
      next:(res)=>
      {
          
         this.categorie.set(res.data)  
      },
      error:(err)=>
      {
         console.log('jlffljljadsjladfddf',err)
      }
    })
  }
}
