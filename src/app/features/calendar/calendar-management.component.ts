import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CalendarOptions, EventInput } from '@fullcalendar/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomizerSettingsService } from '../../customizer-settings/customizer-settings.service';

interface Appointment {
    id: number;
    clientName: string;
    service: string;
    provider: string;
    date: Date;
    startTime: string;
    endTime: string;
    status: 'confirmed' | 'pending' | 'in-progress' | 'completed' | 'cancelled';
    color: string;
}

@Component({
    selector: 'app-calendar-management',
    standalone: true,
    imports: [
        CommonModule,
        RouterLink,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatSelectModule,
        MatFormFieldModule,
        MatInputModule,
        MatBadgeModule,
        MatDatepickerModule,
        MatNativeDateModule,
        FullCalendarModule,
        FormsModule
    ],
    templateUrl: './calendar-management.component.html',
    styleUrl: './calendar-management.component.scss'
})
export class CalendarManagementComponent implements OnInit {
    selectedFilter: string = 'all';
    currentView: 'dayGridMonth' | 'timeGridWeek' | 'timeGridDay' = 'dayGridMonth';
    
    // Mini Calendar Properties
    currentDate = new Date();
    weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    calendarDays: any[] = [];
    
    get currentMonthYear(): string {
        return this.currentDate.toLocaleDateString('en-US', { 
            month: 'long', 
            year: 'numeric' 
        });
    }
    
    // Sample appointments data
    appointments: Appointment[] = [
        {
            id: 1,
            clientName: 'Sarah Johnson',
            service: 'Hair Cut & Style',
            provider: 'Emily Davis',
            date: new Date(2025, 7, 1), // Aug 1, 2025
            startTime: '09:00',
            endTime: '10:30',
            status: 'confirmed',
            color: '#4CAF50'
        },
        {
            id: 2,
            clientName: 'Jessica Wilson',
            service: 'Classic Facial',
            provider: 'Sarah Johnson',
            date: new Date(2025, 7, 1), // Aug 1, 2025
            startTime: '10:30',
            endTime: '11:30',
            status: 'confirmed',
            color: '#2196F3'
        },
        {
            id: 3,
            clientName: 'Maria Rodriguez',
            service: 'Nail Art & Manicure',
            provider: 'Maria Rodriguez',
            date: new Date(2025, 7, 2), // Aug 2, 2025
            startTime: '14:00',
            endTime: '15:00',
            status: 'pending',
            color: '#FF9800'
        }
    ];

    // Statistics
    todayStats = {
        total: 12,
        confirmed: 8,
        pending: 3,
        cancelled: 1
    };

    timeUtilization = {
        bookedHours: 32,
        availableHours: 16,
        utilizationRate: 67
    };

    staffStatus = {
        onDuty: 6,
        break: 1,
        offDuty: 1
    };

    // Calendar Options
    calendarOptions: CalendarOptions = {
        initialView: 'dayGridMonth',
        dayMaxEvents: true,
        weekends: true,
        headerToolbar: {
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
        },
        events: this.getCalendarEvents(),
        plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
        eventClick: this.handleEventClick.bind(this),
        eventDidMount: this.handleEventDidMount.bind(this),
        selectable: true,
        select: this.handleDateSelect.bind(this),
        editable: true,
        height: 'auto'
    };

    constructor(
        public themeService: CustomizerSettingsService
    ) {}

    getCalendarEvents(): EventInput[] {
        return this.appointments.map(appointment => ({
            id: appointment.id.toString(),
            title: `${appointment.clientName} - ${appointment.service}`,
            start: `${appointment.date.toISOString().split('T')[0]}T${appointment.startTime}:00`,
            end: `${appointment.date.toISOString().split('T')[0]}T${appointment.endTime}:00`,
            backgroundColor: appointment.color,
            borderColor: this.getStatusColor(appointment.status),
            extendedProps: {
                clientName: appointment.clientName,
                service: appointment.service,
                provider: appointment.provider,
                status: appointment.status
            }
        }));
    }

    getStatusColor(status: string): string {
        switch (status) {
            case 'confirmed': return '#4CAF50';
            case 'pending': return '#FF9800';
            case 'in-progress': return '#2196F3';
            case 'completed': return '#9E9E9E';
            case 'cancelled': return '#F44336';
            default: return '#757575';
        }
    }

    getStatusBadgeClass(status: string): string {
        switch (status) {
            case 'confirmed': return 'text-bg-success';
            case 'pending': return 'text-bg-warning';
            case 'in-progress': return 'text-bg-info';
            case 'completed': return 'text-bg-secondary';
            case 'cancelled': return 'text-bg-danger';
            default: return 'text-bg-light';
        }
    }

    handleEventClick(info: any) {
        console.log('Event clicked:', info.event);
        // TODO: Open appointment details modal
    }

    handleEventDidMount(info: any) {
        // Add custom styling or tooltips
        const event = info.event;
        const status = event.extendedProps.status;
        
        // Add status indicator
        const statusElement = document.createElement('div');
        statusElement.className = `status-indicator ${this.getStatusBadgeClass(status)}`;
        statusElement.textContent = status;
        statusElement.style.position = 'absolute';
        statusElement.style.top = '2px';
        statusElement.style.right = '2px';
        statusElement.style.fontSize = '8px';
        statusElement.style.padding = '1px 4px';
        statusElement.style.borderRadius = '2px';
        
        info.el.appendChild(statusElement);
    }

    handleDateSelect(selectInfo: any) {
        console.log('Date selected:', selectInfo);
        // TODO: Open new appointment form
    }

    handleEventDrop(dropInfo: any) {
        console.log('Event dropped:', dropInfo);
        // TODO: Update appointment date/time
    }

    handleEventResize(resizeInfo: any) {
        console.log('Event resized:', resizeInfo);
        // TODO: Update appointment duration
    }

    addNewAppointment() {
        console.log('Add new appointment');
        // TODO: Open appointment creation modal
    }

    onViewChange(view: 'dayGridMonth' | 'timeGridWeek' | 'timeGridDay') {
        this.currentView = view;
        this.calendarOptions.initialView = view;
    }

    onFilterChange(filter: string) {
        this.selectedFilter = filter;
        // TODO: Filter events based on status
        this.updateCalendarEvents();
    }

    updateCalendarEvents() {
        let filteredAppointments = this.appointments;
        
        if (this.selectedFilter !== 'all') {
            filteredAppointments = this.appointments.filter(
                appointment => appointment.status === this.selectedFilter
            );
        }
        
        // Update calendar events
        this.calendarOptions.events = filteredAppointments.map(appointment => ({
            id: appointment.id.toString(),
            title: `${appointment.clientName} - ${appointment.service}`,
            start: `${appointment.date.toISOString().split('T')[0]}T${appointment.startTime}:00`,
            end: `${appointment.date.toISOString().split('T')[0]}T${appointment.endTime}:00`,
            backgroundColor: appointment.color,
            borderColor: this.getStatusColor(appointment.status),
            extendedProps: {
                clientName: appointment.clientName,
                service: appointment.service,
                provider: appointment.provider,
                status: appointment.status
            }
        }));
    }

    // Mini Calendar Methods
    ngOnInit() {
        this.generateCalendarDays();
    }

    generateCalendarDays() {
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());
        
        const endDate = new Date(lastDay);
        endDate.setDate(endDate.getDate() + (6 - lastDay.getDay()));
        
        this.calendarDays = [];
        const currentDate = new Date(startDate);
        
        while (currentDate <= endDate) {
            const day = {
                date: currentDate.getDate(),
                isCurrentMonth: currentDate.getMonth() === month,
                isToday: this.isToday(currentDate),
                hasEvents: this.hasEventsOnDate(currentDate)
            };
            this.calendarDays.push(day);
            currentDate.setDate(currentDate.getDate() + 1);
        }
    }

    isToday(date: Date): boolean {
        const today = new Date();
        return date.getDate() === today.getDate() &&
               date.getMonth() === today.getMonth() &&
               date.getFullYear() === today.getFullYear();
    }

    hasEventsOnDate(date: Date): boolean {
        return this.appointments.some(appointment => 
            appointment.date.getDate() === date.getDate() &&
            appointment.date.getMonth() === date.getMonth() &&
            appointment.date.getFullYear() === date.getFullYear()
        );
    }

    previousMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
        this.generateCalendarDays();
    }

    nextMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
        this.generateCalendarDays();
    }
} 