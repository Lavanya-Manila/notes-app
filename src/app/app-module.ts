import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Dashboard } from './pages/dashboard/dashboard';
import { NoteList } from './pages/note-list/note-list';
import { AddNote } from './pages/add-note/add-note';
import { EditNote } from './pages/edit-note/edit-note';
import { NoteDetails } from './pages/note-details/note-details';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [App, Dashboard, NoteList, AddNote, EditNote, NoteDetails],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
