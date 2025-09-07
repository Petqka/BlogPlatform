import { Component, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Category } from "../models/category.model";
import { CategoryService } from "../services/category.service";
import { NgIf, NgForOf } from "@angular/common";
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [RouterLink, NgIf, NgForOf, AsyncPipe],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.css'
})
export class CategoryListComponent implements OnInit {

  categories$?: Observable<Category[]>;

   constructor(private categoryService: CategoryService) { }

   ngOnInit(): void {
    this.categories$ = this.categoryService.getAllCategories();
  }
}
