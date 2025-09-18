import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PostService } from '../post-service';
import { Post } from '../post';

@Component({
  selector: 'app-edit',
  imports: [RouterModule, FormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.css'
})
export class Edit {
  id = '';
  title = '';
  body = '';
  error = '';

    constructor(private PostService: PostService, private router: Router, private route: ActivatedRoute) {}

    ngOnInit(): void {
      this.id = this.route.snapshot.params['postId'];
      console.log(this.id);
      this.PostService.findPost(this.id).subscribe((post: Post) =>{
        this.title = post.title;
        this.body = post.body;
      });
    }

    Submit() {
      if(!this.title || !this.body) {
        this.error = 'Title and Body are required';
        return;
      }

      const input = {
        id: 1,
        title: this.title,
        body: this.body
      };

      this.PostService.updatePost(this.id, input).subscribe();
      alert('Post created successfully');

      this.router.navigate(['/posts']);

    }
}
