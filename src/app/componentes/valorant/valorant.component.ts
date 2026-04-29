import {Component, OnInit} from '@angular/core';
import {ValorantAgentesInterface} from '../../common/ValorantAgentesInterface';
import {ServiciosAPIService} from '../../servicios/servicios-api.service';

@Component({
  selector: 'app-valorant',
  imports: [],
  templateUrl: './valorant.component.html',
  styleUrl: './valorant.component.css'
})
export class ValorantComponent implements OnInit{

  agentes!: ValorantAgentesInterface

  constructor(private servicio: ServiciosAPIService) {
  }

  ngOnInit(): void {
        this.loadAgentes();
    }

  private loadAgentes() {
    this.servicio.getAgentesValorant().subscribe(
      {
        next: data =>{
          this.agentes = data
          console.log(this.agentes)
        },
        error: error => {
          console.log('Error: ' + error)
        },
        complete: () => {
          console.log('Peticion completada')
        }
      }
    )
  }
}
