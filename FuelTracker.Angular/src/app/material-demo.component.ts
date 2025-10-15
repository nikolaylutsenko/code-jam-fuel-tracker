
import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-material-demo',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, MatCardModule],
  template: `
    <mat-toolbar color="primary">
      <span>Fuel Tracker</span>
    </mat-toolbar>
    <div class="material-demo-content">
      <mat-card>
        <mat-card-title>Welcome to Fuel Tracker</mat-card-title>
        <mat-card-content>
          <p>This is a demo of Angular Material components and responsive theming.</p>
          <button mat-raised-button color="accent">Get Started</button>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .material-demo-content {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 80vh;
    }
    mat-card {
      min-width: 320px;
      max-width: 400px;
      width: 100%;
    }
  `]
})
export class MaterialDemoComponent {}
