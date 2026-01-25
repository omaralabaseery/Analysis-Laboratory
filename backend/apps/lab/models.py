from django.db import models
from apps.common.models import Farm, Veterinarian
from apps.accounts.models import User


class Sample(models.Model):
    """Sample model for lab management"""
    SAMPLE_TYPE_CHOICES = [
        ('Blood Sample', 'Blood Sample'),
        ('Feces Sample', 'Feces Sample'),
        ('Swab Sample', 'Swab Sample'),
        ('Fecal Sample', 'Fecal Sample'),
    ]

    TEST_TYPE_CHOICES = [
        ('Avian Influenza', 'Avian Influenza'),
        ('Newcastle Disease', 'Newcastle Disease'),
        ('Salmonella Test', 'Salmonella Test'),
        ('Mycoplasma Test', 'Mycoplasma Test'),
    ]

    PRIORITY_CHOICES = [
        ('High', 'High'),
        ('Medium', 'Medium'),
        ('Low', 'Low'),
    ]

    STATUS_CHOICES = [
        ('Complete', 'Complete'),
        ('In Progress', 'In Progress'),
        ('Pending', 'Pending'),
    ]

    id = models.CharField(max_length=50, primary_key=True)  # Format: S-YYYY-XXX
    farm = models.ForeignKey(Farm, on_delete=models.CASCADE, related_name='samples')
    sample_type = models.CharField(max_length=50, choices=SAMPLE_TYPE_CHOICES)
    test_type = models.CharField(max_length=100, choices=TEST_TYPE_CHOICES)
    priority = models.CharField(max_length=20, choices=PRIORITY_CHOICES, default='Medium')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    technician = models.ForeignKey(Veterinarian, on_delete=models.SET_NULL, null=True, blank=True, related_name='samples')
    date_received = models.DateField()
    notes = models.TextField(blank=True)
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='created_samples')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-date_received', '-created_at']
        verbose_name = 'Sample'
        verbose_name_plural = 'Samples'
        indexes = [
            models.Index(fields=['status', 'priority']),
            models.Index(fields=['farm']),
            models.Index(fields=['date_received']),
        ]

    def __str__(self):
        return f"{self.id} - {self.farm.name} - {self.test_type}"


class TestResult(models.Model):
    """Test result model for sample test results"""
    RESULT_CHOICES = [
        ('Positive', 'Positive'),
        ('Negative', 'Negative'),
        ('Inconclusive', 'Inconclusive'),
    ]

    sample = models.OneToOneField(Sample, on_delete=models.CASCADE, related_name='test_result')
    result = models.CharField(max_length=20, choices=RESULT_CHOICES)
    notes = models.TextField(blank=True)
    recommendations = models.TextField(blank=True)
    reviewed_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='reviewed_results')
    reviewed_at = models.DateTimeField(null=True, blank=True)
    date_completed = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-reviewed_at', '-created_at']
        verbose_name = 'Test Result'
        verbose_name_plural = 'Test Results'

    def __str__(self):
        return f"{self.sample.id} - {self.result}"
