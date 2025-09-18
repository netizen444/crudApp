import { Component } from '@angular/core';
import { Post } from '../post';
import { PostService } from '../post-service';
import { RouterLink, RouterModule } from "@angular/router";

@Component({
  selector: 'app-index',
  imports: [RouterModule, RouterLink],
  templateUrl: './index.html',
  styleUrl: './index.css'
})
export class Index {
  posts: Post[] = [];

  constructor(private PostService: PostService) { }

  ngOnInit(): void{
    this.loadPosts();
  }

  deletePost(id: number) {
    if(confirm("Are you sure to remove this post?")){
      this.PostService.deletePost(id).subscribe(()=>{
         this.loadPosts();
      });
    }
  }

  loadPosts(){
    this.PostService.getPosts().subscribe((data: Post[]) => {
      this.posts = data;
    });
  }

}
