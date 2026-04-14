import { Component } from '@angular/core';
import { reactiveRoutes } from '../../../reactive/reactive.routes';
import { RouterLink, RouterLinkActive } from "@angular/router";

interface MenuItem {
  title: string;
  route: string;
}

const reactiveItems = reactiveRoutes[0].children ?? [];

@Component({
  selector: 'shared-side-menu',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu.html',
})
export class SideMenu {

  public reactiveMenu: MenuItem[] = reactiveItems.filter(item => item.path !== '**').map(({ title, path }) => ({
    title: `${title}`,
    route: `./reactive/${path}`,
  }));

  public authMenu: MenuItem[] = [{
    title: 'Registro',
    route: './auth/sign-up',
  }];

  public countryMenu: MenuItem[] = [{
    title: 'País',
    route: './country',

  }];


}
