from django.contrib import admin
from apps.lab.models import Sample, TestResult


@admin.register(Sample)
class SampleAdmin(admin.ModelAdmin):
    list_display = ['id', 'farm', 'sample_type', 'test_type', 'priority', 'status', 'technician', 'date_received']
    list_filter = ['status', 'priority', 'sample_type', 'test_type', 'date_received', 'technician']
    search_fields = ['id', 'farm__name', 'test_type']
    date_hierarchy = 'date_received'
    readonly_fields = ['created_at', 'updated_at']


@admin.register(TestResult)
class TestResultAdmin(admin.ModelAdmin):
    list_display = ['sample', 'result', 'reviewed_by', 'reviewed_at', 'date_completed']
    list_filter = ['result', 'reviewed_at', 'date_completed']
    search_fields = ['sample__id', 'notes', 'recommendations']
    readonly_fields = ['created_at', 'updated_at']
