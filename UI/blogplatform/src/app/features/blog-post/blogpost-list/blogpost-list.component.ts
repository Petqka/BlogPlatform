import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { OnInit } from '@angular/core';
import { BlogPostService } from '../services/blog-post.service';
import { Observable } from 'rxjs';
import { BlogPost } from '../models/blog-post.model';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-blogpost-list',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './blogpost-list.component.html',
  styleUrl: './blogpost-list.component.css'
})
export class BlogpostListComponent implements OnInit {
  blogPosts$: Observable<BlogPost[]> | undefined;
  
  
  constructor(private blogPostService: BlogPostService) { 
    this.blogPosts$ = this.blogPostService.getAllBlogPosts();
  }
  
  ngOnInit(): void {

  }
}
