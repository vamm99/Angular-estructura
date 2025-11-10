import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-plato',
  imports: [],
  templateUrl: './plato.html',
  styleUrl: './plato.css',
})
export class Plato {
  private router = inject(Router);

  navigateToProfile() {
    this.router.navigate(['/administrador/platos/detalle' , 1])
  }
}
