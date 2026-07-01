import { Injectable } from '@angular/core';
import { Note } from '../models/note';

@Injectable({
  providedIn: 'root'
})
export class NoteService {

  private notes: Note[] = [];

  constructor() {
    this.loadNotes();
  }

  // ==========================
  // Local Storage Methods
  // ==========================

  private saveNotes(): void {
    localStorage.setItem('notes', JSON.stringify(this.notes));
  }

  private loadNotes(): void {
    const data = localStorage.getItem('notes');

    if (data) {
      this.notes = JSON.parse(data);
    }
  }

  // ==========================
  // Add Note
  // ==========================

    addNote(note: Note): void {
    this.notes.push(note);
    this.saveNotes();
  }

  // ==========================
  // Get All Notes
  // ==========================

  getNotes(): Note[] {
    return this.notes;
  }

  // ==========================
  // Get Note By Id
  // ==========================
  getNoteById(id: number): Note | undefined {
  return this.notes.find(
    note => Number(note.id) === Number(id)
  );

  }

  // ==========================
  // Update Note
  // ==========================

  updateNote(updatedNote: Note): void {

    const index = this.notes.findIndex(
      note => note.id === updatedNote.id
    );

    if (index !== -1) {
      this.notes[index] = updatedNote;
      this.saveNotes();
    }
  }

  // ==========================
  // Delete Note
  // ==========================

  deleteNote(id: number): void {

    this.notes = this.notes.filter(
      note => note.id !== id
    );

    this.saveNotes();
  }

  // ==========================
  // Favorite Note
  // ==========================

  toggleFavorite(id: number): void {

    const note = this.getNoteById(id);

    if (note) {
      note.isFavorite = !note.isFavorite;
      this.saveNotes();
    }
  }

  // ==========================
  // Search Notes
  // ==========================

  searchNotes(keyword: string): Note[] {

    return this.notes.filter(note =>
      note.title.toLowerCase().includes(keyword.toLowerCase()) ||
      note.content.toLowerCase().includes(keyword.toLowerCase())
    );
  }

  // ==========================
  // Category Filter
  // ==========================

  filterByCategory(category: string): Note[] {

    if (!category || category === 'All') {
      return this.notes;
    }

    return this.notes.filter(
      note => note.category === category
    );
  }

  // ==========================
  // Dashboard Statistics
  // ==========================

  getDashboardStats() {

    return {

      totalNotes: this.notes.length,

      favoriteNotes: this.notes.filter(
        note => note.isFavorite
      ).length,

      studyNotes: this.notes.filter(
        note => note.category === 'Study'
      ).length,

      workNotes: this.notes.filter(
        note => note.category === 'Work'
      ).length,

      personalNotes: this.notes.filter(
        note => note.category === 'Personal'
      ).length,

      recentNotes: [...this.notes]
        .sort((a, b) =>
          new Date(b.createdDate).getTime() -
          new Date(a.createdDate).getTime()
        )
        .slice(0, 5)
    };
  }
}
