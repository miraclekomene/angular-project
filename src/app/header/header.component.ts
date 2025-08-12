import { Component } from "@angular/core";
// import { Router } from "@angular/router";
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs/Observable';

@Component({
    selector: 'app-header',
    // standalone: true,
    standalone: false, // or remove it entirely
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css']
    // and the most common way of linking to external files
    // is therefore with styleUrls
    // or if it's just a single file, with styleUrl
})

export class HeaderComponent {}