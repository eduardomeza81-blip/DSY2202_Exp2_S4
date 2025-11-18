import { Component } from '@angular/core';

interface RegistroForm {
  nombreCompleto: string;
  correo: string;
  telefono: string;
  comuna: string;
  region: string;
  juegoFavorito: string;
  fechaNac: string;
  password1: string;
  password2: string;
  aceptaNovedades: boolean;
}

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html'
})
export class RegistroComponent {
  regiones: string[] = [
    'Región Metropolitana',
    'Valparaíso',
    'Biobío',
    'OHiggins',
    'Maule'
  ];

  juegosFavoritos: string[] = [
    'Imperios de Cartón',
    'Gran Granja',
    'Risas Prohibidas',
    'Animalitos'
  ];

  modelo: RegistroForm = {
    nombreCompleto: '',
    correo: '',
    telefono: '',
    comuna: '',
    region: '',
    juegoFavorito: '',
    fechaNac: '',
    password1: '',
    password2: '',
    aceptaNovedades: false
  };

  enviado = false;

  onSubmit(): void {
    // Sin  validaciones js personalizadas, solo indicamos que el formulario fue enviado.
    this.enviado = true;
  }

  limpiar(): void {
    this.modelo = {
      nombreCompleto: '',
      correo: '',
      telefono: '',
      comuna: '',
      region: '',
      juegoFavorito: '',
      fechaNac: '',
      password1: '',
      password2: '',
      aceptaNovedades: false
    };
    this.enviado = false;
  }
}
