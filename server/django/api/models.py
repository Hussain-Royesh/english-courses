from django.db import models


class Teacher(models.Model):
    name = models.CharField(max_length=200)
    subjects = models.CharField(max_length=300, blank=True)
    bio = models.TextField(blank=True)

    def __str__(self):
        return self.name


class Course(models.Model):
    LEVEL_CHOICES = [
        ("Beginner", "Beginner"),
        ("Intermediate", "Intermediate"),
        ("Advanced", "Advanced"),
    ]
    title = models.CharField(max_length=200)
    level = models.CharField(max_length=20, choices=LEVEL_CHOICES, default="Beginner")
    schedule = models.CharField(max_length=200, blank=True)
    desc = models.TextField(blank=True)
    teachers = models.ManyToManyField(Teacher, related_name="courses", blank=True)

    def __str__(self):
        return self.title


class TimetableEntry(models.Model):
    DAY_CHOICES = [
        ("Mon", "Mon"),
        ("Tue", "Tue"),
        ("Wed", "Wed"),
        ("Thu", "Thu"),
        ("Fri", "Fri"),
        ("Sat", "Sat"),
        ("Sun", "Sun"),
    ]
    course = models.ForeignKey(
        Course, on_delete=models.CASCADE, related_name="timetable"
    )
    day = models.CharField(max_length=3, choices=DAY_CHOICES)
    start_time = models.TimeField()
    end_time = models.TimeField()
    note = models.CharField(max_length=200, blank=True)

    def __str__(self):
        return f"{self.course.title} - {self.day} {self.start_time}-{self.end_time}"
