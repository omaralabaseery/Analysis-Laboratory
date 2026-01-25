from django.contrib import admin
from apps.lab.models import Sample, Test


@admin.register(Sample)
class SampleAdmin(admin.ModelAdmin):
    list_display = ['sample_id', 'farm_name', 'sample_type', 'test_type', 'priority', 'status', 'technician', 'date_received']
    list_filter = ['status', 'priority', 'sample_type', 'test_type', 'date_received', 'technician']
    search_fields = ['sample_id', 'farm_name__name', 'test_type']
    date_hierarchy = 'date_received'
    readonly_fields = ['created_at', 'updated_at']


@admin.register(Test)
class TestAdmin(admin.ModelAdmin):
    list_display = ['name', 'price', 'created_at']
    search_fields = ['name', 'description']
    readonly_fields = ['created_at', 'updated_at']
