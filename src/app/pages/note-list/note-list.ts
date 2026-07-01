import { Component } from '@angular/core';
import { Note } from '../../models/note';
import { NoteService } from '../../services/note.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-note-list',
  standalone: false,
  templateUrl: './note-list.html',
  styleUrl: './note-list.css',
})
export class NoteList {

  notes: Note[] = [];
  filteredNotes: Note[] = [];

  searchText = '';
  selectedCategory = 'All';

  constructor(
    private noteService: NoteService
  ) {}

  ngOnInit(): void {

    this.notes = this.noteService.getNotes();

    this.filteredNotes = [...this.notes];
  }

  filterNotes() {

    this.filteredNotes = this.notes.filter(note => {

      const matchesSearch =
        note.title
        .toLowerCase()
        .includes(this.searchText.toLowerCase());

      const matchesCategory =
        this.selectedCategory === 'All' ||
        note.category === this.selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }

  deleteNote(id: number) {

    if (confirm('Are you sure?')) {

      this.noteService.deleteNote(id);

      this.notes = this.noteService.getNotes();

      this.filterNotes();
    }
  }

  toggleFavorite(id: number) {

    this.noteService.toggleFavorite(id);

    this.filterNotes();
  }
}

