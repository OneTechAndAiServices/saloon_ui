import { Component } from '@angular/core';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Service {
    id: number;
    name: string;
    description: string;
    category: string;
    price: number;
    duration: number;
    selected: boolean;
}

interface Provider {
    id: number;
    name: string;
    experience: number;
    rating: number;
    services: string[];
    selected: boolean;
}

interface TimeSlot {
    id: number;
    time: string;
    available: boolean;
    selected: boolean;
}

@Component({
    selector: 'app-booking-wizard',
    standalone: true,
    imports: [
        CommonModule, MatStepperModule, MatButtonModule, MatFormFieldModule, MatInputModule,
        MatSelectModule, MatCheckboxModule, MatCardModule, MatIconModule, MatDatepickerModule,
        MatNativeDateModule, FormsModule, ReactiveFormsModule
    ],
    templateUrl: './booking-wizard.component.html',
    styleUrl: './booking-wizard.component.scss'
})
export class BookingWizardComponent {
    services: Service[] = [
        {
            id: 1,
            name: 'Luxury Facial Treatment',
            description: 'Rejuvenating facial with premium skincare products',
            category: 'Facial Treatments',
            price: 120,
            duration: 60,
            selected: false
        },
        {
            id: 2,
            name: 'Hair Cut & Style',
            description: 'Professional haircut and styling service',
            category: 'Hair Services',
            price: 85,
            duration: 90,
            selected: false
        },
        {
            id: 3,
            name: 'Nail Art & Manicure',
            description: 'Creative nail art with premium nail care',
            category: 'Nail Services',
            price: 65,
            duration: 45,
            selected: false
        }
    ];

    providers: Provider[] = [
        {
            id: 1,
            name: 'Emily Davis',
            experience: 8,
            rating: 4.9,
            services: ['Facial Treatments', 'Hair Services'],
            selected: false
        },
        {
            id: 2,
            name: 'Sarah Johnson',
            experience: 5,
            rating: 4.7,
            services: ['Hair Services', 'Nail Services'],
            selected: false
        },
        {
            id: 3,
            name: 'Maria Rodriguez',
            experience: 10,
            rating: 4.8,
            services: ['Facial Treatments', 'Nail Services'],
            selected: false
        }
    ];

    timeSlots: TimeSlot[] = [
        { id: 1, time: '9:00 AM', available: true, selected: false },
        { id: 2, time: '10:00 AM', available: true, selected: false },
        { id: 3, time: '11:00 AM', available: false, selected: false },
        { id: 4, time: '12:00 PM', available: true, selected: false },
        { id: 5, time: '1:00 PM', available: true, selected: false },
        { id: 6, time: '2:00 PM', available: false, selected: false },
        { id: 7, time: '3:00 PM', available: true, selected: false },
        { id: 8, time: '4:00 PM', available: true, selected: false },
        { id: 9, time: '5:00 PM', available: true, selected: false }
    ];

    selectedService: Service | null = null;
    selectedProvider: Provider | null = null;
    selectedDate: Date | null = null;
    selectedTime: string = '';
    customerDetails = {
        fullName: '',
        phoneNumber: '',
        email: '',
        specialNotes: ''
    };
    paymentMethod: string = '';
    couponCode: string = '';

    autoAssignProvider(): void {
        // Auto-assign logic
        const availableProvider = this.providers.find(p => p.services.includes(this.selectedService?.category || ''));
        if (availableProvider) {
            this.selectProvider(availableProvider);
        }
    }

    selectService(service: Service): void {
        // Deselect all services
        this.services.forEach(s => s.selected = false);
        // Select the clicked service
        service.selected = true;
        this.selectedService = service;
    }

    selectProvider(provider: Provider): void {
        // Deselect all providers
        this.providers.forEach(p => p.selected = false);
        // Select the clicked provider
        provider.selected = true;
        this.selectedProvider = provider;
    }

    selectTimeSlot(timeSlot: TimeSlot): void {
        if (!timeSlot.available) return;
        
        // Deselect all time slots
        this.timeSlots.forEach(t => t.selected = false);
        // Select the clicked time slot
        timeSlot.selected = true;
        this.selectedTime = timeSlot.time;
    }

    applyCoupon(): void {
        // Coupon application logic
        console.log('Applying coupon:', this.couponCode);
    }

    completeBooking(): void {
        // Booking completion logic
        console.log('Booking completed:', {
            service: this.selectedService,
            provider: this.selectedProvider,
            date: this.selectedDate,
            time: this.selectedTime,
            customer: this.customerDetails,
            payment: this.paymentMethod
        });
    }

    getTotalPrice(): number {
        return this.selectedService?.price || 0;
    }

    getSelectedDateDisplay(): string {
        if (!this.selectedDate) return '';
        return this.selectedDate.toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
} 