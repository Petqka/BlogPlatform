import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OnInit } from '@angular/core';
import { BlogPostService } from '../../blog-post/services/blog-post.service';
import { Observable } from 'rxjs';
import { BlogPost } from '../../blog-post/models/blog-post.model';
import { NgIf } from '@angular/common';
import { CommonModule } from "@angular/common";
import { MarkdownModule } from 'ngx-markdown';
import { HttpClientModule } from '@angular/common/http';
@Component({
  selector: 'app-blog-details',
  standalone: true,
  imports: [NgIf, CommonModule, MarkdownModule, HttpClientModule],
  templateUrl: './blog-details.component.html',
  styleUrl: './blog-details.component.css'
})
export class BlogDetailsComponent implements OnInit {
  urlHandle?: string | null;
  blogPost$?: Observable<BlogPost>;


  constructor(private route: ActivatedRoute,
    private blogPostService: BlogPostService) {
  }

  ngOnInit(): void {
    this.route.paramMap
    .subscribe({
      next: (params) => {
        this.urlHandle = params.get('urlHandle');
      }
    });

    if (this.urlHandle) {
      this.blogPost$ = this.blogPostService.getBlogPostByUrlHandle(this.urlHandle);
    }
  }
}
