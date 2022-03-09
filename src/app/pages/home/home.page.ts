import { Component } from '@angular/core';
import { PopoverController } from '@ionic/angular';
import { LoginPage } from '../login/login.page';
import { CronosService } from '../../services/cronos.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  constructor( private popoverCtrl: PopoverController,
               private cronos: CronosService) {}

  async entrada(){
    const modal = await this.popoverCtrl.create({
      component: LoginPage,
      componentProps: {'etiqueta': 'ENTRADA'},
      cssClass: 'my-custom-class'
    });
    await modal.present();
    const {data} = await modal.onDidDismiss();
    if ( data !== undefined ){
      console.log(data);
      if ( data.check ){
        this.cronos.presentaLoading(`Registrando Entrada, User: ${data.usuario}...`);
        setTimeout(() => {
          console.log('Esperando registro');
          this.cronos.loadingDissmiss();
        }, 4000);
        
      }
    } else {
      console.log('No registró...');
    }
  }

  async salida(){
    const modal = await this.popoverCtrl.create({
      component: LoginPage,
      componentProps: {'etiqueta': 'SALIDA'},
      cssClass: 'my-custom-class'
    });
    await modal.present();
    const {data} = await modal.onDidDismiss();
    if ( data !== undefined ){
      console.log(data);
      if ( data.check ){
        this.cronos.presentaLoading(`Registrando Salida, User: ${data.usuario}...`);
        setTimeout(() => {
          console.log('Esperando registro');
          this.cronos.loadingDissmiss();
        }, 4000);
        
      }
    } else {
      console.log('No registró Salida...');
    }
  }

}
