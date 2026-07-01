import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note';

@Component({
  selector: 'app-add-note',
  standalone: false,
  templateUrl: './add-note.html',
  styleUrl: './add-note.css',
})
export class AddNote {
  note: Note = {
  id: 0,
  title: '',
  content: '',
  category: '',
  isFavorite: false,
  createdDate: new Date()
};
constructor(
    private noteService: NoteService,
    private router: Router
  ) {}

  saveNote() {

    if (
      !this.note.title ||
      !this.note.category ||
      !this.note.content
    ) {
      alert('Please fill all fields');
      return;
    }

    this.note.id = Date.now();
    this.note.createdDate = new Date();
    this.noteService.addNote(this.note);
    alert('Note Added Successfully');
    this.router.navigate(['/notes']);
  
  }

}




