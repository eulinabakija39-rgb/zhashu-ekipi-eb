import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

@Component({
selector: 'app-user-list',
standalone: true,
imports: [
CommonModule,
RouterLink,
TableModule,
ButtonModule,
ToastModule,
ConfirmDialogModule
],
providers: [MessageService, ConfirmationService],
templateUrl: './user-list.component.html',
styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
users: any[] = [];
loading: boolean = false;

ngOnInit(): void {
this.loadUsers();
}

loadUsers(): void {
this.loading = true;
// Këtu do të lidhim shërbimin e përdoruesve për të marrë të dhënat nga backend-i
setTimeout(() => {
this.users = [
{ id: 1, name: 'Admin User', email: 'admin@uni-event.com' }
];
this.loading = false;
}, 500);
}

deleteUser(user: any): void {
console.log('Fshi përdoruesin:', user);
}
}
