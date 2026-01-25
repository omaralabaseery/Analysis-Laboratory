from django.contrib import admin
from apps.tracing.models import TracingItem


@admin.register(TracingItem)
class TracingItemAdmin(admin.ModelAdmin):
    list_display = ['sample', 'farm', 'test_type', 'priority', 'progress', 'estimated_completion']
    list_filter = ['priority', 'progress', 'test_type']
    search_fields = ['sample__sample_id', 'farm__name', 'test_type']
    readonly_fields = ['created_at', 'updated_at']
