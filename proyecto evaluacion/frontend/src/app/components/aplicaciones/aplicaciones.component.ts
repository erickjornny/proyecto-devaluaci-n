import { Component, OnInit } from '@angular/core';
import { AplicacionService, Aplicacion } from '../../services/aplicacion.service';

@Component({
  selector: 'app-aplicaciones',
  templateUrl: './aplicaciones.component.html'
})
export class AplicacionesComponent implements OnInit {
  aplicaciones: Aplicacion[] = [];

  constructor(private aplicacionService: AplicacionService) {}

  ngOnInit(): void {
    this.aplicacionService.getAplicaciones().subscribe(data => {
      this.aplicaciones = data;
    });
  }
}
