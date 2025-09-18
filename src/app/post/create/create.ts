import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PostService } from '../post-service';

@Component({
  selector: 'app-create',
  imports: [RouterModule, FormsModule],
  templateUrl: './create.html',
  styleUrl: './create.css'
})
export class Create {
  title = '';
  body = '';
  error = '';

  constructor(private PostService: PostService, private router: Router) {}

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

    this.PostService.createPost(input).subscribe();
    alert('Post created successfully');

    this.router.navigate(['/posts']);

  }


}
