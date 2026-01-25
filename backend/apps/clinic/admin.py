from django.contrib import admin
from apps.clinic.models import Appointment, Request


@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display = ['appointment_id', 'patient_name', 'contact_person', 'date', 'time', 'status', 'veterinarian']
    list_filter = ['status', 'category', 'date', 'veterinarian']
    search_fields = ['id', 'patient_name', 'contact_person', 'reason']
    date_hierarchy = 'date'
    readonly_fields = ['created_at', 'updated_at']


@admin.register(Request)
class RequestAdmin(admin.ModelAdmin):
    list_display = ['farm_name', 'date', 'rearing_type', 'bird_type', 'analysis', 'category']
    list_filter = ['category', 'rearing_type', 'bird_type', 'analysis', 'date']
    search_fields = ['farm__name', 'unit', 'sample_number']
    date_hierarchy = 'date'
    readonly_fields = ['created_at', 'updated_at']
