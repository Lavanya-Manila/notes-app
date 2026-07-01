import { Component, OnInit} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note';
@Component({
  selector: 'app-note-details',
  standalone: false,
  templateUrl: './note-details.html',
  styleUrl: './note-details.css',
})
export class NoteDetails implements OnInit{
    note?: Note;

  constructor(
    private route: ActivatedRoute,
    private noteService: NoteService
  ) {}

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );
    console.log('Note ID:',id);
    this.note = this.noteService.getNoteById(id);
    console.log('Note Found:',this.note);
  }
}
