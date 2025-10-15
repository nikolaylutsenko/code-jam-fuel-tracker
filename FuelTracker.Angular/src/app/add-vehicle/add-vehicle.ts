import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { VehicleService, AddVehicleRequest } from '../vehicle.service';

@Component({
  selector: 'app-add-vehicle',
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule],
  templateUrl: './add-vehicle.html',
  styleUrl: './add-vehicle.scss'
})
export class AddVehicle {
  vehicleForm: FormGroup;

  fuelTypes = ['Gasoline', 'Diesel', 'Electric', 'Hybrid'];

  constructor(
    private fb: FormBuilder,
    private vehicleService: VehicleService,
    private router: Router
  ) {
    this.vehicleForm = this.fb.group({
      name: ['', Validators.required],
      make: [''],
      model: [''],
      year: [null],
      fuelType: ['']
    });
  }

  onSubmit(): void {
    if (this.vehicleForm.valid) {
      const vehicle: AddVehicleRequest = this.vehicleForm.value;
      this.vehicleService.addVehicle(vehicle).subscribe({
        next: () => this.router.navigate(['/vehicles']),
        error: (err) => console.error('Error adding vehicle', err)
      });
    }
  }
}
