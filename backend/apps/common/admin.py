from django.contrib import admin
from apps.common.models import Farm, Contact, Veterinarian


@admin.register(Farm)
class FarmAdmin(admin.ModelAdmin):
    list_display = ['name', 'address', 'city', 'country', 'created_at']
    list_filter = ['country', 'city', 'created_at']
    search_fields = ['name', 'address', 'city', 'country']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = ['name', 'farm', 'phone_number', 'email', 'is_primary', 'created_at']
    list_filter = ['is_primary', 'created_at']
    search_fields = ['name', 'farm__name', 'email', 'phone_number']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(Veterinarian)
class VeterinarianAdmin(admin.ModelAdmin):
    list_display = ['name', 'title', 'email', 'phone_number', 'specialization', 'is_active', 'created_at']
    list_filter = ['is_active', 'title', 'created_at']
    search_fields = ['name', 'email', 'phone_number', 'specialization']
    readonly_fields = ['created_at', 'updated_at']
