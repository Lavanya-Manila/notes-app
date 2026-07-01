import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddNote } from './pages/add-note/add-note'
import { Dashboard } from './pages/dashboard/dashboard';
import { NoteList } from './pages/note-list/note-list';
import { Note } from './services/note';
import { NoteDetails } from './pages/note-details/note-details';
import { EditNote } from './pages/edit-note/edit-note';
export const routes: Routes = [
 { 
  path: 'notes/add',
  component: AddNote
 },
 {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  {
    path: 'dashboard',
    component: Dashboard
  },

  {
    path: 'add-note', 
    component: AddNote
  },
  {
    path: 'notes',
    component : NoteList
  },
  {
    path: 'notes/:id',
    component : NoteDetails
  },
  {
  path: 'notes/edit/:id',
  component: EditNote
}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
