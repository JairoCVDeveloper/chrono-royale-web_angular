import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {RyMInterface} from '../common/RyMInterface';
import {ValorantAgentesInterface} from '../common/ValorantAgentesInterface';

@Injectable({
  providedIn: 'root'
})
export class ServiciosAPIService {
  //urls
  private URLRyM: string = 'https://rickandmortyapi.com/api/character/';
  private URLValorantAgentes: string = 'https://valorant-api.com/v1/agents';

  //paso1 (solo se hace una vez)
  //inyectar dependencias de httpclient
    //alternativa 1 inyectar desde el contructor
  constructor(private  http: HttpClient) { }
   //Alternativa 2 crear una propiedad privada para inyectar httpClient
  //private http: HttpClient = inject(HttpClient)

  //paso2 (se hace cada vez que se quiera consumir un servicio)
  // crear un metodo(funcion) para pedir cosas a la api
  getRyMCharacters(): Observable<RyMInterface>{
    return this.http.get<RyMInterface>(this.URLRyM);
  }

  getAgentesValorant(): Observable<ValorantAgentesInterface>{
    return this.http.get<ValorantAgentesInterface>(this.URLValorantAgentes)
  }
}
