from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from apps.lab.models import Sample
from apps.common.models import Farm


class TracingItem(models.Model):
    """Tracing item model for sample workflow tracking"""
    PRIORITY_CHOICES = [
        ('High', 'High'),
        ('Medium', 'Medium'),
        ('Low', 'Low'),
    ]

    sample = models.OneToOneField(Sample, on_delete=models.CASCADE, related_name='tracing_item')
    farm = models.ForeignKey(Farm, on_delete=models.CASCADE, related_name='tracing_items')
    test_type = models.CharField(max_length=200)
    priority = models.CharField(max_length=20, choices=PRIORITY_CHOICES, default='Medium')
    estimated_completion = models.CharField(max_length=50, blank=True)  # e.g., "2 hours"
    progress = models.IntegerField(
        default=0,
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    progress_label = models.CharField(max_length=100, default='Progress')
    workflow_steps = models.JSONField(
        default=list,
        help_text="List of workflow steps with icon and completed status"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Tracing Item'
        verbose_name_plural = 'Tracing Items'
        indexes = [
            models.Index(fields=['priority']),
            models.Index(fields=['progress']),
        ]

    def __str__(self):
        return f"{self.sample.id} - {self.farm.name} - {self.progress}%"
