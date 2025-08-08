import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-dash',
    standalone: true,
    imports: [MatCardModule, MatButtonModule],
    templateUrl: './dash.component.html',
    styleUrl: './dash.component.scss'
})
export class DashComponent {} 