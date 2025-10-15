
import { Routes } from '@angular/router';

import { WeatherComponent } from './weather.component';
import { LoginComponent } from './login.component';
import { RegisterComponent } from './register.component';
import { MaterialDemoComponent } from './material-demo.component';
import { VehicleList } from './vehicle-list/vehicle-list';
import { AddVehicle } from './add-vehicle/add-vehicle';

export const routes: Routes = [
	{ path: '', redirectTo: 'weather', pathMatch: 'full' },
	{ path: 'weather', component: WeatherComponent },
	{ path: 'login', component: LoginComponent },
	{ path: 'register', component: RegisterComponent },
	{ path: 'material-demo', component: MaterialDemoComponent },
	{ path: 'vehicles', component: VehicleList },
	{ path: 'add-vehicle', component: AddVehicle }
];
