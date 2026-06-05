import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Comment {
  id: number;
  author: string;
  text: string;
  date: Date;
}

@Component({
  selector: 'app-comment-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './comment-chat.html',
  styleUrls: ['./comment-chat.scss']
})
export class CommentChatComponent {
  comments: Comment[] = [];
  newComment = {
    author: '',
    text: ''
  };
  nextId = 1;
  
  addComment() {
    if (this.newComment.author.trim() && this.newComment.text.trim()) {
      this.comments.unshift({
        id: this.nextId++,
        author: this.newComment.author,
        text: this.newComment.text,
        date: new Date()
      });
      this.newComment = { author: '', text: '' };
    }
  }
  
  deleteComment(id: number) {
    this.comments = this.comments.filter(c => c.id !== id);
  }
  
  formatDate(date: Date): string {
    return date.toLocaleString();
  }
}