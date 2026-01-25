from django.contrib import admin
from apps.common.models import Farm


@admin.register(Farm)
class FarmAdmin(admin.ModelAdmin):
    list_display = ['name', 'contact_person', 'phone_number', 'email', 'created_at']
    list_filter = ['created_at', 'updated_at']
    search_fields = ['name', 'contact_person', 'email', 'phone_number']
    readonly_fields = ['created_at', 'updated_at']
