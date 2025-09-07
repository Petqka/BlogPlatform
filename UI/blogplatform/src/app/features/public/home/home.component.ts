import { Component } from '@angular/core';
import { BlogPostService } from '../../blog-post/services/blog-post.service';
import { OnInit } from '@angular/core';
import { BlogPost } from '../../blog-post/models/blog-post.model';
import { Observable } from 'rxjs';
import { RouterLink } from "@angular/router";
import { CommonModule } from "@angular/common";
import { NgFor } from '@angular/common';
import { NgIf } from '@angular/common';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule, NgFor, NgIf],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  blogs$?: Observable<BlogPost[]>;

  constructor(private blogPostService: BlogPostService) {
  
  }

  ngOnInit(): void {
    this.blogs$ =this.blogPostService.getAllBlogPosts();
    }
}
