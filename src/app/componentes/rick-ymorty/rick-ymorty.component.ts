import {Component, inject, OnInit} from '@angular/core';
import {RyMInterface} from '../../common/RyMInterface';
import {ServiciosAPIService} from '../../servicios/servicios-api.service';

@Component({
  selector: 'app-rick-ymorty',
  imports: [],
  templateUrl: './rick-ymorty.component.html',
  styleUrl: './rick-ymorty.component.css'
})
export class RickYMortyComponent implements OnInit{

  //paso 1 crear el objeto para guardar los datos que vienen de la api
  personajesRyM!: RyMInterface

  //paso 2 inyectar el servicio para consumir la api
    //alternativa 1 inyectar desde el contructor
  //constructor(private servicio: ServiciosAPIService) {}
    //alernativa 2 crear una propiedad privada para inyectar el servicio
  private servicio: ServiciosAPIService = inject(ServiciosAPIService)

  //paso 3 implementar el OnINIT
  ngOnInit(): void {
    this.loadCharactersRyM();
  }
  //paso 4 crear la funcion para cargar los datos de la  api
  private loadCharactersRyM() {
    //paso 5 gestionar el suscribe
    this.servicio.getRyMCharacters().subscribe(
      {
        next: data => {
          this.personajesRyM = data
          console.log(this.personajesRyM)
        },
        error: error => {
          console.log('Error' + error)
        },
        complete: () => {
          console.log('Petición finalizada')
        }
      }
    )
  }
}
