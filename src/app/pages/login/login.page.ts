import { Component, Input, OnInit } from '@angular/core';
import { PopoverController } from '@ionic/angular';
import { CronosService } from '../../services/cronos.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  @Input() etiqueta: string;

  usuarioForm = {
    usuarioF: '',
    claveF: '',
  };
  intentos: number = 0;

  constructor( private popoverCtrl: PopoverController,
               private cronos: CronosService ) { }

  ngOnInit() {
  }

  login(){
    if (this.intentos <= 3) { 
      if ( this.usuarioForm.usuarioF === 'admin' && this.usuarioForm.claveF === environment.adminClave ){
        this.popoverCtrl.dismiss({'check': true, 'usuario': this.usuarioForm.usuarioF});
      } else {
        this.cronos.presentAlertW('Login', 'Usuario o clave incorrectos...');
        this.intentos += 1;
      }
    } else {
      this.cronos.presentAlertW('Login', 'Ha excedido la cantidad de intentos fallidos.  Se bloqueará la aplicación.');
      this.popoverCtrl.dismiss({check: false});
    }
  }

  salir(){
    this.popoverCtrl.dismiss({'check': false});
  }

}
