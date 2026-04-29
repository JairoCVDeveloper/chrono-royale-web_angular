import {Routes} from '@angular/router';
import {HomeComponent} from './componentes/home/home.component';
import {StarwarsComponent} from './componentes/starwars/starwars.component';
import {ValorantComponent} from './componentes/valorant/valorant.component';
import {RickYMortyComponent} from './componentes/rick-ymorty/rick-ymorty.component';
import {PokemonComponent} from './componentes/pokemon/pokemon.component';
import {PageNotFoundComponent} from './layout/page-not-found/page-not-found.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: HomeComponent
  },
  {
    path: 'starwars',
    component: StarwarsComponent
  },
  {
    path: 'valorant',
    component: ValorantComponent
  },
  {
    path: 'rickymorty',
    component: RickYMortyComponent
  },
  {
    path: 'pokemon',
    component: PokemonComponent
  },
  {
    path: '**',
    component: PageNotFoundComponent,
    pathMatch: "full"
  },

];
