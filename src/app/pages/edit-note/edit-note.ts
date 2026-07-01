
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note';
@Component({
  selector: 'app-edit-note',
  standalone: false,
  templateUrl: './edit-note.html',
  styleUrl: './edit-note.css',
})
export class EditNote {
   note!: Note;

  constructor(
    private route: ActivatedRoute,
    private noteService: NoteService,
    private router: Router
  ) {}

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    const existingNote =
      this.noteService.getNoteById(id);

    if (existingNote) {

      this.note = { ...existingNote };

    }

  }
   updateNote(): void {

    this.noteService.updateNote(this.note);

    alert('Note Updated Successfully');

    this.router.navigate(['/notes']);

  }
}
