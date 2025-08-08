import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatOptionModule } from '@angular/material/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { FormsModule } from '@angular/forms';

interface Booking {
    id: string;
    bookingId: string;
    creationDate: string;
    client: {
        name: string;
        phone: string;
        email: string;
    };
    service: {
        name: string;
        duration: string;
        price: string;
    };
    provider: string;
    appointmentDate: string;
    appointmentTime: string;
    status: 'confirmed' | 'pending' | 'in-progress' | 'cancelled';
    payment: 'paid' | 'pending' | 'refunded';
}

@Component({
    selector: 'app-booking',
    standalone: true,
    imports: [
        CommonModule,
        MatCardModule,
        MatButtonModule,
        MatCheckboxModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatIconModule,
        MatOptionModule,
        MatTableModule,
        MatPaginatorModule,
        FormsModule
    ],
    templateUrl: './booking.component.html',
    styleUrl: './booking.component.scss'
})
export class BookingComponent {
    displayedColumns: string[] = [
        'select',
        'bookingId',
        'client',
        'service',
        'provider',
        'appointment',
        'status',
        'payment',
        'action'
    ];
    bookings: Booking[] = [
        {
            id: '1',
            bookingId: 'LB001234',
            creationDate: 'Jul 30, 2025',
            client: {
                name: 'Sarah Johnson',
                phone: '(555) 123-4567',
                email: 'sarah.johnson@email.com'
            },
            service: {
                name: 'Hair Cut & Style',
                duration: '90 min',
                price: '$75'
            },
            provider: 'Emily Davis',
            appointmentDate: 'Aug 01, 2025',
            appointmentTime: '09:00 AM',
            status: 'confirmed',
            payment: 'paid'
        },
        {
            id: '2',
            bookingId: 'LB001235',
            creationDate: 'Jul 31, 2025',
            client: {
                name: 'Jessica Wilson',
                phone: '(555) 234-5678',
                email: 'jessica.wilson@email.com'
            },
            service: {
                name: 'Classic Facial',
                duration: '60 min',
                price: '$85'
            },
            provider: 'Sarah Johnson',
            appointmentDate: 'Aug 01, 2025',
            appointmentTime: '10:30 AM',
            status: 'in-progress',
            payment: 'paid'
        },
        {
            id: '3',
            bookingId: 'LB001236',
            creationDate: 'Jul 31, 2025',
            client: {
                name: 'Michael Brown',
                phone: '(555) 345-6789',
                email: 'michael.brown@email.com'
            },
            service: {
                name: 'Nail Art & Polish',
                duration: '45 min',
                price: '$45'
            },
            provider: 'Lisa Chen',
            appointmentDate: 'Aug 02, 2025',
            appointmentTime: '02:00 PM',
            status: 'pending',
            payment: 'pending'
        },
        {
            id: '4',
            bookingId: 'LB001237',
            creationDate: 'Aug 01, 2025',
            client: {
                name: 'Amanda Davis',
                phone: '(555) 456-7890',
                email: 'amanda.davis@email.com'
            },
            service: {
                name: 'Luxury Massage',
                duration: '120 min',
                price: '$150'
            },
            provider: 'Maria Rodriguez',
            appointmentDate: 'Aug 03, 2025',
            appointmentTime: '11:00 AM',
            status: 'confirmed',
            payment: 'paid'
        },
        {
            id: '5',
            bookingId: 'LB001238',
            creationDate: 'Aug 01, 2025',
            client: {
                name: 'David Thompson',
                phone: '(555) 567-8901',
                email: 'david.thompson@email.com'
            },
            service: {
                name: 'Beard Trim & Style',
                duration: '30 min',
                price: '$35'
            },
            provider: 'James Wilson',
            appointmentDate: 'Aug 02, 2025',
            appointmentTime: '04:30 PM',
            status: 'confirmed',
            payment: 'paid'
        },
        {
            id: '6',
            bookingId: 'LB001239',
            creationDate: 'Aug 01, 2025',
            client: {
                name: 'Rachel Green',
                phone: '(555) 678-9012',
                email: 'rachel.green@email.com'
            },
            service: {
                name: 'Spa Treatment',
                duration: '90 min',
                price: '$120'
            },
            provider: 'Sophie Martin',
            appointmentDate: 'Aug 04, 2025',
            appointmentTime: '01:00 PM',
            status: 'pending',
            payment: 'pending'
        },
        {
            id: '7',
            bookingId: 'LB001240',
            creationDate: 'Aug 01, 2025',
            client: {
                name: 'Kevin Lee',
                phone: '(555) 789-0123',
                email: 'kevin.lee@email.com'
            },
            service: {
                name: 'Hair Coloring',
                duration: '180 min',
                price: '$200'
            },
            provider: 'Emily Davis',
            appointmentDate: 'Aug 05, 2025',
            appointmentTime: '10:00 AM',
            status: 'confirmed',
            payment: 'paid'
        }
    ];
    dataSource = new MatTableDataSource<Booking>(this.bookings);
    @ViewChild(MatPaginator) paginator!: MatPaginator;
    filterValue = '';
    selectedStatus = '';
    selectedDateFilter = '';
    loading = false;
    error = '';

    ngAfterViewInit() {
        this.dataSource.paginator = this.paginator;
    }

    applyFilter(event: Event) {
        const filterValue = (event.target as HTMLInputElement).value;
        this.dataSource.filter = filterValue.trim().toLowerCase();
        this.filterValue = filterValue;
    }

    onStatusFilterChange() {
        this.applyFilters();
    }

    onDateFilterChange() {
        this.applyFilters();
    }

    private applyFilters() {
        let filteredData = this.bookings;

        // Apply status filter
        if (this.selectedStatus) {
            filteredData = filteredData.filter(booking => booking.status === this.selectedStatus);
        }

        // Apply date filter
        if (this.selectedDateFilter) {
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            filteredData = filteredData.filter(booking => {
                const appointmentDate = new Date(booking.appointmentDate);
                
                switch (this.selectedDateFilter) {
                    case 'today':
                        return appointmentDate.toDateString() === today.toDateString();
                    case 'tomorrow':
                        return appointmentDate.toDateString() === tomorrow.toDateString();
                    case 'this-week':
                        const startOfWeek = new Date(today);
                        startOfWeek.setDate(today.getDate() - today.getDay());
                        const endOfWeek = new Date(startOfWeek);
                        endOfWeek.setDate(startOfWeek.getDate() + 6);
                        return appointmentDate >= startOfWeek && appointmentDate <= endOfWeek;
                    case 'next-week':
                        const nextWeekStart = new Date(today);
                        nextWeekStart.setDate(today.getDate() + (7 - today.getDay()));
                        const nextWeekEnd = new Date(nextWeekStart);
                        nextWeekEnd.setDate(nextWeekStart.getDate() + 6);
                        return appointmentDate >= nextWeekStart && appointmentDate <= nextWeekEnd;
                    case 'past':
                        return appointmentDate < today;
                    default:
                        return true;
                }
            });
        }

        this.dataSource.data = filteredData;
    }

    // Calculate metrics from booking data
    get totalBookings(): number {
        return this.bookings.length;
    }

    get confirmedBookings(): number {
        return this.bookings.filter(booking => booking.status === 'confirmed').length;
    }

    get pendingBookings(): number {
        return this.bookings.filter(booking => booking.status === 'pending').length;
    }

    get totalRevenue(): string {
        const total = this.bookings
            .filter(booking => booking.payment === 'paid')
            .reduce((sum, booking) => {
                const price = parseInt(booking.service.price.replace('$', ''));
                return sum + price;
            }, 0);
        return `$${total}`;
    }

    // Method to handle booking actions
    addBooking(): void {
        console.log('Add new booking');
        // Implement add booking functionality
    }

    onEditBooking(booking: Booking): void {
        console.log('Edit booking:', booking);
        // Implement edit functionality
    }

    onChatBooking(booking: Booking): void {
        console.log('Chat with client:', booking.client.name);
        // Implement chat functionality
    }

    onMoreActions(booking: Booking): void {
        console.log('More actions for booking:', booking);
        // Implement more actions menu
    }

    // Badge class methods
    getStatusBadgeClass(status: string): string {
        switch (status) {
            case 'confirmed':
                return 'text-bg-success';
            case 'in-progress':
                return 'text-bg-info';
            case 'pending':
                return 'text-bg-warning';
            case 'completed':
                return 'text-bg-primary';
            case 'cancelled':
                return 'text-bg-danger';
            case 'no-show':
                return 'text-bg-secondary';
            default:
                return 'text-bg-light';
        }
    }

    getPaymentBadgeClass(payment: string): string {
        switch (payment) {
            case 'paid':
                return 'text-bg-success';
            case 'pending':
                return 'text-bg-warning';
            case 'refunded':
                return 'text-bg-danger';
            default:
                return 'text-bg-light';
        }
    }
} 