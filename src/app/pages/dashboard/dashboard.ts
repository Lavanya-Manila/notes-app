import { Component, OnInit } from '@angular/core';
import { NoteService } from '../../services/note.service';
import { RouterLink } from '@angular/router'
@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard {
  stats: any;
   
  constructor(
    private noteService: NoteService
  ) {}

  ngOnInit(): void {

    this.stats =
      this.noteService.getDashboardStats();

}

    
  }


